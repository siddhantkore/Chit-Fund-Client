import { NavLink } from 'react-router-dom'
import type { UserRole } from '@/types/user'
import clsx from 'clsx'

type NavItem = {
  to: string
  label: string
  roles?: UserRole[]
}

const navItems: NavItem[] = [
  { to: '/app', label: 'Dashboard' },
  { to: '/app/chit-groups', label: 'Chit Groups', roles: ['ADMIN', 'ACCOUNTANT'] },
  { to: '/app/memberships', label: 'My Memberships' },
  { to: '/app/auctions', label: 'Auctions', roles: ['ADMIN', 'ACCOUNTANT'] },
  { to: '/app/payments', label: 'Payments' },
  { to: '/app/loans', label: 'My Loans' },
  { to: '/app/loans/group', label: 'Group Loans', roles: ['ADMIN', 'ACCOUNTANT'] },
  { to: '/app/ledger', label: 'Ledger' },
  { to: '/app/reports', label: 'Reports' },
  { to: '/app/users', label: 'Users', roles: ['ADMIN'] },
  { to: '/app/funds', label: 'Funds', roles: ['ADMIN', 'ACCOUNTANT'] },
  { to: '/app/notifications', label: 'Notifications' },
  { to: '/app/chat', label: 'Group Chat' },
]

type AppNavigationProps = {
  userRole: UserRole
}

export function AppNavigation({ userRole }: AppNavigationProps) {
  const visibleItems = navItems.filter((item) => !item.roles || item.roles.includes(userRole))

  return (
    <nav aria-label="Main navigation" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {visibleItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            clsx('nav-link', {
              'nav-link--active': isActive,
            })
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}

