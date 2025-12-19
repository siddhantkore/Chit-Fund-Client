import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

function LandingPage() {
  return (
    <section className="container" style={{ padding: '80px 0 48px' }}>
      <header className="app__hero" aria-labelledby="landing-title">
        <p className="app__eyebrow">Chit Fund Management</p>
        <h1 id="landing-title" className="app__title">
          Operate chits with clarity and control.
        </h1>
        <p className="app__subtitle">
          Securely manage members, auctions, payments, and reports powered by your Spring Boot backend. Sign in to
          access your console or create an account to get started.
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
          <Button as="a" href="/login">
            Log in
          </Button>
          <Button as="a" variant="secondary" href="/register">
            Register
          </Button>
        </div>
      </header>

      <div className="home-grid" aria-label="Highlights">
        <Card title="Operational dashboards">
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
            Upcoming screens will surface real-time summaries from group, member, loan, and ledger APIs.
          </p>
        </Card>
        <Card title="Audit-friendly history">
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
            Every payment, auction, and ledger entry will be visible and filterable based strictly on backend
            contracts.
          </p>
        </Card>
      </div>
    </section>
  )
}

export default LandingPage
