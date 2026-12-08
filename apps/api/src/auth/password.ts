import argon2 from 'argon2'
import { randomBytes } from 'node:crypto'

export const PASSWORD_MIN_LENGTH = 15
export const PASSWORD_MAX_LENGTH = 128

const hashOptions = {
  type: argon2.argon2id,
  memoryCost: 65_536,
  timeCost: 3,
  parallelism: 4,
} as const

let dummyHash: Promise<string> | undefined

export function hashPassword(password: string) {
  return argon2.hash(password, hashOptions)
}

export async function verifyPassword(hash: string | undefined, password: string) {
  if (!hash) {
    dummyHash ??= hashPassword(randomBytes(32).toString('hex'))
    await argon2.verify(await dummyHash, password)
    return false
  }

  return argon2.verify(hash, password)
}

export function passwordNeedsRehash(hash: string) {
  return argon2.needsRehash(hash, hashOptions)
}
