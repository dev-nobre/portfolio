import mongoose from 'mongoose'
import { env } from './env.js'

mongoose.set('strictQuery', true)
mongoose.set('sanitizeFilter', true)

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected')
})

mongoose.connection.on('reconnected', () => {
  console.log('MongoDB reconnected')
})

export async function connectDatabase() {
  await mongoose.connect(env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10_000,
    autoIndex: env.NODE_ENV !== 'production',
  })

  console.log(`Connected to MongoDB database "${mongoose.connection.name}"`)
}

export async function disconnectDatabase() {
  await mongoose.disconnect()
}

export function isDatabaseConnected() {
  return mongoose.connection.readyState === mongoose.ConnectionStates.connected
}
