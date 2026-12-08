import { Router } from 'express'
import { z } from 'zod'
import {
  assertLoginAllowed,
  recordLoginFailure,
  resetLoginFailures,
} from '../auth/login-limiter.js'
import { getSession, requireAdmin } from '../auth/middleware.js'
import {
  PASSWORD_MAX_LENGTH,
  hashPassword,
  passwordNeedsRehash,
  verifyPassword,
} from '../auth/password.js'
import { clearSessionCookie, createSession, setSessionCookie } from '../auth/session.js'
import { HttpError } from '../lib/http-error.js'
import { parseInput } from '../lib/validate.js'
import { Admin } from '../models/admin.js'

const loginSchema = z.object({
  username: z.string().trim().toLowerCase().min(1).max(64),
  password: z.string().min(1).max(PASSWORD_MAX_LENGTH),
})

export const authRouter = Router()

authRouter.use((_req, res, next) => {
  res.set('Cache-Control', 'no-store')
  next()
})

authRouter.post('/login', async (req, res) => {
  const { username, password } = parseInput(loginSchema, req.body)
  const ip = req.ip ?? 'unknown'

  await assertLoginAllowed(ip, username)

  const admin = await Admin.findOne({ username }).select('+passwordHash')
  const valid = await verifyPassword(admin?.passwordHash, password)

  if (!admin || !valid) {
    await recordLoginFailure(ip, username)
    throw new HttpError(401, 'Invalid credentials')
  }

  await resetLoginFailures(ip, username)

  if (passwordNeedsRehash(admin.passwordHash)) {
    admin.passwordHash = await hashPassword(password)
    await admin.save()
  }

  await res.locals.session?.deleteOne()

  const { token, session } = await createSession(admin._id)
  setSessionCookie(res, token, session.absoluteExpiresAt)

  res.json({ username: admin.username, csrfToken: session.csrfToken })
})

authRouter.get('/session', requireAdmin, async (_req, res) => {
  const session = getSession(res)
  const admin = await Admin.findById(session.adminId)

  if (!admin) {
    await session.deleteOne()
    clearSessionCookie(res)
    throw new HttpError(401, 'Not authenticated')
  }

  res.json({ username: admin.username, csrfToken: session.csrfToken })
})

authRouter.post('/logout', requireAdmin, async (_req, res) => {
  await getSession(res).deleteOne()
  clearSessionCookie(res)
  res.status(204).end()
})
