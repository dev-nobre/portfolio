import { parseCookie } from 'cookie'
import type { RequestHandler, Response } from 'express'
import type { HydratedDocument, InferSchemaType } from 'mongoose'
import { HttpError } from '../lib/http-error.js'
import { safeEqual } from '../lib/tokens.js'
import type { Session } from '../models/session.js'
import { findActiveSession, sessionCookieName } from './session.js'

type SessionDocument = HydratedDocument<InferSchemaType<typeof Session.schema>>

declare global {
  namespace Express {
    interface Locals {
      session?: SessionDocument
    }
  }
}

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS'])

function isSameOrigin(origin: string, host: string | undefined) {
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

export const rejectCrossSiteRequests: RequestHandler = (req, _res, next) => {
  if (SAFE_METHODS.has(req.method)) {
    next()
    return
  }

  const fetchSite = req.get('sec-fetch-site')
  const origin = req.get('origin')

  if (
    (fetchSite && fetchSite !== 'same-origin') ||
    (origin && !isSameOrigin(origin, req.get('host')))
  ) {
    throw new HttpError(403, 'Cross-site request blocked')
  }

  next()
}

export const loadSession: RequestHandler = async (req, res, next) => {
  const token = parseCookie(req.get('cookie') ?? '')[sessionCookieName]

  if (token) {
    const session = await findActiveSession(token)

    if (session) {
      res.locals.session = session
    }
  }

  next()
}

export function getSession(res: Response) {
  const session = res.locals.session

  if (!session) {
    throw new HttpError(401, 'Not authenticated')
  }

  return session
}

export const requireAdmin: RequestHandler = (req, res, next) => {
  const session = getSession(res)

  if (!SAFE_METHODS.has(req.method)) {
    const csrfToken = req.get('x-csrf-token')

    if (!csrfToken || !safeEqual(csrfToken, session.csrfToken)) {
      throw new HttpError(403, 'Invalid CSRF token')
    }
  }

  next()
}
