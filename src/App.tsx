import './App.css'
import AppShell from '@/components/layout/AppShell'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'

function App() {
  return (
    <AppShell
      hero={
        <header className="app__hero">
          <p className="app__eyebrow">Chit Fund Management</p>
          <h1 className="app__title">Frontend foundation ready</h1>
          <p className="app__subtitle">
            The design system, layout shell, and base form controls are in place. Next we will wire routing, auth,
            and role-aware experiences to the Spring APIs.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 18, flexWrap: 'wrap' }}>
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
        </header>
      }
    >
      <div className="home-grid">
        <Card title="Form controls">
          <div className="stack" style={{ maxWidth: 420 }}>
            <Input label="Group code" placeholder="e.g., CHIT-2025-01" />
            <Input label="Monthly amount" type="number" placeholder="Enter amount" hint="Validates before submit" />
          </div>
        </Card>
        <Card title="Layout ready">
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
            Use <code>AppShell</code> to wrap authenticated and public pages with consistent padding, footer, and
            future navigation.
          </p>
        </Card>
      </div>
    </AppShell>
  )
}

export default App
