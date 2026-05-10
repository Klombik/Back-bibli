import { Navigate } from 'react-router-dom'
import type { User } from '../types'

type Props = {
  user: User | null
  children: JSX.Element
  adminOnly?: boolean
}

export function ProtectedRoute({ user, children, adminOnly = false }: Props) {
  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (adminOnly && !user.is_staff) {
    return <Navigate to="/" replace />
  }

  return children
}