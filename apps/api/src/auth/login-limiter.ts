import mongoose from 'mongoose'
import { HttpError } from '../lib/http-error.js'
import { hashToken } from '../lib/tokens.js'
import { LoginAttempt } from '../models/login-attempt.js'

export const LOGIN_WINDOW_MS = 15 * 60 * 1000
export const MAX_FAILURES_PER_ACCOUNT = 5
export const MAX_FAILURES_PER_IP = 30

function accountKey(ip: string, username: string) {
  return `account:${hashToken(`${ip}|${username}`)}`
}

function ipKey(ip: string) {
  return `ip:${hashToken(ip)}`
}

export async function assertLoginAllowed(ip: string, username: string) {
  const limits = new Map([
    [accountKey(ip, username), MAX_FAILURES_PER_ACCOUNT],
    [ipKey(ip), MAX_FAILURES_PER_IP],
  ])
  const now = Date.now()
  const attempts = await LoginAttempt.find({ key: mongoose.trusted({ $in: [...limits.keys()] }) })

  for (const attempt of attempts) {
    const limit = limits.get(attempt.key) ?? 0
    const remainingMs = attempt.expiresAt.getTime() - now

    if (remainingMs > 0 && attempt.count >= limit) {
      throw new HttpError(429, 'Too many login attempts', {
        'Retry-After': String(Math.ceil(remainingMs / 1000)),
      })
    }
  }
}

export async function recordLoginFailure(ip: string, username: string) {
  const now = new Date()
  const windowEnd = new Date(now.getTime() + LOGIN_WINDOW_MS)
  const isActive = { $gt: ['$expiresAt', now] }

  await Promise.all(
    [accountKey(ip, username), ipKey(ip)].map((key) =>
      LoginAttempt.updateOne(
        { key },
        [
          {
            $set: {
              count: { $cond: [isActive, { $add: ['$count', 1] }, 1] },
              expiresAt: { $cond: [isActive, '$expiresAt', windowEnd] },
            },
          },
        ],
        { upsert: true, updatePipeline: true },
      ),
    ),
  )
}

export async function resetLoginFailures(ip: string, username: string) {
  await LoginAttempt.deleteOne({ key: accountKey(ip, username) })
}
