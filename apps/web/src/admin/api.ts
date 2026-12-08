export class ApiError extends Error {
  readonly status: number
  readonly retryAfterSeconds: number | undefined

  constructor(status: number, message: string, retryAfterSeconds?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.retryAfterSeconds = retryAfterSeconds
  }
}

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
}

const SAFE_METHODS = new Set(['GET'])

let csrfToken: string | undefined
let unauthorizedHandler: (() => void) | undefined

export function setCsrfToken(token: string | undefined) {
  csrfToken = token
}

export function onUnauthorized(handler: (() => void) | undefined) {
  unauthorizedHandler = handler
}

export async function apiRequest<T>(path: string, { method = 'GET', body }: RequestOptions = {}) {
  const headers: Record<string, string> = { Accept: 'application/json' }

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  if (!SAFE_METHODS.has(method) && csrfToken) {
    headers['X-CSRF-Token'] = csrfToken
  }

  const response = await fetch(`/api${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    credentials: 'same-origin',
  })

  if (!response.ok) {
    const data: unknown = await response.json().catch(() => null)
    const message =
      typeof data === 'object' && data !== null && 'error' in data && typeof data.error === 'string'
        ? data.error
        : 'Request failed'
    const retryAfter = Number(response.headers.get('Retry-After'))

    if (response.status === 401 && path !== '/auth/login') {
      unauthorizedHandler?.()
    }

    throw new ApiError(response.status, message, retryAfter > 0 ? retryAfter : undefined)
  }

  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}
