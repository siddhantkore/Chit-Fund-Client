import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { getLoanByUserAndGroup, getCurrentPayable } from '@/services/loanService'
import type { MemberLoanResponseDTO } from '@/types/loan'
import type { ApiError } from '@/lib/apiError'
import { formatCurrency, formatDate } from '@/utils/format'

function LoanDetail() {
  const { userId, groupId } = useParams<{ userId: string; groupId: string }>()
  const navigate = useNavigate()
  const [loan, setLoan] = useState<MemberLoanResponseDTO | null>(null)
  const [currentPayable, setCurrentPayable] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (userId && groupId) {
      loadLoan()
      loadCurrentPayable()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, groupId])

  async function loadLoan() {
    if (!userId || !groupId) return
    setIsLoading(true)
    setError(null)
    try {
      const data = await getLoanByUserAndGroup(Number(userId), Number(groupId))
      setLoan(data)
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function loadCurrentPayable() {
    if (!userId || !groupId) return
    try {
      const payable = await getCurrentPayable(Number(userId), Number(groupId))
      setCurrentPayable(payable)
    } catch {
      // Silently fail - currentPayable is optional
    }
  }

  if (isLoading) {
    return (
      <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--color-text-muted)' }}>Loading loan…</div>
    )
  }

  if (error || !loan) {
    return (
      <div>
        <div
          role="alert"
          style={{
            padding: '16px',
            background: 'var(--color-danger)',
            color: 'white',
            borderRadius: 8,
            marginBottom: 24,
          }}
        >
          {error || 'Loan not found'}
        </div>
        <Button onClick={() => navigate('/app/loans', { replace: true })}>Back to loans</Button>
      </div>
    )
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Button variant="secondary" onClick={() => navigate('/app/loans', { replace: true })} style={{ marginBottom: 16 }}>
          ← Back to loans
        </Button>
        <h1 style={{ margin: 0, marginBottom: 8 }}>Loan Details</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
          Detailed loan information with real-time payable amount calculation.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card>
          <h2 style={{ margin: 0, marginBottom: 16 }}>Loan Information</h2>
          <div className="stack">
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Chit group</div>
              <div style={{ fontWeight: 600 }}>
                {loan.chitGroupName} ({loan.chitGroupCode})
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Borrower</div>
              <div style={{ fontWeight: 600 }}>{loan.userName}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Principle</div>
              <div style={{ fontWeight: 600, fontSize: '1.2rem' }}>{formatCurrency(loan.principle)}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                Current payable
              </div>
              <div style={{ fontWeight: 600, fontSize: '1.2rem', color: 'var(--color-danger)' }}>
                {currentPayable !== null ? formatCurrency(currentPayable) : formatCurrency(loan.currentPayable)}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: 4 }}>
                (Calculated daily from interest accrual)
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                Interest rate
              </div>
              <div style={{ fontWeight: 600 }}>{loan.interestRate}%</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Tenure</div>
              <div style={{ fontWeight: 600 }}>{loan.tenure}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Start date</div>
              <div style={{ fontWeight: 600 }}>{formatDate(loan.startDate)}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>End date</div>
              <div style={{ fontWeight: 600 }}>{formatDate(loan.endDate)}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Status</div>
              <div style={{ fontWeight: 600 }}>{loan.status}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Created</div>
              <div style={{ fontWeight: 600 }}>{formatDate(loan.createdAt)}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Last updated</div>
              <div style={{ fontWeight: 600 }}>{formatDate(loan.updatedAt)}</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default LoanDetail

