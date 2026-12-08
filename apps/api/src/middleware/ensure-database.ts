import type { RequestHandler } from 'express'
import { connectDatabase } from '../config/database.js'

export const ensureDatabase: RequestHandler = async (_req, _res, next) => {
  await connectDatabase()
  next()
}
