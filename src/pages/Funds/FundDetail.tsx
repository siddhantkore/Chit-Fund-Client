import { useEffect, useState, FormEvent } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { getFundById, updateFundAmount, updateFundInterestRate } from '@/services/fundService'
import type { FundsDTO } from '@/types/fund'
import type { ApiError } from '@/lib/apiError'
import { formatCurrency, formatDate } from '@/utils/format'

function FundDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [fund, setFund] = useState<FundsDTO | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isUpdating, setIsUpdating] = useState(false)
  const [updateError, setUpdateError] = useState<string | null>(null)
  const [amountValue, setAmountValue] = useState<string>('')
  const [interestRateValue, setInterestRateValue] = useState<string>('')

  useEffect(() => {
    if (id) {
      loadFund()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  useEffect(() => {
    if (fund) {
      setAmountValue(fund.totalAmount.toString())
      setInterestRateValue(fund.interestRate.toString())
    }
  }, [fund])

  async function loadFund() {
    if (!id) return
    setIsLoading(true)
    setError(null)
    try {
      const data = await getFundById(Number(id))
      setFund(data)
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleAmountUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!fund) return

    const amount = Number(amountValue)
    if (!Number.isFinite(amount) || amount < 0) {
      setUpdateError('Amount must be a valid non-negative number.')
      return
    }

    setIsUpdating(true)
    setUpdateError(null)
    try {
      const updated = await updateFundAmount(fund.id, amount)
      setFund(updated)
      setAmountValue(updated.totalAmount.toString())
    } catch (e) {
      const apiError = e as ApiError
      setUpdateError(apiError.message)
    } finally {
      setIsUpdating(false)
    }
  }

  async function handleInterestRateUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!fund) return

    const interestRate = Number(interestRateValue)
    if (!Number.isFinite(interestRate) || interestRate < 0) {
      setUpdateError('Interest rate must be a valid non-negative number.')
      return
    }

    setIsUpdating(true)
    setUpdateError(null)
    try {
      const updated = await updateFundInterestRate(fund.id, interestRate)
      setFund(updated)
      setInterestRateValue(updated.interestRate.toString())
    } catch (e) {
      const apiError = e as ApiError
      setUpdateError(apiError.message)
    } finally {
      setIsUpdating(false)
    }
  }

  if (isLoading) {
    return (
      <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--color-text-muted)' }}>Loading fund…</div>
    )
  }

  if (error || !fund) {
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
          {error || 'Fund not found'}
        </div>
        <Button onClick={() => navigate('/app/funds', { replace: true })}>Back to funds</Button>
      </div>
    )
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Button variant="secondary" onClick={() => navigate('/app/funds', { replace: true })} style={{ marginBottom: 16 }}>
          ← Back to funds
        </Button>
        <h1 style={{ margin: 0, marginBottom: 8 }}>{fund.name}</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>Fund details and management.</p>
      </div>

      {updateError && (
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
          {updateError}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card>
          <h2 style={{ margin: 0, marginBottom: 16 }}>Fund information</h2>
          <div className="stack">
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Fund name</div>
              <div style={{ fontWeight: 600 }}>{fund.name}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Chit group</div>
              <div style={{ fontWeight: 600 }}>{fund.chitGroupName}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                Total amount
              </div>
              <div style={{ fontWeight: 600, fontSize: '1.2rem' }}>{formatCurrency(fund.totalAmount)}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                Interest rate
              </div>
              <div style={{ fontWeight: 600 }}>{fund.interestRate}%</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                Cycle period
              </div>
              <div style={{ fontWeight: 600 }}>{fund.cyclePeriod}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Created</div>
              <div style={{ fontWeight: 600 }}>{formatDate(fund.createdAt)}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Last updated</div>
              <div style={{ fontWeight: 600 }}>{formatDate(fund.updatedAt)}</div>
            </div>
          </div>
        </Card>

        <Card>
          <h2 style={{ margin: 0, marginBottom: 16 }}>Update total amount</h2>
          <form className="stack" onSubmit={handleAmountUpdate} noValidate>
            <Input
              label="Total amount"
              type="number"
              step="0.01"
              min="0"
              value={amountValue}
              onChange={(e) => setAmountValue(e.target.value)}
              required
            />
            <Button type="submit" disabled={isUpdating}>
              {isUpdating ? 'Updating…' : 'Update amount'}
            </Button>
          </form>
        </Card>

        <Card>
          <h2 style={{ margin: 0, marginBottom: 16 }}>Update interest rate</h2>
          <form className="stack" onSubmit={handleInterestRateUpdate} noValidate>
            <Input
              label="Interest rate (%)"
              type="number"
              step="0.01"
              min="0"
              value={interestRateValue}
              onChange={(e) => setInterestRateValue(e.target.value)}
              required
            />
            <Button type="submit" disabled={isUpdating}>
              {isUpdating ? 'Updating…' : 'Update interest rate'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  )
}

export default FundDetail

