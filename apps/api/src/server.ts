import { createApp } from './app.js'
import { connectDatabase, databaseName, disconnectDatabase } from './config/database.js'
import { env } from './config/env.js'

try {
  await connectDatabase()
  console.log(`Connected to MongoDB database "${databaseName()}"`)
} catch (error) {
  const reason = error instanceof Error ? `${error.name}: ${error.message}` : 'Unknown error'
  console.error(`Failed to connect to MongoDB — ${reason}`)
  process.exit(1)
}

const app = createApp()

const server = app.listen(env.PORT, env.HOST, (error) => {
  if (error) {
    console.error(`Failed to start API: ${error.message}`)
    process.exit(1)
  }

  console.log(`API listening on http://${env.HOST}:${env.PORT}`)
})

function shutdown(signal: string) {
  console.log(`${signal} received, closing API`)
  server.close(async () => {
    await disconnectDatabase()
    process.exit(0)
  })
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
