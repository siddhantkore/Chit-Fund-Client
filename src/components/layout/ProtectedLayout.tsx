import { Outlet } from 'react-router-dom'
import AppShell from '@/components/layout/AppShell'

function ProtectedLayout() {
  // Auth guard will be wired once auth state is implemented.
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
              {/* Filled with real user info after auth implementation */}
              Signed in user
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


