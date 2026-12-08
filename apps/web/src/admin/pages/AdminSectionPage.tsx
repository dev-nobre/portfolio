import { Construction } from 'lucide-react'
import AdminPageHeader from '../components/AdminPageHeader'
import type { AdminSection } from '../sections'

function AdminSectionPage({ section }: { section: AdminSection }) {
  return (
    <>
      <AdminPageHeader title={section.label} description={section.description} />
      <div className="mt-8 flex items-center gap-4 rounded-md border border-dashed border-border-strong px-6 py-10 text-foreground-secondary">
        <Construction aria-hidden="true" strokeWidth={1.4} className="size-7 shrink-0 text-muted" />
        Esta seção será construída nas próximas etapas.
      </div>
    </>
  )
}

export default AdminSectionPage
