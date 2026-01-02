import { type FormEvent, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { useAuth } from '@/hooks/useAuth'
import type { ApiError } from '@/lib/apiError'

function LogIn() {
  const { login, isLoading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [error, setError] = useState<string | null>(null)

  const from = (location.state as { from?: Location })?.from?.pathname ?? '/app'

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const username = String(formData.get('username') ?? '').trim()
    const password = String(formData.get('password') ?? '')

    if (!username || !password) {
      setError('Username and password are required.')
      return
    }

    try {
      setError(null)
      await login(username, password)
      navigate(from, { replace: true })
    } catch (e) {
      const apiError = e as ApiError
      setError(apiError.message)
    }
  }

  return (
    <section className="container" style={{ padding: '48px 0 72px', maxWidth: 520 }}>
      <form aria-label="Log in" className="card stack" onSubmit={handleSubmit} noValidate>
        <header>
          <h1 style={{ margin: 0, fontSize: '1.4rem' }}>Sign in</h1>
          <p style={{ margin: '6px 0 0', color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
            Use your chit fund console credentials. Your username and password are sent using HTTP Basic auth to the
            Spring backend.
          </p>
        </header>
        <Input name="username" label="Username" autoComplete="username" required />
        <Input name="password" label="Password" type="password" autoComplete="current-password" required />
        {error && (
          <p role="alert" style={{ color: 'var(--color-danger)', margin: '4px 0 0', fontSize: '0.9rem' }}>
            {error}
          </p>
        )}
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Signing in…' : 'Continue'}
        </Button>
      </form>
    </section>
  )
}

export default LogIn
