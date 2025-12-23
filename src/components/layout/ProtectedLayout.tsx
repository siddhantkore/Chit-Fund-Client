import { Outlet, useLocation, Navigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { AppNavigation } from '@/components/navigation/AppNavigation'
import { UserMenu } from '@/components/navigation/UserMenu'

function ProtectedLayout() {
  const { isAuthenticated, user } = useAuth()
  const location = useLocation()

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside
        className="surface"
        style={{
          width: 240,
          minHeight: '100vh',
          borderRight: '1px solid var(--color-border)',
          padding: '16px 0',
          position: 'sticky',
          top: 0,
          alignSelf: 'flex-start',
        }}
      >
        <div style={{ padding: '0 16px 16px', borderBottom: '1px solid var(--color-border)', marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: 4 }}>Chit Fund</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Management Console</div>
        </div>
        <div style={{ padding: '0 12px' }}>
          <AppNavigation userRole={user.role} />
        </div>
      </aside>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <header
          className="surface"
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 10,
            borderBottom: '1px solid var(--color-border)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 24px',
            }}
          >
            <div>
              <strong>Dashboard</strong>
            </div>
            <UserMenu />
          </div>
        </header>

        <main style={{ flex: 1, padding: '24px' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default ProtectedLayout


