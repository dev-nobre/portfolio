import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { useAuth } from '../auth-context'
import AdminPageHeader from '../components/AdminPageHeader'
import { adminSections } from '../sections'

function AdminHomePage() {
  const { state } = useAuth()
  const username = state.status === 'authenticated' ? state.username : ''

  return (
    <>
      <AdminPageHeader
        title="Visão geral"
        description={`Olá, ${username}. Escolha uma seção para gerenciar o conteúdo do site.`}
      />
      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        {adminSections.map(({ path, label, description, Icon, iconClassName }) => (
          <li key={path}>
            <Link
              to={path}
              className="group flex h-full items-start gap-5 rounded-md border border-border bg-surface p-6 transition-colors duration-300 hover:border-border-strong hover:bg-surface-raised"
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.4}
                className={`size-9 shrink-0 ${iconClassName}`}
              />
              <span className="flex flex-1 flex-col gap-2">
                <span className="flex items-center justify-between gap-3 text-lg font-semibold">
                  {label}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 text-foreground-secondary transition-transform group-hover:translate-x-1"
                  />
                </span>
                <span className="text-sm leading-relaxed text-foreground-secondary">
                  {description}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}

export default AdminHomePage
