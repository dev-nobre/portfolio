import { Link, useLocation } from 'react-router'
import { useLocale } from '../../i18n/locale-context'
import { saveLocalePreference } from '../../i18n/locale-preference'
import { htmlLang, locales } from '../../i18n/locales'
import { useMessages } from '../../i18n/use-messages'
import { getAlternatePath } from '../../routes/paths'

function LanguageSwitcher() {
  const locale = useLocale()
  const t = useMessages()
  const { pathname } = useLocation()

  return (
    <div role="group" aria-label={t.language.label} className="flex items-center gap-2 text-sm">
      {locales.map((target, index) => (
        <span key={target} className="flex items-center gap-2">
          {index > 0 && (
            <span aria-hidden="true" className="text-accent-strong">
              /
            </span>
          )}
          <Link
            to={getAlternatePath(pathname, target)}
            hrefLang={htmlLang[target]}
            aria-current={target === locale ? 'true' : undefined}
            onClick={() => saveLocalePreference(target)}
            className={
              target === locale
                ? 'font-semibold text-foreground'
                : 'text-muted transition-colors hover:text-foreground'
            }
          >
            {target.toUpperCase()}
            <span className="sr-only" lang={htmlLang[target]}>
              {' '}
              — {t.language[target]}
            </span>
          </Link>
        </span>
      ))}
    </div>
  )
}

export default LanguageSwitcher
