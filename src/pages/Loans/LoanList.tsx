import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import EmptyState from '@/components/ui/EmptyState'
import ErrorState from '@/components/ui/ErrorState'
import { getAllLoansByUser } from '@/services/loanService'
import { useAuth } from '@/hooks/useAuth'
import type { MemberLoanSummaryDTO } from '@/types/loan'
import type { ApiError } from '@/lib/apiError'
import { formatCurrency } from '@/utils/format'

function LoanList() {
  const { user } = useAuth()
  const [loans, setLoans] = useState<MemberLoanSummaryDTO[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (user) {
      loadLoans()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  async function loadLoans() {
    if (!user) return
    setIsLoading(true)
    setError(null)
    try {
      const data = await getAllLoansByUser(user.id)
      if(Array.isArray(data)) {
        setLoans(data)
      } else if (data && Array.isArray((data as any).loans)) {
        setLoans((data as any).loans)
      } else {
        setLoans([])
      }
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  const totalPayable = loans.reduce((sum, loan) => sum + (loan.currentPayable || 0), 0)

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, marginBottom: 8 }}>My Loans</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
          View all your loans across chit groups with real-time payable amounts calculated daily.
        </p>
      </div>

      {isLoading && (
        <div style={{ padding: '48px 0', textAlign: 'center' }}>
          <LoadingSpinner size="lg" label="Loading loans…" />
        </div>
      )}

      {error && !isLoading && (
        <ErrorState message={error} onRetry={loadLoans} />
      )}

      {!isLoading && !error && loans.length === 0 && (
        <Card>
          <EmptyState
            title="No loans"
            message="You don't have any loans across your chit groups. Loans are created when you win an auction."
          />
        </Card>
      )}

      {!isLoading && !error && loans.length > 0 && (
        <>
          <Card style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                  Total payable across all loans
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-danger)' }}>
                  {formatCurrency(totalPayable)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                  Active loans
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{loans.length}</div>
              </div>
            </div>
          </Card>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {loans.map((loan) => (
              <Card key={loan.loanId}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ margin: 0, marginBottom: 4 }}>{loan.chitGroupName}</h3>
                    <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                      {loan.chitGroupCode} • Status: <strong>{loan.status}</strong>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                      Principle: {formatCurrency(loan.principle)} • Current payable:{' '}
                      <strong style={{ color: 'var(--color-danger)' }}>
                        {formatCurrency(loan.currentPayable)}
                      </strong>
                    </div>
                    {loan.daysRemaining !== null && (
                      <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                        {loan.daysRemaining > 0
                          ? `${loan.daysRemaining} days remaining`
                          : loan.daysRemaining === 0
                            ? 'Due today'
                            : 'Overdue'}
                      </div>
                    )}
                  </div>
                  <div>
                    <Button as="a" href={`/app/loans/${loan.userId}/${loan.chitGroupId}`} variant="secondary">
                      View details
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default LoanList

