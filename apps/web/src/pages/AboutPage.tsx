import { useMessages } from '../i18n/use-messages'

function AboutPage() {
  const t = useMessages()

  return <h1 className="text-5xl font-bold tracking-tighter">{t.pages.about}</h1>
}

export default AboutPage
