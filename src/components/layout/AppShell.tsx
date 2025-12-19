import type { PropsWithChildren, ReactNode } from 'react'
import Footer from '@/components/Footer'

type AppShellProps = PropsWithChildren<{
  header?: ReactNode
  hero?: ReactNode
}>

function AppShell({ header, hero, children }: AppShellProps) {
  return (
    <div className="app">
      {header}
      {hero}
      <main className="container" style={{ paddingBottom: 48 }}>
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default AppShell

