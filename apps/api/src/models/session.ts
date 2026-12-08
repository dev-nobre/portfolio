import { Schema, model } from 'mongoose'

const sessionSchema = new Schema(
  {
    tokenHash: { type: String, required: true, unique: true },
    adminId: { type: Schema.Types.ObjectId, ref: 'Admin', required: true, index: true },
    csrfToken: { type: String, required: true },
    absoluteExpiresAt: { type: Date, required: true },
    expiresAt: { type: Date, required: true, expires: 0 },
  },
  { timestamps: true },
)

export const Session = model('Session', sessionSchema)
