import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { useAuth } from '@/hooks/useAuth'
import type { ApiError } from '@/lib/apiError'
import type { UserRole } from '@/types/user'

const allowedRoles: UserRole[] = ['ADMIN', 'MEMBER', 'ACCOUNTANT']

function SignUp() {
  const { register, isLoading } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const name = String(formData.get('name') ?? '').trim()
    const username = String(formData.get('username') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const phoneRaw = String(formData.get('phone') ?? '').trim()
    const password = String(formData.get('password') ?? '')
    const roleRaw = String(formData.get('role') ?? '').trim().toUpperCase()

    if (!allowedRoles.includes(roleRaw as UserRole)) {
      setError('Role must be ADMIN, MEMBER, or ACCOUNTANT.')
      return
    }

    const phone = Number(phoneRaw)
    if (!Number.isFinite(phone)) {
      setError('Phone must be a valid number.')
      return
    }

    try {
      setError(null)
      await register({
        name,
        username,
        email,
        phone,
        password,
        role: roleRaw as UserRole,
      })
      navigate('/app', { replace: true })
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    }
  }

  return (
    <section className="container" style={{ padding: '48px 0 72px', maxWidth: 620 }}>
      <form aria-label="Register" className="card stack" onSubmit={handleSubmit} noValidate>
        <header>
          <h1 style={{ margin: 0, fontSize: '1.4rem' }}>Create account</h1>
          <p style={{ margin: '6px 0 0', color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
            Accounts are backed by the Spring Boot user APIs. All fields must comply with backend constraints.
          </p>
        </header>
        <div className="home-grid">
          <Input name="name" label="Full name" autoComplete="name" required />
          <Input name="username" label="Username" autoComplete="username" required />
        </div>
        <div className="home-grid">
          <Input name="email" label="Email" type="email" autoComplete="email" required />
          <Input name="phone" label="Phone number" type="tel" autoComplete="tel" required />
        </div>
        <div className="home-grid">
          <Input name="password" label="Password" type="password" autoComplete="new-password" required />
          <Input
            name="role"
            label="Role"
            placeholder="ADMIN, MEMBER, or ACCOUNTANT"
            required
            hint="Use one of: ADMIN, MEMBER, ACCOUNTANT"
          />
        </div>
        {error && (
          <p role="alert" style={{ color: 'var(--color-danger)', margin: '4px 0 0', fontSize: '0.9rem' }}>
            {error}
          </p>
        )}
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Creating account…' : 'Register'}
        </Button>
      </form>
    </section>
  )
}

export default SignUp
