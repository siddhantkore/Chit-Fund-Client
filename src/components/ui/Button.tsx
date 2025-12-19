import type { ButtonHTMLAttributes, ReactNode } from 'react'
import clsx from 'clsx'

type Variant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  iconLeft?: ReactNode
  iconRight?: ReactNode
}

export function Button({ variant = 'primary', iconLeft, iconRight, className, children, ...props }: ButtonProps) {
  return (
    <button
      className={clsx('btn', `btn--${variant}`, className)}
      {...props}
    >
      {iconLeft}
      <span>{children}</span>
      {iconRight}
    </button>
  )
}

export default Button

