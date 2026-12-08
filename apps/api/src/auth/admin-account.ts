import { Admin } from '../models/admin.js'
import { Session } from '../models/session.js'
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH, hashPassword } from './password.js'

const USERNAME_PATTERN = /^[a-z0-9._-]{3,32}$/

export class AdminAccountError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'AdminAccountError'
  }
}

export function validateAdminCredentials(username: string, password: string) {
  if (!USERNAME_PATTERN.test(username)) {
    throw new AdminAccountError(
      'Username must have 3 to 32 characters: lowercase letters, numbers, dot, dash or underscore.',
    )
  }

  if (password.length < PASSWORD_MIN_LENGTH || password.length > PASSWORD_MAX_LENGTH) {
    throw new AdminAccountError(
      `Password must have ${PASSWORD_MIN_LENGTH} to ${PASSWORD_MAX_LENGTH} characters.`,
    )
  }
}

export async function setAdminCredentials(username: string, password: string) {
  validateAdminCredentials(username, password)

  const existing = await Admin.findOne()

  if (existing && existing.username !== username) {
    throw new AdminAccountError(
      `An admin account already exists ("${existing.username}"). Use that username to reset its password.`,
    )
  }

  const passwordHash = await hashPassword(password)

  if (!existing) {
    await Admin.create({ username, passwordHash })
    return { created: true, revokedSessions: 0 }
  }

  existing.passwordHash = passwordHash
  await existing.save()
  const { deletedCount } = await Session.deleteMany({ adminId: existing._id })

  return { created: false, revokedSessions: deletedCount }
}
