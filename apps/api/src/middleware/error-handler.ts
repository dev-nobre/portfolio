import type { ErrorRequestHandler, RequestHandler } from 'express'

function getClientErrorStatus(error: unknown) {
  if (
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    typeof error.status === 'number' &&
    error.status >= 400 &&
    error.status < 500
  ) {
    return error.status
  }

  return undefined
}

export const notFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json({ error: 'Not found' })
}

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const clientStatus = getClientErrorStatus(error)

  if (clientStatus) {
    res.status(clientStatus).json({ error: 'Invalid request' })
    return
  }

  console.error(error)
  res.status(500).json({ error: 'Internal server error' })
}
