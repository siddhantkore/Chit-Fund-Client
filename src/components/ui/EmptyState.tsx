type EmptyStateProps = {
  title?: string
  message: string
  action?: {
    label: string
    onClick: () => void
  }
}

export function EmptyState({ title, message, action }: EmptyStateProps) {
  return (
    <div style={{ textAlign: 'center', padding: '48px 24px' }}>
      {title && <h3 style={{ margin: '0 0 8px', color: 'var(--color-text)' }}>{title}</h3>}
      <p style={{ margin: 0, color: 'var(--color-text-muted)', maxWidth: 400, marginLeft: 'auto', marginRight: 'auto' }}>
        {message}
      </p>
      {action && (
        <div style={{ marginTop: 16 }}>
          <button
            type="button"
            onClick={action.onClick}
            style={{
              padding: '10px 18px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)',
              background: 'var(--color-accent)',
              color: '#0b1220',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            {action.label}
          </button>
        </div>
      )}
    </div>
  )
}

export default EmptyState

