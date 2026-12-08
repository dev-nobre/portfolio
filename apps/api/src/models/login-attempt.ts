import { Schema, model } from 'mongoose'

const loginAttemptSchema = new Schema({
  key: { type: String, required: true, unique: true },
  count: { type: Number, required: true },
  expiresAt: { type: Date, required: true, expires: 0 },
})

export const LoginAttempt = model('LoginAttempt', loginAttemptSchema)
