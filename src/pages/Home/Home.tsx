import Card from '@/components/ui/Card'

function Home() {
  return (
    <section className="container" style={{ padding: '32px 0 48px' }}>
      <h1 style={{ marginBottom: 16 }}>Console home</h1>
      <p style={{ marginTop: 0, color: 'var(--color-text-muted)', maxWidth: 600 }}>
        This area will surface authenticated dashboards driven by your Spring endpoints, including group summaries,
        member positions, payments, and loans.
      </p>
      <div className="home-grid">
        <Card title="Groups overview">
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
            Later commits will call chit group, reporting, and membership APIs to populate this section.
          </p>
        </Card>
        <Card title="Member position">
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
            We will wire real-time member summaries using loan, payments, ledger, and reporting endpoints.
          </p>
        </Card>
      </div>
    </section>
  )
}

export default Home
