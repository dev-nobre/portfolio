import { useMessages } from '../i18n/use-messages'

function KnowledgePage() {
  const t = useMessages()

  return <h1 className="text-5xl font-bold tracking-tighter">{t.pages.knowledge}</h1>
}

export default KnowledgePage
