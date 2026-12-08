import { ExternalLink, LayoutDashboard, LogOut, Menu, X } from 'lucide-react'
import { useId, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router'
import { useAuth } from '../auth-context'
import { adminSections } from '../sections'

function navLinkClass({ isActive }: { isActive: boolean }) {
  const base = 'flex items-center gap-3.5 border-l-[3px] px-5 py-3 transition-colors'

  return isActive
    ? `${base} border-accent bg-surface font-semibold text-foreground`
    : `${base} border-transparent text-foreground-secondary hover:bg-surface hover:text-foreground`
}

function Brand() {
  return (
    <Link to="/admin" className="font-display text-xl font-semibold tracking-tight">
      Gustavo Nobre{' '}
      <span aria-hidden="true" className="text-accent-strong">
        /
      </span>
    </Link>
  )
}

function AdminLayout() {
  const { state, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const menuId = useId()
  const username = state.status === 'authenticated' ? state.username : ''

  const closeMenu = () => setMenuOpen(false)

  const handleLogout = () => {
    setLoggingOut(true)
    logout().catch(() => setLoggingOut(false))
  }

  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <a
        href="#admin-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <div className="flex min-h-17 items-center justify-between border-b border-border px-5 lg:hidden">
        <Brand />
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
          className="grid size-11 place-items-center rounded-sm border border-border-strong"
        >
          {menuOpen ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
          <span className="sr-only">{menuOpen ? 'Fechar menu' : 'Abrir menu'}</span>
        </button>
      </div>

      <aside
        id={menuId}
        className={`${menuOpen ? 'flex' : 'hidden'} flex-col border-b border-border lg:sticky lg:top-0 lg:flex lg:h-svh lg:border-r lg:border-b-0`}
      >
        <div className="hidden px-6 pt-7 pb-8 lg:block">
          <Brand />
          <p className="mt-2 text-sm tracking-[0.04em] text-muted">
            PAINEL <span className="text-violet">—</span>
          </p>
        </div>

        <nav aria-label="Seções do painel" className="flex flex-col gap-1 py-3 lg:py-0">
          <NavLink to="/admin" end onClick={closeMenu} className={navLinkClass}>
            <LayoutDashboard aria-hidden="true" strokeWidth={1.6} className="size-5 shrink-0" />
            Visão geral
          </NavLink>
          {adminSections.map(({ path, label, Icon, iconClassName }) => (
            <NavLink key={path} to={path} onClick={closeMenu} className={navLinkClass}>
              <Icon
                aria-hidden="true"
                strokeWidth={1.6}
                className={`size-5 shrink-0 ${iconClassName}`}
              />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-1 border-t border-border py-4">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3.5 px-6 py-2.5 text-sm text-foreground-secondary transition-colors hover:text-foreground"
          >
            <ExternalLink aria-hidden="true" className="size-4" />
            Ver site
            <span className="sr-only">(abre em nova aba)</span>
          </a>
          <p className="px-6 py-2 text-sm text-muted">
            Conectado como <span className="text-foreground">{username}</span>
          </p>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex items-center gap-3.5 px-6 py-2.5 text-left text-sm text-foreground-secondary transition-colors hover:text-accent-strong disabled:opacity-60"
          >
            <LogOut aria-hidden="true" className="size-4" />
            {loggingOut ? 'Saindo…' : 'Sair'}
          </button>
        </div>
      </aside>

      <main
        id="admin-content"
        tabIndex={-1}
        className="px-5 py-8 outline-none md:px-10 lg:px-14 lg:py-12"
      >
        <div className="mx-auto max-w-[72rem]">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AdminLayout
