import { Suspense, lazy, type ReactElement } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import LoadingScreen from './admin/components/LoadingScreen'
import { locales } from './i18n/locales'
import LocaleLayout from './layouts/LocaleLayout'
import AboutPage from './pages/AboutPage'
import HomePage from './pages/HomePage'
import KnowledgePage from './pages/KnowledgePage'
import NotFoundPage from './pages/NotFoundPage'
import ProjectsPage from './pages/ProjectsPage'
import ResumePage from './pages/ResumePage'
import { notFoundPaths, pageKeys, pagePaths, type PageKey } from './routes/paths'

const AdminApp = lazy(() => import('./admin/AdminApp'))

const pageElements: Record<PageKey, ReactElement> = {
  home: <HomePage />,
  about: <AboutPage />,
  projects: <ProjectsPage />,
  knowledge: <KnowledgePage />,
  resume: <ResumePage />,
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <AdminApp />
            </Suspense>
          }
        />
        {locales.map((locale) => (
          <Route key={locale} element={<LocaleLayout locale={locale} />}>
            {pageKeys.map((page) => (
              <Route key={page} path={pagePaths[locale][page]} element={pageElements[page]} />
            ))}
            <Route path={notFoundPaths[locale]} element={<NotFoundPage />} />
          </Route>
        ))}
      </Routes>
    </BrowserRouter>
  )
}

export default App
