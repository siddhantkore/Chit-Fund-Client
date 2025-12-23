import { useEffect, useState, FormEvent } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { getUserById, changePassword } from '@/services/userService'
import type { UserDTO } from '@/types/user'
import type { ApiError } from '@/lib/apiError'
import { formatDate } from '@/utils/format'

function UserDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [user, setUser] = useState<UserDTO | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const [isChangingPassword, setIsChangingPassword] = useState(false)

  useEffect(() => {
    if (id) {
      loadUser()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  async function loadUser() {
    if (!id) return
    setIsLoading(true)
    setError(null)
    try {
      const data = await getUserById(Number(id))
      setUser(data)
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function handlePasswordChange(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!id || !user) return

    const formData = new FormData(event.currentTarget)
    const currentPassword = String(formData.get('currentPassword') ?? '')
    const newPassword = String(formData.get('newPassword') ?? '')
    const confirmPassword = String(formData.get('confirmPassword') ?? '')

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('All password fields are required.')
      return
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match.')
      return
    }

    setIsChangingPassword(true)
    setPasswordError(null)
    try {
      await changePassword(user.id, { currentPassword, newPassword })
      alert('Password changed successfully.')
      event.currentTarget.reset()
    } catch (e) {
      const apiError = e as ApiError
      setPasswordError(apiError.message)
    } finally {
      setIsChangingPassword(false)
    }
  }

  if (isLoading) {
    return (
      <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--color-text-muted)' }}>Loading user…</div>
    )
  }

  if (error || !user) {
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
          {error || 'User not found'}
        </div>
        <Button onClick={() => navigate('/app/users', { replace: true })}>Back to users</Button>
      </div>
    )
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Button variant="secondary" onClick={() => navigate('/app/users', { replace: true })} style={{ marginBottom: 16 }}>
          ← Back to users
        </Button>
        <h1 style={{ margin: 0, marginBottom: 8 }}>{user.name}</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>User profile and account settings.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card>
          <h2 style={{ margin: 0, marginBottom: 16 }}>Profile information</h2>
          <div className="stack">
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Username</div>
              <div style={{ fontWeight: 600 }}>@{user.username}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Email</div>
              <div style={{ fontWeight: 600 }}>{user.email}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Phone</div>
              <div style={{ fontWeight: 600 }}>{user.phone}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Role</div>
              <div style={{ fontWeight: 600 }}>{user.role}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Created</div>
              <div style={{ fontWeight: 600 }}>{formatDate(user.createdAt)}</div>
            </div>
          </div>
          <div style={{ marginTop: 16 }}>
            <Button as="a" href={`/app/users/${user.id}/edit`} variant="secondary">
              Edit profile
            </Button>
          </div>
        </Card>

        <Card>
          <h2 style={{ margin: 0, marginBottom: 16 }}>Change password</h2>
          <form className="stack" onSubmit={handlePasswordChange} noValidate>
            <Input
              name="currentPassword"
              label="Current password"
              type="password"
              autoComplete="current-password"
              required
            />
            <Input
              name="newPassword"
              label="New password"
              type="password"
              autoComplete="new-password"
              required
            />
            <Input
              name="confirmPassword"
              label="Confirm new password"
              type="password"
              autoComplete="new-password"
              required
            />
            {passwordError && (
              <p role="alert" style={{ color: 'var(--color-danger)', margin: '4px 0 0', fontSize: '0.9rem' }}>
                {passwordError}
              </p>
            )}
            <Button type="submit" disabled={isChangingPassword}>
              {isChangingPassword ? 'Changing password…' : 'Change password'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  )
}

export default UserDetail

