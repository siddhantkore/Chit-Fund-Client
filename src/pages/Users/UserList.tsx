import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import EmptyState from '@/components/ui/EmptyState'
import ErrorState from '@/components/ui/ErrorState'
import { getAllUsers, deleteUser } from '@/services/userService'
import { useToast } from '@/components/ui/ToastContainer'
import type { UserDTO } from '@/types/user'
import type { ApiError } from '@/lib/apiError'
import { formatDate } from '@/utils/format'

function UserList() {
  const { showToast } = useToast()
  const [users, setUsers] = useState<UserDTO[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<number | null>(null)

  useEffect(() => {
    loadUsers()
  }, [])

  async function loadUsers() {
    setIsLoading(true)
    setError(null)
    try {
      const data = await getAllUsers()
      setUsers(data)
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleDelete(userId: number) {
    if (!confirm(`Are you sure you want to delete this user? This action cannot be undone.`)) {
      return
    }

    setDeletingId(userId)
    try {
      await deleteUser(userId)
      showToast('User deleted successfully', 'success')
      await loadUsers()
    } catch (e) {
      const apiError = e as ApiError
      showToast(`Failed to delete user: ${apiError.message}`, 'error')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, marginBottom: 8 }}>Users</h1>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>Manage all registered users in the system.</p>
        </div>
        <Button as="a" href="/app/users/new">
          Add user
        </Button>
      </div>

      {isLoading && (
        <div style={{ padding: '48px 0', textAlign: 'center' }}>
          <LoadingSpinner size="lg" label="Loading users…" />
        </div>
      )}

      {error && !isLoading && (
        <ErrorState message={error} onRetry={loadUsers} />
      )}

      {!isLoading && !error && users.length === 0 && (
        <Card>
          <EmptyState
            title="No users found"
            message="There are no users in the system yet. Create the first user to get started."
            action={{
              label: 'Add user',
              onClick: () => {
                window.location.href = '/app/users/new'
              },
            }}
          />
        </Card>
      )}

      {!isLoading && !error && users.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {users.map((user) => (
            <Card key={user.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                    <h3 style={{ margin: 0 }}>{user.name}</h3>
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
                      {user.role}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>
                    @{user.username} • {user.email} • {user.phone}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    Created {formatDate(user.createdAt)}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button as="a" href={`/app/users/${user.id}`} variant="secondary">
                    View
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => handleDelete(user.id)}
                    disabled={deletingId === user.id}
                    style={{ color: 'var(--color-danger)' }}
                  >
                    {deletingId === user.id ? 'Deleting…' : 'Delete'}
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

export default UserList

