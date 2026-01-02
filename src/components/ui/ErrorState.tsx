import Button from '@/components/ui/Button'

type ErrorStateProps = {
  message: string
  onRetry?: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div
      role="alert"
      style={{
        padding: '24px',
        background: 'var(--color-surface-muted)',
        border: '1px solid var(--color-danger)',
        borderRadius: 'var(--radius-md)',
        textAlign: 'center',
      }}
    >
      <div style={{ fontSize: '2rem', marginBottom: 12 }}>⚠️</div>
      <h3 style={{ margin: '0 0 8px', color: 'var(--color-danger)' }}>Something went wrong</h3>
      <p style={{ margin: '0 0 16px', color: 'var(--color-text-muted)' }}>{message}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="secondary">
          Try again
        </Button>
      )}
    </div>
  )
}

export default ErrorState

