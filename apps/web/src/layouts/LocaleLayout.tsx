import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { useEffect } from 'react'
import { Outlet } from 'react-router'
import Container from '../components/layout/Container'
import SiteFooter from '../components/layout/SiteFooter'
import SiteHeader from '../components/layout/SiteHeader'
import { LocaleContext } from '../i18n/locale-context'
import { htmlLang, type Locale } from '../i18n/locales'

type LocaleLayoutProps = {
  locale: Locale
}

function LocaleLayout({ locale }: LocaleLayoutProps) {
  useEffect(() => {
    document.documentElement.lang = htmlLang[locale]
  }, [locale])

  return (
    <LocaleContext value={locale}>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <div className="flex min-h-svh flex-col">
            <SiteHeader />
            <main id="content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
              <Container className="flex flex-1 flex-col pt-10 md:pt-12">
                <Outlet />
              </Container>
            </main>
            <SiteFooter />
          </div>
        </MotionConfig>
      </LazyMotion>
    </LocaleContext>
  )
}

export default LocaleLayout
