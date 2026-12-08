import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { apiRequest, onUnauthorized, setCsrfToken } from './api'
import { AuthContext, type AuthState } from './auth-context'

type SessionResponse = {
  username: string
  csrfToken: string
}

function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ status: 'loading' })

  const signOutLocally = useCallback(() => {
    setCsrfToken(undefined)
    setState({ status: 'anonymous' })
  }, [])

  const startSession = useCallback((session: SessionResponse) => {
    setCsrfToken(session.csrfToken)
    setState({ status: 'authenticated', username: session.username })
  }, [])

  useEffect(() => {
    onUnauthorized(signOutLocally)
    apiRequest<SessionResponse>('/auth/session').then(startSession, signOutLocally)

    return () => onUnauthorized(undefined)
  }, [signOutLocally, startSession])

  const login = useCallback(
    async (username: string, password: string) => {
      startSession(
        await apiRequest<SessionResponse>('/auth/login', {
          method: 'POST',
          body: { username, password },
        }),
      )
    },
    [startSession],
  )

  const logout = useCallback(async () => {
    try {
      await apiRequest('/auth/logout', { method: 'POST' })
    } finally {
      signOutLocally()
    }
  }, [signOutLocally])

  const value = useMemo(() => ({ state, login, logout }), [state, login, logout])

  return <AuthContext value={value}>{children}</AuthContext>
}

export default AuthProvider
