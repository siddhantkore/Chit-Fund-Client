import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { getLedgerById } from '@/services/ledgerService'
import type { LedgerDTO } from '@/types/ledger'
import type { ApiError } from '@/lib/apiError'
import { formatCurrency, formatDate } from '@/utils/format'

function LedgerDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [entry, setEntry] = useState<LedgerDTO | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (id) {
      loadEntry()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  async function loadEntry() {
    if (!id) return
    setIsLoading(true)
    setError(null)
    try {
      const data = await getLedgerById(Number(id))
      setEntry(data)
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--color-text-muted)' }}>
        Loading ledger entry…
      </div>
    )
  }

  if (error || !entry) {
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
          {error || 'Ledger entry not found'}
        </div>
        <Button onClick={() => navigate('/app/ledger', { replace: true })}>Back to ledger</Button>
      </div>
    )
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Button variant="secondary" onClick={() => navigate('/app/ledger', { replace: true })} style={{ marginBottom: 16 }}>
          ← Back to ledger
        </Button>
        <h1 style={{ margin: 0, marginBottom: 8 }}>Ledger Entry Details</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>Detailed information for this ledger entry.</p>
      </div>

      <Card>
        <h2 style={{ margin: 0, marginBottom: 16 }}>Entry Information</h2>
        <div className="stack">
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Entry type</div>
            <div style={{ fontWeight: 600 }}>
              <span
                style={{
                  padding: '4px 8px',
                  borderRadius: 4,
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  background: entry.entryType === 'CREDIT' ? 'var(--color-success)' : 'var(--color-danger)',
                  color: 'white',
                }}
              >
                {entry.entryType}
              </span>
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Amount</div>
            <div style={{ fontWeight: 600, fontSize: '1.2rem' }}>{formatCurrency(entry.amount)}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Entry date</div>
            <div style={{ fontWeight: 600 }}>{formatDate(entry.entryDate)}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Chit group</div>
            <div style={{ fontWeight: 600 }}>{entry.chitGroupName}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>User</div>
            <div style={{ fontWeight: 600 }}>{entry.userName}</div>
          </div>
          {entry.referenceId && (
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                Reference ID
              </div>
              <div style={{ fontWeight: 600 }}>{entry.referenceId}</div>
            </div>
          )}
          {entry.remark && (
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Remark</div>
              <div style={{ fontWeight: 600 }}>{entry.remark}</div>
            </div>
          )}
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Created</div>
            <div style={{ fontWeight: 600 }}>{formatDate(entry.createdAt)}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Last updated</div>
            <div style={{ fontWeight: 600 }}>{formatDate(entry.updatedAt)}</div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default LedgerDetail

