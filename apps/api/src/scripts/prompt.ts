import { createInterface } from 'node:readline/promises'
import { Writable } from 'node:stream'

export async function ask(question: string, { hidden = false } = {}) {
  let muted = false
  const output = new Writable({
    write(chunk, encoding, callback) {
      if (!muted) {
        process.stdout.write(chunk, encoding)
      }
      callback()
    },
  })
  const readline = createInterface({ input: process.stdin, output, terminal: true })
  const answer = readline.question(question)
  muted = hidden

  try {
    return await answer
  } finally {
    readline.close()

    if (hidden) {
      process.stdout.write('\n')
    }
  }
}
