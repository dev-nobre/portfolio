import { useMessages } from '../i18n/use-messages'

function ProjectsPage() {
  const t = useMessages()

  return <h1 className="text-5xl font-bold tracking-tighter">{t.pages.projects}</h1>
}

export default ProjectsPage
