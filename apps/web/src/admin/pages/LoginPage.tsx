import { ArrowLeft, Eye, EyeOff, LoaderCircle } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { ApiError } from '../api'
import { useAuth } from '../auth-context'
import LoadingScreen from '../components/LoadingScreen'

const inputClass =
  'h-12 w-full rounded-sm border border-border-strong bg-background px-4 text-foreground transition-colors hover:border-border-control'

function getRedirectTarget(state: unknown) {
  if (
    typeof state === 'object' &&
    state !== null &&
    'from' in state &&
    typeof state.from === 'string' &&
    state.from.startsWith('/admin') &&
    !state.from.startsWith('/admin/login')
  ) {
    return state.from
  }

  return '/admin'
}

function getErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 401) {
      return 'Usuário ou senha incorretos.'
    }

    if (error.status === 429) {
      const minutes = Math.max(1, Math.ceil((error.retryAfterSeconds ?? 60) / 60))
      return `Muitas tentativas. Tente novamente em ${minutes} ${minutes === 1 ? 'minuto' : 'minutos'}.`
    }

    if (error.status === 400) {
      return 'Preencha o usuário e a senha.'
    }
  }

  return 'Não foi possível entrar agora. Tente novamente em instantes.'
}

function LoginPage() {
  const { state, login } = useAuth()
  const location = useLocation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const errorId = useId()
  const usernameId = useId()
  const passwordId = useId()

  if (state.status === 'loading') {
    return <LoadingScreen />
  }

  if (state.status === 'authenticated') {
    return <Navigate to={getRedirectTarget(location.state)} replace />
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      await login(username, password)
    } catch (loginError) {
      setError(getErrorMessage(loginError))
      setPassword('')
      setSubmitting(false)
    }
  }

  return (
    <div className="grid min-h-svh place-items-center px-5 py-12">
      <main className="w-full max-w-[27rem]">
        <Link to="/" className="font-display text-xl font-semibold tracking-tight">
          Gustavo Nobre{' '}
          <span aria-hidden="true" className="text-accent-strong">
            /
          </span>
        </Link>

        <div className="mt-8 rounded-md border border-border bg-surface px-7 py-9 sm:px-9">
          <p className="tracking-[0.04em] text-foreground-secondary">
            PAINEL <span className="ml-1 text-violet">—</span>
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-[-0.04em]">Entrar</h1>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor={usernameId} className="text-sm text-foreground-secondary">
                Usuário
              </label>
              <input
                id={usernameId}
                name="username"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                required
                maxLength={64}
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                aria-describedby={error ? errorId : undefined}
                className={inputClass}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor={passwordId} className="text-sm text-foreground-secondary">
                Senha
              </label>
              <div className="relative">
                <input
                  id={passwordId}
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  maxLength={128}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  aria-describedby={error ? errorId : undefined}
                  className={`${inputClass} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-0 grid w-12 place-items-center text-foreground-secondary transition-colors hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" className="size-4" />
                  ) : (
                    <Eye aria-hidden="true" className="size-4" />
                  )}
                  <span className="sr-only">
                    {showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  </span>
                </button>
              </div>
            </div>

            {error && (
              <p
                id={errorId}
                role="alert"
                className="border-l-[3px] border-error bg-error/10 px-4 py-3 text-sm text-foreground"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex h-12 items-center justify-center gap-2.5 rounded-sm bg-primary px-6 font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-70"
            >
              {submitting && <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />}
              {submitting ? 'Entrando…' : 'Entrar'}
            </button>
          </form>
        </div>

        <Link
          to="/"
          className="group mt-6 inline-flex items-center gap-2 text-sm text-foreground-secondary transition-colors hover:text-foreground"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-4 transition-transform group-hover:-translate-x-0.5"
          />
          Voltar ao site
        </Link>
      </main>
    </div>
  )
}

export default LoginPage
