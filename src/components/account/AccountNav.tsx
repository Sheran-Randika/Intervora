'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { cn } from '@/lib/utils/cn'
import { LogoutButton } from './AccountForms'

const LINKS = [
  { href: '/account', label: 'Overview' },
  { href: '/account/orders', label: 'Orders' },
  { href: '/account/quotations', label: 'Quotations' },
  { href: '/account/inspections', label: 'Site inspections' },
  { href: '/account/saved-products', label: 'Saved products' },
  { href: '/account/addresses', label: 'Addresses' },
  { href: '/account/profile', label: 'Profile & security' },
  { href: '/account/trade', label: 'Trade account' },
]

export function AccountNav() {
  const pathname = usePathname()
  return (
    <nav aria-label="Account">
      <ul className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:px-0">
        {LINKS.map((l) => {
          const active = l.href === '/account' ? pathname === l.href : pathname.startsWith(l.href)
          return (
            <li className="shrink-0" key={l.href}>
              <Link aria-current={active ? 'page' : undefined} className={cn('block px-3 py-2.5 text-sm', active ? 'bg-charcoal text-ivory' : 'hover:bg-sand-200')} href={l.href}>
                {l.label}
              </Link>
            </li>
          )
        })}
        <li className="shrink-0 lg:mt-4 lg:border-t lg:border-sand lg:pt-4"><LogoutButton /></li>
      </ul>
    </nav>
  )
}
