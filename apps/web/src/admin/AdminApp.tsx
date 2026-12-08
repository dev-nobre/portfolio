import { useEffect } from 'react'
import { Route, Routes } from 'react-router'
import AuthProvider from './AuthProvider'
import AdminLayout from './components/AdminLayout'
import RequireAdmin from './components/RequireAdmin'
import AdminHomePage from './pages/AdminHomePage'
import AdminNotFoundPage from './pages/AdminNotFoundPage'
import AdminSectionPage from './pages/AdminSectionPage'
import LoginPage from './pages/LoginPage'
import { adminSections } from './sections'

function useAdminDocument() {
  useEffect(() => {
    const previousTitle = document.title
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex, nofollow'

    document.title = 'Painel — Gustavo Nobre'
    document.documentElement.lang = 'pt-BR'
    document.head.append(robots)

    return () => {
      document.title = previousTitle
      robots.remove()
    }
  }, [])
}

function AdminApp() {
  useAdminDocument()

  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<LoginPage />} />
        <Route element={<RequireAdmin />}>
          <Route element={<AdminLayout />}>
            <Route index element={<AdminHomePage />} />
            {adminSections.map((section) => (
              <Route
                key={section.path}
                path={section.path}
                element={<AdminSectionPage section={section} />}
              />
            ))}
            <Route path="*" element={<AdminNotFoundPage />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default AdminApp
