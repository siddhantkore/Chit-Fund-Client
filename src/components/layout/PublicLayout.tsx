import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
import AppShell from '@/components/layout/AppShell'

function PublicLayout() {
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
          <nav
            className="container"
            aria-label="Primary"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 0',
              gap: 16,
            }}
          >
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <span
                aria-hidden="true"
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 999,
                  background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-strong))',
                  display: 'inline-block',
                }}
              />
              <span style={{ fontWeight: 700 }}>Chit Fund Console</span>
            </Link>
            <div style={{ display: 'flex', gap: 12 }}>
              <Link to="/login">Log in</Link>
              <Link to="/register">Register</Link>
            </div>
          </nav>
        </header>
      }
    >
      <Outlet />
    </AppShell>
  )
}

export default PublicLayout


