import { Outlet, useLocation, Navigate } from 'react-router-dom'
import AppShell from '@/components/layout/AppShell'
import { useAuth } from '@/hooks/useAuth'

function ProtectedLayout() {
  const { isAuthenticated, user } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return (
    <AppShell
      header={
        <header
          className="surface"
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 10,
            marginBottom: 16,
            backdropFilter: 'blur(16px)',
          }}
        >
          <div
            className="container"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 0',
            }}
          >
            <div>
              <strong>Chit Fund Console</strong>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Authenticated area</div>
            </div>
            <div
              aria-label="User menu"
              style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}
            >
              {user?.username}
            </div>
          </div>
        </header>
      }
    >
      <Outlet />
    </AppShell>
  )
}

export default ProtectedLayout


