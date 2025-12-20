import type { PropsWithChildren } from 'react'
import clsx from 'clsx'

type CardProps = PropsWithChildren<{
  title?: string
  actions?: React.ReactNode
  className?: string
}> &
  React.HTMLAttributes<HTMLDivElement>

export function Card({ title, actions, className, children, ...rest }: CardProps) {
  return (
    <section
      className={clsx('card', className)}
      {...rest}
    >
      {(title || actions) && (
        <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          {title && <h3 style={{ margin: 0, fontSize: '1.05rem' }}>{title}</h3>}
          {actions}
        </header>
      )}
      {children}
    </section>
  )
}

export default Card

