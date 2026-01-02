import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import ErrorState from '@/components/ui/ErrorState'
import { getChitGroupById, updateChitGroupStatus } from '@/services/chitGroupService'
import { useToast } from '@/components/ui/ToastContainer'
import type { ChitGroupDTO, ChitGroupStatus } from '@/types/chitGroup'
import type { ApiError } from '@/lib/apiError'
import { formatCurrency, formatDate } from '@/utils/format'

const statusOptions: ChitGroupStatus[] = ['ACTIVE', 'PENDING', 'COMPLETED', 'INACTIVE']

function ChitGroupDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [group, setGroup] = useState<ChitGroupDTO | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false)

  async function loadGroup() {
    if (!id) return
    setIsLoading(true)
    setError(null)
    try {
      const data = await getChitGroupById(Number(id))
      setGroup(data)
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (id) {
      loadGroup()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  async function handleStatusChange(newStatus: ChitGroupStatus) {
    if (!group) return

    setIsUpdatingStatus(true)
    setError(null)
    try {
      const updated = await updateChitGroupStatus(group.id, newStatus)
      setGroup(updated)
      showToast('Group status updated successfully', 'success')
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
      showToast(apiError.message, 'error')
    } finally {
      setIsUpdatingStatus(false)
    }
  }

  if (isLoading) {
    return (
      <div style={{ padding: '48px 0', textAlign: 'center' }}>
        <LoadingSpinner size="lg" label="Loading group…" />
      </div>
    )
  }

  if (error || !group) {
    return (
      <ErrorState
        message={error || 'Chit group not found'}
        onRetry={loadGroup}
      />
    )
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Button variant="secondary" onClick={() => navigate('/app/chit-groups', { replace: true })} style={{ marginBottom: 16 }}>
          ← Back to groups
        </Button>
        <h1 style={{ margin: 0, marginBottom: 8 }}>{group.name}</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>Chit group details and management.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card>
          <h2 style={{ margin: 0, marginBottom: 16 }}>Group information</h2>
          <div className="stack">
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Group code</div>
              <div style={{ fontWeight: 600 }}>{group.groupCode}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Status</div>
              <div style={{ fontWeight: 600 }}>
                <span
                  style={{
                    padding: '4px 8px',
                    borderRadius: 4,
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    background:
                      group.status === 'ACTIVE'
                        ? 'var(--color-success)'
                        : group.status === 'COMPLETED'
                          ? 'var(--color-accent)'
                          : group.status === 'PENDING'
                            ? 'var(--color-warning)'
                            : 'var(--color-surface-muted)',
                    color: group.status === 'INACTIVE' ? 'var(--color-text-muted)' : 'white',
                  }}
                >
                  {group.status}
                </span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Duration</div>
              <div style={{ fontWeight: 600 }}>{group.duration} months</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                Monthly contribution
              </div>
              <div style={{ fontWeight: 600 }}>{formatCurrency(group.monthlyAmount)}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Total members</div>
              <div style={{ fontWeight: 600 }}>{group.totalMembers}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Start date</div>
              <div style={{ fontWeight: 600 }}>{formatDate(group.startDate)}</div>
            </div>
            {group.fundId && (
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Fund ID</div>
                <div style={{ fontWeight: 600 }}>{group.fundId}</div>
              </div>
            )}
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Created</div>
              <div style={{ fontWeight: 600 }}>{formatDate(group.createdAt)}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <Button as="a" href={`/app/chit-groups/${group.id}/edit`} variant="secondary">
              Edit group
            </Button>
            <Button as="a" href={`/app/chit-groups/${group.id}/members`} variant="secondary">
              Manage members
            </Button>
          </div>
        </Card>

        <Card>
          <h2 style={{ margin: 0, marginBottom: 16 }}>Update status</h2>
          <div className="stack">
            <select
              value={group.status}
              onChange={(e) => handleStatusChange(e.target.value as ChitGroupStatus)}
              disabled={isUpdatingStatus}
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
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            {isUpdatingStatus && (
              <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Updating status…</div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

export default ChitGroupDetail

