import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import clsx from 'clsx'

type Variant = 'primary' | 'secondary' | 'ghost'

type ButtonProps =
  | (ButtonHTMLAttributes<HTMLButtonElement> & {
      as?: 'button'
    })
  | (AnchorHTMLAttributes<HTMLAnchorElement> & {
      as: 'a'
    })

type SharedProps = {
  variant?: Variant
  iconLeft?: ReactNode
  iconRight?: ReactNode
}

export function Button({
  variant = 'primary',
  iconLeft,
  iconRight,
  className,
  children,
  ...props
}: ButtonProps & SharedProps) {
  const baseClass = clsx('btn', `btn--${variant}`, className)

  if ('as' in props && props.as === 'a') {
    const anchorProps = { ...(props as AnchorHTMLAttributes<HTMLAnchorElement>) }
    return (
      <a className={baseClass} {...anchorProps}>
        {iconLeft}
        <span>{children}</span>
        {iconRight}
      </a>
    )
  }

  const buttonProps = { ...(props as ButtonHTMLAttributes<HTMLButtonElement>) }
  return (
    <button
      className={baseClass}
      aria-label={typeof children === 'string' ? children : undefined}
      {...buttonProps}
    >
      {iconLeft}
      <span>{children}</span>
      {iconRight}
    </button>
  )
}

export default Button

