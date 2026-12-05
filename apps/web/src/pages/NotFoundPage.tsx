import { Link } from 'react-router'
import { useLocale } from '../i18n/locale-context'
import { useMessages } from '../i18n/use-messages'
import { pagePaths } from '../routes/paths'

function NotFoundPage() {
  const locale = useLocale()
  const t = useMessages()

  return (
    <section className="flex flex-col items-start gap-6">
      <p className="text-muted">404</p>
      <h1 className="text-5xl font-bold tracking-tighter">{t.notFound.title}</h1>
      <Link
        to={pagePaths[locale].home}
        className="rounded-sm border border-border-strong px-5 py-3 transition-colors hover:border-secondary"
      >
        {t.notFound.back}
      </Link>
    </section>
  )
}

export default NotFoundPage
