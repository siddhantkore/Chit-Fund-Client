import { Navigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

type AdminOnlyProps = {
  children: React.ReactNode
}

export function AdminOnly({ children }: AdminOnlyProps) {
  const { user } = useAuth()

  if (user?.role !== 'ADMIN') {
    return <Navigate to="/app" replace />
  }

  return <>{children}</>
}

