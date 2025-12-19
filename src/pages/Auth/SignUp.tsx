import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

function SignUp() {
  return (
    <section className="container" style={{ padding: '48px 0 72px', maxWidth: 620 }}>
      <form
        aria-label="Register"
        className="card stack"
        // Submission will be wired to POST /api/chit/user/register in the auth commit.
      >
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
          <Input name="role" label="Role" placeholder="ADMIN, MEMBER, or ACCOUNTANT" required />
        </div>
        <Button type="submit">Register</Button>
      </form>
    </section>
  )
}

export default SignUp
