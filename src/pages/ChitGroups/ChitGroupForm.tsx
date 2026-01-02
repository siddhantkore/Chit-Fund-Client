import { FormEvent, useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import { getChitGroupById, createChitGroup, updateChitGroup } from '@/services/chitGroupService'
import { useToast } from '@/components/ui/ToastContainer'
import type { ChitGroupDTO, CreateChitGroupDTO } from '@/types/chitGroup'
import type { ApiError } from '@/lib/apiError'

function ChitGroupForm() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const isEdit = Boolean(id)

  const [isLoading, setIsLoading] = useState(isEdit)
  const [error, setError] = useState<string | null>(null)
  const [group, setGroup] = useState<ChitGroupDTO | null>(null)

  useEffect(() => {
    if (isEdit && id) {
      loadGroup()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEdit])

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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const payload: CreateChitGroupDTO = {
      name: String(formData.get('name') ?? '').trim(),
      duration: Number(formData.get('duration')),
      monthlyAmount: Number(formData.get('monthlyAmount')),
      totalMembers: Number(formData.get('totalMembers')),
      startDate: String(formData.get('startDate') ?? ''),
    }

    if (
      !payload.name ||
      !Number.isFinite(payload.duration) ||
      !Number.isFinite(payload.monthlyAmount) ||
      !Number.isFinite(payload.totalMembers) ||
      !payload.startDate
    ) {
      setError('All fields are required and numeric fields must be valid numbers.')
      return
    }

    if (payload.duration <= 0 || payload.monthlyAmount <= 0 || payload.totalMembers <= 0) {
      setError('Duration, monthly amount, and total members must be greater than zero.')
      return
    }

    setIsLoading(true)
    setError(null)
    try {
      if (isEdit && group) {
        await updateChitGroup(group.id, payload)
        showToast('Chit group updated successfully', 'success')
      } else {
        await createChitGroup(payload)
        showToast('Chit group created successfully', 'success')
      }
      navigate('/app/chit-groups', { replace: true })
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
      showToast(apiError.message, 'error')
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading && !group) {
    return (
      <div style={{ padding: '48px 0', textAlign: 'center' }}>
        <LoadingSpinner size="lg" label="Loading group…" />
      </div>
    )
  }

  const startDateValue = group?.startDate ? new Date(group.startDate).toISOString().split('T')[0] : ''

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, marginBottom: 8 }}>{isEdit ? 'Edit chit group' : 'Create chit group'}</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
          {isEdit ? 'Update chit group information.' : 'Create a new chit group. A fund will be automatically created.'}
        </p>
      </div>

      <Card>
        <form className="stack" onSubmit={handleSubmit} noValidate>
          <Input name="name" label="Group name" defaultValue={group?.name} required />

          <div className="home-grid">
            <Input
              name="duration"
              label="Duration (months)"
              type="number"
              min="1"
              defaultValue={group?.duration?.toString()}
              required
              hint="Total duration in months"
            />
            <Input
              name="monthlyAmount"
              label="Monthly contribution amount"
              type="number"
              step="0.01"
              min="0"
              defaultValue={group?.monthlyAmount?.toString()}
              required
            />
          </div>

          <div className="home-grid">
            <Input
              name="totalMembers"
              label="Total members"
              type="number"
              min="1"
              defaultValue={group?.totalMembers?.toString()}
              required
            />
            <Input
              name="startDate"
              label="Start date"
              type="datetime-local"
              defaultValue={startDateValue}
              required
            />
          </div>

          {error && (
            <p role="alert" style={{ color: 'var(--color-danger)', margin: '4px 0 0', fontSize: '0.9rem' }}>
              {error}
            </p>
          )}

          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Saving…' : isEdit ? 'Update group' : 'Create group'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/app/chit-groups', { replace: true })}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default ChitGroupForm

