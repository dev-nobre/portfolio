import { useLocale } from '../i18n/locale-context'

const title = { pt: 'Sobre', en: 'About' }

function AboutPage() {
  const locale = useLocale()

  return <h1 className="text-5xl font-bold tracking-tighter">{title[locale]}</h1>
}

export default AboutPage
