import { Schema, model, type InferSchemaType } from 'mongoose'

const adminSchema = new Schema(
  {
    username: { type: String, required: true, unique: true, trim: true, lowercase: true },
    passwordHash: { type: String, required: true, select: false },
  },
  { timestamps: true },
)

export type AdminDocument = InferSchemaType<typeof adminSchema>

export const Admin = model('Admin', adminSchema)
