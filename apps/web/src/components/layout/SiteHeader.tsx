import { Menu, X } from 'lucide-react'
import { useId, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { useLocale } from '../../i18n/locale-context'
import { useMessages } from '../../i18n/use-messages'
import { pageKeys, pagePaths } from '../../routes/paths'
import Container from './Container'
import LanguageSwitcher from './LanguageSwitcher'

function desktopLinkClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? 'border-b-[3px] border-accent py-1.5 font-semibold text-foreground'
    : 'border-b-[3px] border-transparent py-1.5 text-foreground-secondary transition-colors hover:text-foreground'
}

function mobileLinkClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? 'border-l-[3px] border-accent bg-surface px-4 py-3 font-semibold text-foreground'
    : 'border-l-[3px] border-transparent px-4 py-3 text-foreground-secondary hover:bg-surface hover:text-foreground'
}

function SiteHeader() {
  const locale = useLocale()
  const t = useMessages()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()

  const links = pageKeys.map((page) => ({
    page,
    to: pagePaths[locale][page],
    label: t.nav[page],
  }))

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="border-b border-border">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        {t.nav.skipToContent}
      </a>
      <Container className="flex min-h-17 items-center justify-between gap-6">
        <Link
          to={pagePaths[locale].home}
          onClick={closeMenu}
          className="font-display text-xl font-semibold tracking-tight"
        >
          Gustavo Nobre{' '}
          <span aria-hidden="true" className="text-accent-strong">
            /
          </span>
        </Link>

        <nav aria-label={t.nav.label} className="hidden items-center gap-10 md:flex lg:gap-14">
          {links.map((link) => (
            <NavLink
              key={link.page}
              to={link.to}
              end={link.page === 'home'}
              className={desktopLinkClass}
            >
              {link.label}
            </NavLink>
          ))}
          <LanguageSwitcher />
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-11 place-items-center rounded-sm border border-border-strong text-foreground"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
            <span className="sr-only">{menuOpen ? t.nav.closeMenu : t.nav.openMenu}</span>
          </button>
        </div>
      </Container>

      {menuOpen && (
        <nav id={menuId} aria-label={t.nav.label} className="border-t border-border md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {links.map((link) => (
              <NavLink
                key={link.page}
                to={link.to}
                end={link.page === 'home'}
                onClick={closeMenu}
                className={mobileLinkClass}
              >
                {link.label}
              </NavLink>
            ))}
          </Container>
        </nav>
      )}
    </header>
  )
}

export default SiteHeader
