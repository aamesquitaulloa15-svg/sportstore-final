import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <div style={{ padding: '60px', textAlign: 'center', color: '#6b7280' }}>Cargando...</div>
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />
  if (adminOnly && user.role !== 'admin') return <Navigate to="/tienda" replace />
  if (!adminOnly && user.role === 'admin' && ['/carrito', '/checkout', '/favoritos'].includes(location.pathname)) {
    return <Navigate to="/admin" replace />
  }
  return children
}
