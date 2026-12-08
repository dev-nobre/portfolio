import mongoose from 'mongoose'
import { env } from './env.js'

mongoose.set('strictQuery', true)
mongoose.set('sanitizeFilter', true)

let connecting: Promise<typeof mongoose> | undefined

export function connectDatabase() {
  connecting ??= mongoose
    .connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 10_000 })
    .catch((error: unknown) => {
      connecting = undefined
      throw error
    })

  return connecting
}

export async function disconnectDatabase() {
  connecting = undefined
  await mongoose.disconnect()
}

export function isDatabaseConnected() {
  return mongoose.connection.readyState === mongoose.ConnectionStates.connected
}

export function databaseName() {
  return mongoose.connection.name
}
