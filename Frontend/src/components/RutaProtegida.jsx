import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function RutaProtegida({ rolRequerido, children }) {
  const { perfil, cargando } = useAuth()

  if (cargando) return <p>Cargando...</p>
  if (!perfil) return <Navigate to="/login" replace />
  if (rolRequerido && perfil.rol !== rolRequerido) return <Navigate to="/" replace />

  return children
}