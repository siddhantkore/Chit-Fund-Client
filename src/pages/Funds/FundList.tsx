import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import EmptyState from '@/components/ui/EmptyState'
import ErrorState from '@/components/ui/ErrorState'
import { getAllFunds } from '@/services/fundService'
import type { FundsDTO } from '@/types/fund'
import type { ApiError } from '@/lib/apiError'
import { formatCurrency, formatDate } from '@/utils/format'

function FundList() {
  const [funds, setFunds] = useState<FundsDTO[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  async function loadFunds() {
    setIsLoading(true)
    setError(null)
    try {
      const data = await getAllFunds()
      setFunds(data)
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadFunds()
  }, [])

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, marginBottom: 8 }}>Funds</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
          View and manage funds associated with chit groups.
        </p>
      </div>

      {isLoading && (
        <div style={{ padding: '48px 0', textAlign: 'center' }}>
          <LoadingSpinner size="lg" label="Loading funds…" />
        </div>
      )}

      {error && !isLoading && (
        <ErrorState message={error} onRetry={loadFunds} />
      )}

      {!isLoading && !error && funds.length === 0 && (
        <Card>
          <EmptyState
            title="No funds found"
            message="No funds have been created yet. Funds are automatically created when chit groups are created."
          />
        </Card>
      )}

      {!isLoading && !error && funds.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {funds.map((fund) => (
            <Card key={fund.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: 0, marginBottom: 4 }}>{fund.name}</h3>
                  <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                    {fund.chitGroupName}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                    Total amount: {formatCurrency(fund.totalAmount)} • Interest rate: {fund.interestRate}% • Cycle
                    period: {fund.cyclePeriod}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    Created {formatDate(fund.createdAt)}
                  </div>
                </div>
                <div>
                  <Button as="a" href={`/app/funds/${fund.id}`} variant="secondary">
                    View details
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default FundList

