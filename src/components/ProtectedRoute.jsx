import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute({ children, requireProfile = true }) {
  const { isAuthenticated, activeProfile } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  if (requireProfile && !activeProfile) {
    return <Navigate to="/profiles" replace />
  }
  return children
}
