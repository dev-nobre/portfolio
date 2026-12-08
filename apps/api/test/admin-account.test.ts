import { describe, expect, it } from 'vitest'
import { setAdminCredentials } from '../src/auth/admin-account.js'
import { Admin } from '../src/models/admin.js'
import { Session } from '../src/models/session.js'
import { ADMIN_PASSWORD, ADMIN_USERNAME, createAdmin, login, useTestDatabase } from './helpers.js'

useTestDatabase()

describe('setAdminCredentials', () => {
  it('stores an Argon2id hash, never the password', async () => {
    await createAdmin()
    const admin = await Admin.findOne().select('+passwordHash').lean()

    expect(admin?.passwordHash).toMatch(/^\$argon2id\$/)
    expect(admin?.passwordHash).not.toContain(ADMIN_PASSWORD)
  })

  it('rejects short passwords and invalid usernames', async () => {
    await expect(setAdminCredentials(ADMIN_USERNAME, 'short')).rejects.toThrow(/Password/)
    await expect(setAdminCredentials('Bad User!', ADMIN_PASSWORD)).rejects.toThrow(/Username/)
  })

  it('allows only one admin account', async () => {
    await createAdmin()

    await expect(setAdminCredentials('intruder', ADMIN_PASSWORD)).rejects.toThrow(/already exists/)
    expect(await Admin.countDocuments()).toBe(1)
  })

  it('revokes every session when the password changes', async () => {
    await createAdmin()
    await login()
    await login()

    const result = await setAdminCredentials(ADMIN_USERNAME, 'another-long-password-42')

    expect(result).toEqual({ created: false, revokedSessions: 2 })
    expect(await Session.countDocuments()).toBe(0)
  })
})
