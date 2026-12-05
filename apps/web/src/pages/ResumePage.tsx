import { useMessages } from '../i18n/use-messages'

function ResumePage() {
  const t = useMessages()

  return <h1 className="text-5xl font-bold tracking-tighter">{t.pages.resume}</h1>
}

export default ResumePage
