import { FormEvent, useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { getUserById, createUser, updateUser } from '@/services/userService'
import type { UserDTO, CreateUserDTO, UpdateUserDTO, UserRole } from '@/types/user'
import type { ApiError } from '@/lib/apiError'

const allowedRoles: UserRole[] = ['ADMIN', 'MEMBER', 'ACCOUNTANT']

function UserForm() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  const [isLoading, setIsLoading] = useState(isEdit)
  const [error, setError] = useState<string | null>(null)
  const [user, setUser] = useState<UserDTO | null>(null)

  useEffect(() => {
    if (isEdit && id) {
      loadUser()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEdit])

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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    if (isEdit && user) {
      const payload: UpdateUserDTO = {
        name: String(formData.get('name') ?? '').trim(),
        phone: Number(formData.get('phone')),
        email: String(formData.get('email') ?? '').trim(),
      }

      if (!payload.name || !payload.email || !Number.isFinite(payload.phone)) {
        setError('All fields are required and phone must be a valid number.')
        return
      }

      setIsLoading(true)
      setError(null)
      try {
        await updateUser(user.id, payload)
        navigate('/app/users', { replace: true })
      } catch (e) {
        const apiError = e as ApiError
        setError(apiError.message)
      } finally {
        setIsLoading(false)
      }
    } else {
      const payload: CreateUserDTO = {
        name: String(formData.get('name') ?? '').trim(),
        username: String(formData.get('username') ?? '').trim(),
        email: String(formData.get('email') ?? '').trim(),
        phone: Number(formData.get('phone')),
        password: String(formData.get('password') ?? ''),
        role: String(formData.get('role') ?? '').trim().toUpperCase() as UserRole,
      }

      if (!allowedRoles.includes(payload.role)) {
        setError('Role must be ADMIN, MEMBER, or ACCOUNTANT.')
        return
      }

      if (!payload.name || !payload.username || !payload.email || !payload.password || !Number.isFinite(payload.phone)) {
        setError('All fields are required and phone must be a valid number.')
        return
      }

      setIsLoading(true)
      setError(null)
      try {
        await createUser(payload)
        navigate('/app/users', { replace: true })
      } catch (e) {
        const apiError = e as ApiError
        setError(apiError.message)
      } finally {
        setIsLoading(false)
      }
    }
  }

  if (isLoading && !user) {
    return (
      <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--color-text-muted)' }}>Loading user…</div>
    )
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, marginBottom: 8 }}>{isEdit ? 'Edit user' : 'Create user'}</h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
          {isEdit ? 'Update user profile information.' : 'Create a new user account.'}
        </p>
      </div>

      <Card>
        <form className="stack" onSubmit={handleSubmit} noValidate>
          <div className="home-grid">
            <Input
              name="name"
              label="Full name"
              defaultValue={user?.name}
              autoComplete="name"
              required
            />
            {!isEdit && (
              <Input
                name="username"
                label="Username"
                autoComplete="username"
                required
              />
            )}
          </div>

          {!isEdit && (
            <div className="home-grid">
              <Input
                name="password"
                label="Password"
                type="password"
                autoComplete="new-password"
                required
              />
              <Input
                name="role"
                label="Role"
                placeholder="ADMIN, MEMBER, or ACCOUNTANT"
                defaultValue={user?.role}
                required
                hint="Use one of: ADMIN, MEMBER, ACCOUNTANT"
              />
            </div>
          )}

          <div className="home-grid">
            <Input
              name="email"
              label="Email"
              type="email"
              defaultValue={user?.email}
              autoComplete="email"
              required
            />
            <Input
              name="phone"
              label="Phone number"
              type="tel"
              defaultValue={user?.phone?.toString()}
              autoComplete="tel"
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
              {isLoading ? 'Saving…' : isEdit ? 'Update user' : 'Create user'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate('/app/users', { replace: true })}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default UserForm

