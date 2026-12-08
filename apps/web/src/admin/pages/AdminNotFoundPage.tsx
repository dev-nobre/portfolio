import { Link } from 'react-router'
import AdminPageHeader from '../components/AdminPageHeader'

function AdminNotFoundPage() {
  return (
    <>
      <AdminPageHeader
        title="Página não encontrada"
        description="Este endereço não existe no painel."
      />
      <Link
        to="/admin"
        className="mt-8 inline-flex rounded-sm border border-border-control px-5 py-3 transition-colors hover:border-foreground"
      >
        Voltar à visão geral
      </Link>
    </>
  )
}

export default AdminNotFoundPage
