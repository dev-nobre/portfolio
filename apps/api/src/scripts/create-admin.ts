import {
  AdminAccountError,
  setAdminCredentials,
  validateAdminCredentials,
} from '../auth/admin-account.js'
import { PASSWORD_MIN_LENGTH } from '../auth/password.js'
import { connectDatabase, disconnectDatabase } from '../config/database.js'
import { ask } from './prompt.js'

async function main() {
  const username = (await ask('Admin username: ')).trim().toLowerCase()
  const password = await ask(`Password (min. ${PASSWORD_MIN_LENGTH} characters): `, {
    hidden: true,
  })
  const confirmation = await ask('Confirm password: ', { hidden: true })

  if (password !== confirmation) {
    throw new AdminAccountError('Passwords do not match.')
  }

  validateAdminCredentials(username, password)
  await connectDatabase()

  const result = await setAdminCredentials(username, password)

  console.log(
    result.created
      ? `Admin "${username}" created.`
      : `Password for "${username}" updated. ${result.revokedSessions} session(s) revoked.`,
  )
}

try {
  await main()
} catch (error) {
  if (error instanceof AdminAccountError) {
    console.error(error.message)
  } else {
    const reason = error instanceof Error ? `${error.name}: ${error.message}` : 'Unknown error'
    console.error(`Failed to set admin credentials — ${reason}`)
  }
  process.exitCode = 1
} finally {
  await disconnectDatabase()
}
