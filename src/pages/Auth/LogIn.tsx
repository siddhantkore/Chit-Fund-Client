import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

function LogIn() {
  return (
    <section className="container" style={{ padding: '48px 0 72px', maxWidth: 520 }}>
      <form
        aria-label="Log in"
        className="card stack"
        // Behavior wiring to backend basic auth will be added in a dedicated auth commit.
      >
        <header>
          <h1 style={{ margin: 0, fontSize: '1.4rem' }}>Sign in</h1>
          <p style={{ margin: '6px 0 0', color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
            Use your chit fund console credentials. Your username and password are sent using HTTP Basic auth to the
            Spring backend.
          </p>
        </header>
        <Input name="username" label="Username" autoComplete="username" required />
        <Input name="password" label="Password" type="password" autoComplete="current-password" required />
        <Button type="submit">Continue</Button>
      </form>
    </section>
  )
}

export default LogIn
