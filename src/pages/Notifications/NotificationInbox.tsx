import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { getNotificationsByUser, markNotificationAsRead } from '@/services/notificationService'
import { useAuth } from '@/hooks/useAuth'
import type { NotificationResponseDTO } from '@/types/notification'
import type { ApiError } from '@/lib/apiError'
import { formatDate } from '@/utils/format'

function NotificationInbox() {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState<NotificationResponseDTO[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [markingAsRead, setMarkingAsRead] = useState<number | null>(null)

  useEffect(() => {
    if (user) {
      loadNotifications()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  async function loadNotifications() {
    if (!user) return
    setIsLoading(true)
    setError(null)
    try {
      const data = await getNotificationsByUser(user.id)
      if(Array.isArray(data)) {
        setNotifications(data)
      } else if (data && Array.isArray((data as any).notifications)) {
        setNotifications((data as any).notifications)
      } else {
        setNotifications([])
      }
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleMarkAsRead(notificationId: number) {
    setMarkingAsRead(notificationId)
    try {
      await markNotificationAsRead(notificationId)
      await loadNotifications()
    } catch (e) {
      const apiError = e as ApiError
      alert(`Failed to mark as read: ${apiError.message}`)
    } finally {
      setMarkingAsRead(null)
    }
  }

  const unreadCount = notifications.filter((n) => n.status === 'UNREAD').length

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, marginBottom: 8 }}>Notifications</h1>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
      </div>

      {isLoading && (
        <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--color-text-muted)' }}>
          Loading notifications…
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

      {!isLoading && !error && notifications.length === 0 && (
        <Card>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>No notifications yet.</p>
        </Card>
      )}

      {!isLoading && !error && notifications.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {notifications.map((notification) => (
            <Card
              key={notification.id}
              style={{
                opacity: notification.status === 'READ' ? 0.7 : 1,
                borderLeft: notification.status === 'UNREAD' ? '4px solid var(--color-accent)' : 'none',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    {notification.status === 'UNREAD' && (
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: 'var(--color-accent)',
                          display: 'inline-block',
                        }}
                      />
                    )}
                    <span
                      style={{
                        padding: '4px 8px',
                        borderRadius: 4,
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        background: 'var(--color-surface-muted)',
                        color: 'var(--color-text)',
                      }}
                    >
                      {notification.type}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.95rem', marginBottom: 4, fontWeight: notification.status === 'UNREAD' ? 600 : 400 }}>
                    {notification.message}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    {formatDate(notification.createdAt)}
                  </div>
                </div>
                {notification.status === 'UNREAD' && (
                  <div>
                    <Button
                      variant="secondary"
                      onClick={() => handleMarkAsRead(notification.id)}
                      disabled={markingAsRead === notification.id}
                      style={{ fontSize: '0.85rem', padding: '6px 12px' }}
                    >
                      {markingAsRead === notification.id ? 'Marking…' : 'Mark as read'}
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default NotificationInbox

