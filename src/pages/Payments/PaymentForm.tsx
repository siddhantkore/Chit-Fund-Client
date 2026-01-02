import { FormEvent, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { createPayment } from '@/services/paymentService'
import { useToast } from '@/components/ui/ToastContainer'
import { getAllChitGroups } from '@/services/chitGroupService'
import { getGroupMembers } from '@/services/membershipService'
import type { CreatePaymentDTO } from '@/types/payment'
import type { ChitGroupDTO } from '@/types/chitGroup'
import type { MembershipDTO } from '@/types/membership'
import type { ApiError } from '@/lib/apiError'

const paymentModes = ['CASH', 'BANK_TRANSFER', 'UPI', 'CHEQUE', 'OTHER']

function PaymentForm() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [groups, setGroups] = useState<ChitGroupDTO[]>([])
  const [members, setMembers] = useState<MembershipDTO[]>([])
  const [selectedGroupId, setSelectedGroupId] = useState<number | ''>('')

  useEffect(() => {
    loadGroups()
  }, [])

  useEffect(() => {
    if (selectedGroupId) {
      loadMembers()
    } else {
      setMembers([])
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

  async function loadMembers() {
    if (!selectedGroupId) return
    try {
      const data = await getGroupMembers(Number(selectedGroupId))
      setMembers(data)
    } catch {
      setMembers([])
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const payload: CreatePaymentDTO = {
      month: String(formData.get('month') ?? '').trim(),
      amountPaid: Number(formData.get('amountPaid')),
      paymentDate: String(formData.get('paymentDate') ?? ''),
      mode: String(formData.get('mode') ?? ''),
      userId: Number(formData.get('userId')),
      chitGroupId: Number(formData.get('chitGroupId')),
    }

    if (
      !payload.month ||
      !Number.isFinite(payload.amountPaid) ||
      !payload.paymentDate ||
      !payload.mode ||
      !Number.isFinite(payload.userId) ||
      !Number.isFinite(payload.chitGroupId)
    ) {
      setError('All fields are required and numeric fields must be valid numbers.')
      return
    }

    if (payload.amountPaid <= 0) {
      setError('Amount paid must be greater than zero.')
      return
    }

    setIsLoading(true)
    setError(null)
    try {
      await createPayment(payload)
      showToast('Payment recorded successfully', 'success')
      navigate('/app/payments', { replace: true })
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
      showToast(apiError.message, 'error')
    } finally {
      setIsLoading(false)
    }
  }

  const paymentDateValue = new Date().toISOString().slice(0, 16)

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, marginBottom: 8 }}>Record payment</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
          Record a payment (monthly contribution or loan repayment) for a user in a chit group.
        </p>
      </div>

      <Card>
        <form className="stack" onSubmit={handleSubmit} noValidate>
          <div>
            <label style={{ display: 'block', marginBottom: 8, fontSize: '0.9rem', fontWeight: 600 }}>
              Chit group *
            </label>
            <select
              name="chitGroupId"
              value={selectedGroupId}
              onChange={(e) => setSelectedGroupId(e.target.value ? Number(e.target.value) : '')}
              required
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

          {selectedGroupId && (
            <div>
              <label style={{ display: 'block', marginBottom: 8, fontSize: '0.9rem', fontWeight: 600 }}>
                User *
              </label>
              <select
                name="userId"
                required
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
                <option value="">Select a member...</option>
                {members.map((member) => (
                  <option key={member.userId} value={member.userId}>
                    {member.userName}
                  </option>
                ))}
              </select>
              {members.length === 0 && (
                <p style={{ margin: '8px 0 0', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                  No members found in this group.
                </p>
              )}
            </div>
          )}

          <div className="home-grid">
            <Input name="month" label="Month" placeholder="e.g., January 2025" required />
            <Input
              name="paymentDate"
              label="Payment date"
              type="datetime-local"
              defaultValue={paymentDateValue}
              required
            />
          </div>

          <div className="home-grid">
            <Input
              name="amountPaid"
              label="Amount paid"
              type="number"
              step="0.01"
              min="0"
              required
            />
            <div>
              <label style={{ display: 'block', marginBottom: 8, fontSize: '0.9rem', fontWeight: 600 }}>
                Payment mode *
              </label>
              <select
                name="mode"
                required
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
                <option value="">Select payment mode...</option>
                {paymentModes.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <p role="alert" style={{ color: 'var(--color-danger)', margin: '4px 0 0', fontSize: '0.9rem' }}>
              {error}
            </p>
          )}

          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Recording…' : 'Record payment'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/app/payments', { replace: true })}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default PaymentForm

