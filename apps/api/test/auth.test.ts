import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { MAX_FAILURES_PER_ACCOUNT } from '../src/auth/login-limiter.js'
import { Session } from '../src/models/session.js'
import {
  ADMIN_PASSWORD,
  ADMIN_USERNAME,
  app,
  createAdmin,
  login,
  useTestDatabase,
} from './helpers.js'

useTestDatabase()

describe('POST /api/auth/login', () => {
  it('creates a session with a hardened cookie', async () => {
    await createAdmin()
    const { response } = await login()

    expect(response.status).toBe(200)
    expect(response.body).toEqual({ username: ADMIN_USERNAME, csrfToken: expect.any(String) })
    expect(response.get('Cache-Control')).toBe('no-store')

    const cookie = response.get('Set-Cookie')?.[0] ?? ''
    expect(cookie).toMatch(/HttpOnly/)
    expect(cookie).toMatch(/SameSite=Strict/)
    expect(cookie).toMatch(/Path=\//)
  })

  it('stores only a hash of the session token', async () => {
    await createAdmin()
    const { cookie } = await login()
    const token = cookie.split('=')[1]
    const stored = await Session.findOne().lean()

    expect(stored?.tokenHash).toBeDefined()
    expect(stored?.tokenHash).not.toBe(token)
  })

  it('accepts the username in any case', async () => {
    await createAdmin()
    const { response } = await login(ADMIN_USERNAME.toUpperCase())

    expect(response.status).toBe(200)
  })

  it('returns the same error for a wrong password and an unknown user', async () => {
    await createAdmin()
    const wrongPassword = await request(app)
      .post('/api/auth/login')
      .send({ username: ADMIN_USERNAME, password: 'wrong-password-123' })
    const unknownUser = await request(app)
      .post('/api/auth/login')
      .send({ username: 'nobody', password: ADMIN_PASSWORD })

    expect(wrongPassword.status).toBe(401)
    expect(unknownUser.status).toBe(401)
    expect(wrongPassword.body).toEqual(unknownUser.body)
    expect(wrongPassword.get('Set-Cookie')).toBeUndefined()
  })

  it('rejects query operators in credentials', async () => {
    await createAdmin()
    const response = await request(app)
      .post('/api/auth/login')
      .send({ username: { $ne: null }, password: { $ne: null } })

    expect(response.status).toBe(400)
  })

  it('rejects a missing body', async () => {
    const response = await request(app).post('/api/auth/login')

    expect(response.status).toBe(400)
  })

  it('blocks cross-site login attempts', async () => {
    await createAdmin()
    const fromOtherSite = await request(app)
      .post('/api/auth/login')
      .set('Origin', 'https://evil.example')
      .send({ username: ADMIN_USERNAME, password: ADMIN_PASSWORD })
    const fetchMetadata = await request(app)
      .post('/api/auth/login')
      .set('Sec-Fetch-Site', 'cross-site')
      .send({ username: ADMIN_USERNAME, password: ADMIN_PASSWORD })

    expect(fromOtherSite.status).toBe(403)
    expect(fetchMetadata.status).toBe(403)
  })

  it('locks the account after repeated failures, even with the right password', async () => {
    await createAdmin()

    for (let attempt = 0; attempt < MAX_FAILURES_PER_ACCOUNT; attempt += 1) {
      const response = await request(app)
        .post('/api/auth/login')
        .send({ username: ADMIN_USERNAME, password: `wrong-password-${attempt}` })
      expect(response.status).toBe(401)
    }

    const blocked = await request(app)
      .post('/api/auth/login')
      .send({ username: ADMIN_USERNAME, password: ADMIN_PASSWORD })

    expect(blocked.status).toBe(429)
    expect(Number(blocked.get('Retry-After'))).toBeGreaterThan(0)
  })

  it('replaces an existing session on a new login', async () => {
    await createAdmin()
    const first = await login()
    const second = await request(app)
      .post('/api/auth/login')
      .set('Cookie', first.cookie)
      .send({ username: ADMIN_USERNAME, password: ADMIN_PASSWORD })

    expect(second.status).toBe(200)
    expect(await Session.countDocuments()).toBe(1)

    const oldSession = await request(app).get('/api/auth/session').set('Cookie', first.cookie)
    expect(oldSession.status).toBe(401)
  })
})

describe('GET /api/auth/session', () => {
  it('requires a session', async () => {
    const response = await request(app).get('/api/auth/session')

    expect(response.status).toBe(401)
  })

  it('rejects a forged token', async () => {
    const response = await request(app)
      .get('/api/auth/session')
      .set('Cookie', 'portfolio_session=forged-token')

    expect(response.status).toBe(401)
  })

  it('returns the admin for a valid session', async () => {
    await createAdmin()
    const { cookie, csrfToken } = await login()
    const response = await request(app).get('/api/auth/session').set('Cookie', cookie)

    expect(response.status).toBe(200)
    expect(response.body).toEqual({ username: ADMIN_USERNAME, csrfToken })
    expect(JSON.stringify(response.body)).not.toMatch(/argon2/)
  })

  it('rejects an expired session', async () => {
    await createAdmin()
    const { cookie } = await login()
    await Session.updateMany({}, { expiresAt: new Date(Date.now() - 1000) })

    const response = await request(app).get('/api/auth/session').set('Cookie', cookie)

    expect(response.status).toBe(401)
  })
})

describe('POST /api/auth/logout', () => {
  it('requires the CSRF token', async () => {
    await createAdmin()
    const { cookie } = await login()

    const missing = await request(app).post('/api/auth/logout').set('Cookie', cookie)
    const wrong = await request(app)
      .post('/api/auth/logout')
      .set('Cookie', cookie)
      .set('X-CSRF-Token', 'wrong')

    expect(missing.status).toBe(403)
    expect(wrong.status).toBe(403)
  })

  it('invalidates the session on the server', async () => {
    await createAdmin()
    const { cookie, csrfToken } = await login()

    const logout = await request(app)
      .post('/api/auth/logout')
      .set('Cookie', cookie)
      .set('X-CSRF-Token', csrfToken)

    expect(logout.status).toBe(204)
    expect(await Session.countDocuments()).toBe(0)

    const reused = await request(app).get('/api/auth/session').set('Cookie', cookie)
    expect(reused.status).toBe(401)
  })
})
