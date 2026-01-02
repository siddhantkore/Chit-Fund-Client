import { forwardRef, InputHTMLAttributes } from 'react'
import clsx from 'clsx'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string
  hint?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, className, id, ...props },
  ref
) {
  const controlId = id ?? props.name

  return (
    <label className="field" htmlFor={controlId}>
      {label && (
        <span className="field__label">
          {label}
        </span>
      )}
      <input
        ref={ref}
        id={controlId}
        className={clsx('field__input', className)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${controlId}-error` : hint ? `${controlId}-hint` : undefined}
        {...props}
      />
      {error ? (
        <span id={`${controlId}-error`} role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.9rem' }}>
          {error}
        </span>
      ) : hint ? (
        <span id={`${controlId}-hint`} style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
          {hint}
        </span>
      ) : null}
    </label>
  )
})

export default Input

