import type { z } from 'zod'
import { HttpError } from './http-error.js'

export function parseInput<Schema extends z.ZodType>(
  schema: Schema,
  input: unknown,
): z.output<Schema> {
  const result = schema.safeParse(input)

  if (!result.success) {
    throw new HttpError(400, 'Invalid request')
  }

  return result.data
}
