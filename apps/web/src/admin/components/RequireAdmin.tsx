import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../auth-context'
import LoadingScreen from './LoadingScreen'

function RequireAdmin() {
  const { state } = useAuth()
  const location = useLocation()

  if (state.status === 'loading') {
    return <LoadingScreen />
  }

  if (state.status === 'anonymous') {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}

export default RequireAdmin
