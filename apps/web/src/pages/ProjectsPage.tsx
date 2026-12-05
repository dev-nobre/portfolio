import { useLocale } from '../i18n/locale-context'

const title = { pt: 'Projetos', en: 'Projects' }

function ProjectsPage() {
  const locale = useLocale()

  return <h1 className="text-5xl font-bold tracking-tighter">{title[locale]}</h1>
}

export default ProjectsPage
