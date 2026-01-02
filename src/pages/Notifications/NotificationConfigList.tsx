import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { getNotificationConfigsByGroup } from '@/services/notificationService'
import { getAllChitGroups } from '@/services/chitGroupService'
import type { NotificationConfigDTO } from '@/types/notification'
import type { ChitGroupDTO } from '@/types/chitGroup'
import type { ApiError } from '@/lib/apiError'

function NotificationConfigList() {
  const [configs, setConfigs] = useState<NotificationConfigDTO[]>([])
  const [groups, setGroups] = useState<ChitGroupDTO[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedGroupId, setSelectedGroupId] = useState<number | ''>('')

  useEffect(() => {
    loadGroups()
  }, [])

  useEffect(() => {
    if (selectedGroupId) {
      loadConfigs()
    } else {
      setConfigs([])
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

  async function loadConfigs() {
    if (!selectedGroupId) return
    setIsLoading(true)
    setError(null)
    try {
      const data = await getNotificationConfigsByGroup(Number(selectedGroupId))
      setConfigs(data)
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, marginBottom: 8 }}>Notification Configurations</h1>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
            Manage notification rules and templates for chit groups.
          </p>
        </div>
        {selectedGroupId && (
          <Button as="a" href={`/app/notifications/config/new?groupId=${selectedGroupId}`}>
            Add configuration
          </Button>
        )}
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
          Loading configurations…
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
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>Please select a group to view configurations.</p>
        </Card>
      )}

      {!isLoading && !error && selectedGroupId && configs.length === 0 && (
        <Card>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>No notification configurations found for this group.</p>
        </Card>
      )}

      {!isLoading && !error && configs.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {configs.map((config) => (
            <Card key={config.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                    <h3 style={{ margin: 0 }}>{config.notificationType}</h3>
                    <span
                      style={{
                        padding: '4px 8px',
                        borderRadius: 4,
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        background: config.enabled ? 'var(--color-success)' : 'var(--color-surface-muted)',
                        color: config.enabled ? 'white' : 'var(--color-text-muted)',
                      }}
                    >
                      {config.enabled ? 'ENABLED' : 'DISABLED'}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                    Advance days: {config.advanceDays}
                    {config.recurringDay !== null && ` • Recurring day: ${config.recurringDay}`}
                  </div>
                  {config.messageTemplate && (
                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                      Template: {config.messageTemplate}
                    </div>
                  )}
                </div>
                <div>
                  <Button as="a" href={`/app/notifications/config/${config.id}/edit`} variant="secondary">
                    Edit
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default NotificationConfigList

