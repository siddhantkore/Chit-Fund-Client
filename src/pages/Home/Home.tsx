import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import EmptyState from '@/components/ui/EmptyState'
import ErrorState from '@/components/ui/ErrorState'
import { useAuth } from '@/hooks/useAuth'
import { getMemberGroupSummaries } from '@/services/reportingService'
import type { MemberGroupFinancialSummaryDTO } from '@/types/reporting'
import type { ApiError } from '@/lib/apiError'
import { formatCurrency, formatDate } from '@/utils/format'

function Home() {
  const { user } = useAuth()
  const [summaries, setSummaries] = useState<MemberGroupFinancialSummaryDTO[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  async function loadSummaries() {
    if (!user) return
    setIsLoading(true)
    setError(null)
    try {
      const data = await getMemberGroupSummaries(user.id)
      // Guard against unexpected responses from the backend (e.g., null or object)
      if (Array.isArray(data)) {
        setSummaries(data)
      } else if (data && Array.isArray((data as any).summaries)) {
        // Some backends might wrap lists inside an object { summaries: [...] }
        setSummaries((data as any).summaries)
      } else {
        // Fallback to empty list to avoid breaking the UI
        setSummaries([])
      }
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadSummaries()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  return (
    <section style={{ padding: '0' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, marginBottom: 8 }}>Dashboard</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)', maxWidth: 600 }}>
          Real-time financial summaries across your chit groups, calculated daily from contributions, loans, and fund
          balances.
        </p>
      </div>

      {isLoading && (
        <div style={{ padding: '48px 0', textAlign: 'center' }}>
          <LoadingSpinner size="lg" label="Loading summaries…" />
        </div>
      )}

      {error && !isLoading && (
        <ErrorState message={error} onRetry={loadSummaries} />
      )}

      {!isLoading && !error && summaries.length === 0 && (
        <Card>
          <EmptyState
            title="No groups yet"
            message="You are not a member of any chit groups yet. Join a group to see financial summaries here."
          />
        </Card>
      )}

      {!isLoading && !error && summaries.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {summaries.map((summary) => (
            <Card key={`${summary.userId}-${summary.chitGroupId}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <h3 style={{ margin: 0, marginBottom: 4 }}>{summary.chitGroupName}</h3>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    {summary.chitGroupCode} • Updated {formatDate(summary.asOfDate)}
                  </div>
                </div>
              </div>

              <div className="home-grid" style={{ marginTop: 16 }}>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                    Total contributions paid
                  </div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 700 }}>{formatCurrency(summary.totalContributionsPaid)}</div>
                </div>

                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                    Current loan payable
                  </div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 700, color: summary.currentLoanPayable ? 'var(--color-danger)' : 'var(--color-text-muted)' }}>
                    {summary.currentLoanPayable ? formatCurrency(summary.currentLoanPayable) : 'None'}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                    Estimated profit share
                  </div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 700, color: summary.estimatedProfitShare ? 'var(--color-success)' : 'var(--color-text-muted)' }}>
                    {summary.estimatedProfitShare ? formatCurrency(summary.estimatedProfitShare) : 'N/A'}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}

export default Home
