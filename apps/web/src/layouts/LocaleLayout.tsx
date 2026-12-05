import { useEffect } from 'react'
import { Outlet } from 'react-router'
import { htmlLang, type Locale } from '../i18n/locales'
import { LocaleContext } from '../i18n/locale-context'

type LocaleLayoutProps = {
  locale: Locale
}

function LocaleLayout({ locale }: LocaleLayoutProps) {
  useEffect(() => {
    document.documentElement.lang = htmlLang[locale]
  }, [locale])

  return (
    <LocaleContext value={locale}>
      <main className="mx-auto min-h-svh max-w-6xl px-6 py-16">
        <Outlet />
      </main>
    </LocaleContext>
  )
}

export default LocaleLayout
