import express from 'express'
import helmet from 'helmet'
import { errorHandler, notFoundHandler } from './middleware/error-handler.js'
import { healthRouter } from './routes/health.js'

export function createApp() {
  const app = express()

  app.disable('x-powered-by')
  app.use(helmet())
  app.use(express.json({ limit: '100kb' }))

  app.use('/api/health', healthRouter)
  app.use('/api', notFoundHandler)

  app.use(errorHandler)

  return app
}
