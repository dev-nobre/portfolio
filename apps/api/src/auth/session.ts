import type { Response } from 'express'
import mongoose, { type Types } from 'mongoose'
import { isProduction } from '../config/env.js'
import { generateToken, hashToken } from '../lib/tokens.js'
import { Session } from '../models/session.js'

export const SESSION_IDLE_MS = 2 * 60 * 60 * 1000
export const SESSION_ABSOLUTE_MS = 12 * 60 * 60 * 1000
const SESSION_TOUCH_INTERVAL_MS = 5 * 60 * 1000

export const sessionCookieName = isProduction ? '__Host-portfolio_session' : 'portfolio_session'

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: 'strict',
  path: '/',
} as const

export async function createSession(adminId: Types.ObjectId) {
  const token = generateToken()
  const now = Date.now()
  const absoluteExpiresAt = new Date(now + SESSION_ABSOLUTE_MS)

  const session = await Session.create({
    tokenHash: hashToken(token),
    adminId,
    csrfToken: generateToken(),
    absoluteExpiresAt,
    expiresAt: new Date(Math.min(now + SESSION_IDLE_MS, absoluteExpiresAt.getTime())),
  })

  return { token, session }
}

export async function findActiveSession(token: string) {
  const now = Date.now()
  const session = await Session.findOne({
    tokenHash: hashToken(token),
    expiresAt: mongoose.trusted({ $gt: new Date(now) }),
  })

  if (!session) {
    return null
  }

  const nextExpiry = Math.min(now + SESSION_IDLE_MS, session.absoluteExpiresAt.getTime())

  if (nextExpiry - session.expiresAt.getTime() > SESSION_TOUCH_INTERVAL_MS) {
    session.expiresAt = new Date(nextExpiry)
    await session.save()
  }

  return session
}

export function setSessionCookie(res: Response, token: string, expires: Date) {
  res.cookie(sessionCookieName, token, { ...cookieOptions, expires })
}

export function clearSessionCookie(res: Response) {
  res.clearCookie(sessionCookieName, cookieOptions)
}
