import mongoose from 'mongoose'
import request from 'supertest'
import { afterAll, beforeAll, beforeEach } from 'vitest'
import { createApp } from '../src/app.js'
import { setAdminCredentials } from '../src/auth/admin-account.js'
import { connectDatabase, disconnectDatabase } from '../src/config/database.js'

export const ADMIN_USERNAME = 'gustavo'
export const ADMIN_PASSWORD = 'correct-horse-battery-staple'

export const app = createApp()

export function useTestDatabase() {
  beforeAll(async () => {
    await connectDatabase()
    await Promise.all(Object.values(mongoose.models).map((model) => model.syncIndexes()))
  })

  beforeEach(async () => {
    await Promise.all(Object.values(mongoose.models).map((model) => model.deleteMany({})))
  })

  afterAll(async () => {
    await disconnectDatabase()
  })
}

export async function createAdmin() {
  await setAdminCredentials(ADMIN_USERNAME, ADMIN_PASSWORD)
}

export function sessionCookie(response: request.Response) {
  const header = response
    .get('Set-Cookie')
    ?.find((cookie) => cookie.startsWith('portfolio_session='))

  if (!header) {
    throw new Error('Session cookie not set')
  }

  return header.split(';')[0] ?? ''
}

export async function login(username = ADMIN_USERNAME, password = ADMIN_PASSWORD) {
  const response = await request(app).post('/api/auth/login').send({ username, password })
  return { response, cookie: sessionCookie(response), csrfToken: response.body.csrfToken as string }
}
