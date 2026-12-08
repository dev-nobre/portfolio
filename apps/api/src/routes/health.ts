import { Router } from 'express'
import { connectDatabase, isDatabaseConnected } from '../config/database.js'

export const healthRouter = Router()

healthRouter.get('/', async (_req, res) => {
  await connectDatabase().catch(() => undefined)
  const databaseUp = isDatabaseConnected()

  res.status(databaseUp ? 200 : 503).json({
    status: databaseUp ? 'ok' : 'degraded',
    database: databaseUp ? 'up' : 'down',
  })
})
