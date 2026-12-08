import { createContext, useContext } from 'react'

export type AuthState =
  { status: 'loading' } | { status: 'anonymous' } | { status: 'authenticated'; username: string }

export type AuthContextValue = {
  state: AuthState
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
