import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { getAllLoansByGroup } from '@/services/loanService'
import { getAllChitGroups } from '@/services/chitGroupService'
import type { MemberLoanResponseDTO } from '@/types/loan'
import type { ChitGroupDTO } from '@/types/chitGroup'
import type { ApiError } from '@/lib/apiError'
import { formatCurrency, formatDate } from '@/utils/format'

function GroupLoans() {
  const [loans, setLoans] = useState<MemberLoanResponseDTO[]>([])
  const [groups, setGroups] = useState<ChitGroupDTO[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedGroupId, setSelectedGroupId] = useState<number | ''>('')

  useEffect(() => {
    loadGroups()
  }, [])

  useEffect(() => {
    if (selectedGroupId) {
      loadLoans()
    } else {
      setLoans([])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedGroupId])

  async function loadGroups() {
    try {
      const data = await getAllChitGroups()
      setGroups(data)
    } catch {
      // Silently fail
    }
  }

  async function loadLoans() {
    if (!selectedGroupId) return
    setIsLoading(true)
    setError(null)
    try {
      const data = await getAllLoansByGroup(Number(selectedGroupId))
      setLoans(data)
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  const totalOutstanding = loans.reduce((sum, loan) => sum + loan.currentPayable, 0)

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, marginBottom: 8 }}>Group Loans</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
          View all loans for members in a chit group. Current payable amounts are calculated daily.
        </p>
      </div>

      <Card style={{ marginBottom: 24 }}>
        <div className="stack">
          <div>
            <label style={{ display: 'block', marginBottom: 8, fontSize: '0.9rem', fontWeight: 600 }}>
              Select group
            </label>
            <select
              value={selectedGroupId}
              onChange={(e) => setSelectedGroupId(e.target.value ? Number(e.target.value) : '')}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                background: 'var(--color-surface-muted)',
                color: 'var(--color-text)',
                fontSize: 'var(--text-md)',
              }}
            >
              <option value="">Select a group...</option>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name} ({group.groupCode})
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {isLoading && (
        <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--color-text-muted)' }}>
          Loading loans…
        </div>
      )}

      {error && (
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
          {error}
        </div>
      )}

      {!isLoading && !error && !selectedGroupId && (
        <Card>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>Please select a group to view loans.</p>
        </Card>
      )}

      {!isLoading && !error && selectedGroupId && loans.length === 0 && (
        <Card>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>No loans found for this group.</p>
        </Card>
      )}

      {!isLoading && !error && loans.length > 0 && (
        <>
          <Card style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                  Total outstanding
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-danger)' }}>
                  {formatCurrency(totalOutstanding)}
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
              <Card key={loan.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ margin: 0, marginBottom: 4 }}>{loan.userName}</h3>
                    <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                      {loan.chitGroupName} ({loan.chitGroupCode}) • Status: <strong>{loan.status}</strong>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                      Principle: {formatCurrency(loan.principle)} • Interest rate: {loan.interestRate}% • Current
                      payable:{' '}
                      <strong style={{ color: 'var(--color-danger)' }}>{formatCurrency(loan.currentPayable)}</strong>
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                      Start: {formatDate(loan.startDate)} • End: {formatDate(loan.endDate)}
                    </div>
                  </div>
                  <div>
                    <Button
                      as="a"
                      href={`/app/loans/${loan.userId}/${loan.chitGroupId}`}
                      variant="secondary"
                    >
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

export default GroupLoans

