type LoadingSpinnerProps = {
  size?: 'sm' | 'md' | 'lg'
  label?: string
}

export function LoadingSpinner({ size = 'md', label }: LoadingSpinnerProps) {
  const sizeMap = {
    sm: 16,
    md: 24,
    lg: 32,
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div
        style={{
          width: sizeMap[size],
          height: sizeMap[size],
          border: `3px solid var(--color-border)`,
          borderTopColor: 'var(--color-accent)',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }}
        aria-label={label || 'Loading'}
      />
      {label && <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>{label}</span>}
    </div>
  )
}

export default LoadingSpinner

