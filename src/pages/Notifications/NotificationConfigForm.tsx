import { FormEvent, useState, useEffect } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { createNotificationConfig, updateNotificationConfig } from '@/services/notificationService'
import { getAllChitGroups } from '@/services/chitGroupService'
import type { CreateNotificationConfigDTO, NotificationConfigDTO } from '@/types/notification'
import type { ApiError } from '@/lib/apiError'

function NotificationConfigForm() {
  const { id } = useParams<{ id: string }>()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  const [isLoading, setIsLoading] = useState(isEdit)
  const [error, setError] = useState<string | null>(null)
  const [groups, setGroups] = useState<Array<{ id: number; name: string; groupCode: string }>>([])
  const [config] = useState<NotificationConfigDTO | null>(null) // Edit mode not fully implemented without GET by ID endpoint
  const [chitGroupId, setChitGroupId] = useState<number | ''>(
    searchParams.get('groupId') ? Number(searchParams.get('groupId')) : ''
  )

  useEffect(() => {
    loadGroups()
    if (isEdit && id) {
      loadConfig()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEdit])

  async function loadGroups() {
    try {
      const data = await getAllChitGroups()
      setGroups(data.map((g) => ({ id: g.id, name: g.name, groupCode: g.groupCode })))
    } catch {
      // Silently fail
    }
  }

  async function loadConfig() {
    if (!id) return
    setIsLoading(true)
    setError(null)
    try {
      // Note: Backend doesn't expose GET by ID for notification configs
      // Edit mode would need to fetch all configs for a group and find by ID
      // For now, edit is limited without this endpoint
      setError('Edit functionality is limited without a GET-by-ID endpoint for notification configs.')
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

    const payload: CreateNotificationConfigDTO = {
      chitGroupId: Number(formData.get('chitGroupId')),
      notificationType: String(formData.get('notificationType') ?? '').trim(),
      advanceDays: Number(formData.get('advanceDays')),
      enabled: formData.get('enabled') === 'on',
      messageTemplate: String(formData.get('messageTemplate') ?? '').trim() || null,
      recurringDay: formData.get('recurringDay') ? Number(formData.get('recurringDay')) : null,
    }

    if (!payload.chitGroupId || !payload.notificationType || !Number.isFinite(payload.advanceDays)) {
      setError('Group, notification type, and advance days are required.')
      return
    }

    setIsLoading(true)
    setError(null)
    try {
      if (isEdit && id && config) {
        await updateNotificationConfig(config.id, payload)
      } else {
        await createNotificationConfig(payload)
      }
      navigate('/app/notifications/config', { replace: true })
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading && !config) {
    return (
      <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--color-text-muted)' }}>
        Loading configuration…
      </div>
    )
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, marginBottom: 8 }}>
          {isEdit ? 'Edit notification configuration' : 'Create notification configuration'}
        </h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
          Configure notification rules for a chit group.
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
              value={chitGroupId}
              onChange={(e) => setChitGroupId(e.target.value ? Number(e.target.value) : '')}
              required
              disabled={isEdit}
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

          <Input
            name="notificationType"
            label="Notification type"
            placeholder="e.g., PAYMENT_REMINDER, LOAN_DUE"
            defaultValue={config?.notificationType}
            required
          />

          <Input
            name="advanceDays"
            label="Advance days"
            type="number"
            min="0"
            defaultValue={config?.advanceDays?.toString()}
            required
            hint="Number of days before event to send notification"
          />

          <div className="home-grid">
            <Input
              name="recurringDay"
              label="Recurring day (optional)"
              type="number"
              min="1"
              max="31"
              defaultValue={config?.recurringDay?.toString() || ''}
              hint="Day of month for recurring notifications"
            />
            <div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginTop: 24,
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  name="enabled"
                  defaultChecked={config?.enabled ?? true}
                  style={{ width: 18, height: 18, cursor: 'pointer' }}
                />
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Enabled</span>
              </label>
            </div>
          </div>

          <Input
            name="messageTemplate"
            label="Message template (optional)"
            placeholder="Custom message template"
            defaultValue={config?.messageTemplate || ''}
            hint="Template for notification message"
          />

          {error && (
            <p role="alert" style={{ color: 'var(--color-danger)', margin: '4px 0 0', fontSize: '0.9rem' }}>
              {error}
            </p>
          )}

          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Saving…' : isEdit ? 'Update configuration' : 'Create configuration'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate('/app/notifications/config', { replace: true })}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default NotificationConfigForm

