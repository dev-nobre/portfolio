import express from 'express'
import helmet from 'helmet'
import { loadSession, rejectCrossSiteRequests } from './auth/middleware.js'
import { env } from './config/env.js'
import { ensureDatabase } from './middleware/ensure-database.js'
import { errorHandler, notFoundHandler } from './middleware/error-handler.js'
import { authRouter } from './routes/auth.js'
import { healthRouter } from './routes/health.js'

export function createApp() {
  const app = express()

  app.disable('x-powered-by')
  app.set('trust proxy', env.TRUST_PROXY)
  app.use(helmet())
  app.use(express.json({ limit: '100kb' }))

  app.use('/api/health', healthRouter)
  app.use('/api', rejectCrossSiteRequests, ensureDatabase, loadSession)
  app.use('/api/auth', authRouter)
  app.use('/api', notFoundHandler)

  app.use(errorHandler)

  return app
}
