import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import EmptyState from '@/components/ui/EmptyState'
import ErrorState from '@/components/ui/ErrorState'
import { getPaymentsByGroup, getPaymentsByUserAndGroup } from '@/services/paymentService'
import { useToast } from '@/components/ui/ToastContainer'
import { getAllChitGroups } from '@/services/chitGroupService'
import { getAllUsers } from '@/services/userService'
import type { PaymentDTO } from '@/types/payment'
import type { ChitGroupDTO } from '@/types/chitGroup'
import type { UserDTO } from '@/types/user'
import type { ApiError } from '@/lib/apiError'
import { formatCurrency, formatDate } from '@/utils/format'

const paymentStatuses = ['COMPLETED', 'PENDING', 'FAILED']

function PaymentList() {
  const { showToast } = useToast()
  const [payments, setPayments] = useState<PaymentDTO[]>([])
  const [groups, setGroups] = useState<ChitGroupDTO[]>([])
  const [users, setUsers] = useState<UserDTO[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filterType, setFilterType] = useState<'group' | 'user-group'>('group')
  const [selectedGroupId, setSelectedGroupId] = useState<number | ''>('')
  const [selectedUserId, setSelectedUserId] = useState<number | ''>('')

  useEffect(() => {
    loadGroups()
    loadUsers()
  }, [])

  useEffect(() => {
    loadPayments()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterType, selectedGroupId, selectedUserId])

  async function loadGroups() {
    try {
      const data = await getAllChitGroups()
      // Guard against unexpected responses (e.g., object instead of array)
      if (Array.isArray(data)) {
        setGroups(data)
      } else if (data && Array.isArray((data as any).groups)) {
        setGroups((data as any).groups)
      } else {
        setGroups([])
      }
    } catch {
      // Silently fail
    }
  }

  async function loadUsers() {
    try {
      const data = await getAllUsers()
      setUsers(data)
    } catch {
      // Silently fail
    }
  }

  async function loadPayments() {
    setIsLoading(true)
    setError(null)
    try {
      if (filterType === 'group' && selectedGroupId) {
        const data = await getPaymentsByGroup(Number(selectedGroupId))
        setPayments(data)
      } else if (filterType === 'user-group' && selectedGroupId && selectedUserId) {
        const data = await getPaymentsByUserAndGroup(Number(selectedUserId), Number(selectedGroupId))
        setPayments(data)
      } else {
        setPayments([])
      }
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleStatusChange(paymentId: number, newStatus: string) {
    try {
      const { updatePaymentStatus } = await import('@/services/paymentService')
      await updatePaymentStatus(paymentId, newStatus)
      showToast('Payment status updated successfully', 'success')
      await loadPayments()
    } catch (e) {
      const apiError = e as ApiError
      showToast(`Failed to update payment status: ${apiError.message}`, 'error')
    }
  }

  const totalAmount = payments.reduce((sum, p) => sum + p.amountPaid, 0)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, marginBottom: 8 }}>Payments</h1>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>View and manage payment records.</p>
        </div>
        <Button as="a" href="/app/payments/new">
          Record payment
        </Button>
      </div>

      <Card style={{ marginBottom: 24 }}>
        <div className="stack">
          <div>
            <label style={{ display: 'block', marginBottom: 8, fontSize: '0.9rem', fontWeight: 600 }}>
              Filter by
            </label>
            <select
              value={filterType}
              onChange={(e) => {
                setFilterType(e.target.value as 'group' | 'user-group')
                setSelectedGroupId('')
                setSelectedUserId('')
              }}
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
              <option value="group">By group (all payments)</option>
              <option value="user-group">By user and group</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 8, fontSize: '0.9rem', fontWeight: 600 }}>
              Select group *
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

          {filterType === 'user-group' && (
            <div>
              <label style={{ display: 'block', marginBottom: 8, fontSize: '0.9rem', fontWeight: 600 }}>
                Select user *
              </label>
              <select
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value ? Number(e.target.value) : '')}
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
                <option value="">Select a user...</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} (@{u.username})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </Card>

      {isLoading && (
        <div style={{ padding: '48px 0', textAlign: 'center' }}>
          <LoadingSpinner size="lg" label="Loading payments…" />
        </div>
      )}

      {error && !isLoading && (
        <ErrorState message={error} onRetry={loadPayments} />
      )}

      {!isLoading && !error && (!selectedGroupId || (filterType === 'user-group' && !selectedUserId)) && (
        <Card>
          <EmptyState message="Please select filters above to view payments." />
        </Card>
      )}

      {!isLoading && !error && payments.length === 0 && selectedGroupId && (filterType === 'group' || selectedUserId) && (
        <Card>
          <EmptyState
            title="No payments found"
            message="No payment records match your selected filters."
          />
        </Card>
      )}

      {!isLoading && !error && payments.length > 0 && (
        <>
          <Card style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                  Total payments
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{formatCurrency(totalAmount)}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                  Payment count
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{payments.length}</div>
              </div>
            </div>
          </Card>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {payments.map((payment) => (
              <Card key={payment.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ margin: 0, marginBottom: 4 }}>{payment.chitGroupName}</h3>
                    <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                      {payment.userName} • Month: {payment.month} • {formatCurrency(payment.amountPaid)}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                      Payment date: {formatDate(payment.paymentDate)} • Mode: {payment.mode}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                      Status: <strong>{payment.status}</strong>
                    </div>
                  </div>
                  <div>
                    <select
                      value={payment.status}
                      onChange={(e) => handleStatusChange(payment.id, e.target.value)}
                      style={{
                        padding: '6px 10px',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border)',
                        background: 'var(--color-surface-muted)',
                        color: 'var(--color-text)',
                        fontSize: '0.85rem',
                      }}
                    >
                      {paymentStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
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

export default PaymentList

