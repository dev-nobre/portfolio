import { Link } from 'react-router'
import { useLocale } from '../i18n/locale-context'
import { pagePaths } from '../routes/paths'

const content = {
  pt: { title: 'Página não encontrada', back: 'Voltar ao início' },
  en: { title: 'Page not found', back: 'Back to home' },
}

function NotFoundPage() {
  const locale = useLocale()
  const text = content[locale]

  return (
    <section className="flex flex-col items-start gap-6">
      <p className="text-muted">404</p>
      <h1 className="text-5xl font-bold tracking-tighter">{text.title}</h1>
      <Link
        to={pagePaths[locale].home}
        className="rounded-sm border border-border-strong px-5 py-3 transition-colors hover:border-secondary"
      >
        {text.back}
      </Link>
    </section>
  )
}

export default NotFoundPage
