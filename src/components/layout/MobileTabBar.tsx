'use client'

import { FileText, Home, LayoutGrid, ShoppingBag, User } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { cn } from '@/lib/utils/cn'
import { CartCount } from './CartCount'

type Tab = { href: string; label: string; icon: typeof Home; match: (p: string) => boolean; cart?: boolean }

const TABS: Tab[] = [
  { href: '/', label: 'Home', icon: Home, match: (p) => p === '/' },
  { href: '/products', label: 'Shop', icon: LayoutGrid, match: (p) => p.startsWith('/products') || p.startsWith('/calculators') },
  { href: '/request-quote', label: 'Quote', icon: FileText, match: (p) => p.startsWith('/request-quote') || p.startsWith('/book-site-inspection') },
  { href: '/cart', label: 'Cart', icon: ShoppingBag, match: (p) => p.startsWith('/cart'), cart: true },
  { href: '/account', label: 'Account', icon: User, match: (p) => /^\/(account|login|register)(\/|$)/.test(p) },
]

/** Focused flows where the tab bar would only distract or cover form actions. */
const HIDDEN_ON = ['/checkout', '/order-confirmation', '/offline']

/**
 * App-style bottom navigation for phones (hidden from md up). The `app-tabbar`
 * class switches on the --tabbar-h variable in globals.css, which reserves
 * space for it and lifts other bottom-fixed UI (cookie banner, compare bar,
 * WhatsApp button, toasts) above it.
 */
export function MobileTabBar() {
  const pathname = usePathname()
  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null
  return (
    <nav aria-label="Quick links" className="app-tabbar fixed inset-x-0 bottom-0 z-40 border-t border-sand bg-ivory pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-16px_rgba(28,37,34,0.25)] md:hidden">
      <ul className="grid h-16 grid-cols-5">
        {TABS.map(({ href, label, icon: Icon, match, cart }) => {
          const active = match(pathname)
          return (
            <li key={href}>
              <Link
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium tracking-wide transition-colors active:bg-sand-200',
                  active ? 'text-charcoal' : 'text-[#555955]',
                )}
                href={href}
              >
                <span aria-hidden className={cn('absolute inset-x-5 top-0 h-0.5 bg-bronze transition-opacity', active ? 'opacity-100' : 'opacity-0')} />
                <span className="relative">
                  <Icon aria-hidden className="size-[22px]" strokeWidth={active ? 2 : 1.6} />
                  {cart ? <CartCount className="-right-2.5 -top-1.5" /> : null}
                </span>
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
