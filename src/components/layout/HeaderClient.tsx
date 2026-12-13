'use client'

import { ChevronDown, Menu, Search, ShoppingBag, User } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { ButtonLink } from '@/components/ui'
import { Sheet } from '@/components/ui/overlays'
import type { NavCategory, NavService } from '@/lib/data/site'
import { cn } from '@/lib/utils/cn'
import { CartCount } from './CartCount'
import { SearchDialog } from './SearchDialog'

export type HeaderNavItem = { label: string; href: string; megaMenu: 'none' | 'products' | 'services' }

type Props = {
  nav: HeaderNavItem[]
  categories: NavCategory[]
  services: NavService[]
  companyName: string
  logo: { url: string; alt: string } | null
  cta: { label: string; href: string }
  announcement: string | null
}

export function HeaderClient({ nav, categories, services, companyName, logo, cta, announcement }: Props) {
  const pathname = usePathname()
  const [open, setOpen] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus when the route changes (state adjusted during render, not in an effect).
  const [routePath, setRoutePath] = useState(pathname)
  if (routePath !== pathname) {
    setRoutePath(pathname)
    setOpen(null)
    setMobileOpen(false)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const enter = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpen(key)
  }
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 150)
  }

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <>
      {announcement ? <div className="bg-charcoal py-2 text-center text-xs tracking-wide text-sand">{announcement}</div> : null}
      <header
        className={cn('sticky top-0 z-40 border-b transition-colors duration-300', scrolled || open ? 'border-sand bg-ivory/95 backdrop-blur' : 'border-transparent bg-ivory')}
        onMouseLeave={leave}
      >
        <div className="container-x flex h-[72px] items-center gap-3 sm:gap-6 lg:h-20">
          <Link aria-label={`${companyName} – home`} className="flex min-w-0 items-center xl:shrink-0" href="/">
            {logo ? (
              <Image alt={logo.alt} className="h-9 w-auto max-w-[9.5rem] object-contain object-left sm:max-w-none" height={36} priority src={logo.url} width={160} />
            ) : (
              <span className="truncate font-heading text-base font-bold uppercase tracking-[0.12em] sm:text-lg sm:tracking-[0.18em]">{companyName}</span>
            )}
          </Link>

          <nav aria-label="Main" className="hidden flex-1 justify-center xl:flex">
            <ul className="flex items-center gap-1">
              {nav.map((item) => {
                const hasMenu = item.megaMenu !== 'none'
                return (
                  <li key={item.href} onMouseEnter={() => (hasMenu ? enter(item.megaMenu) : setOpen(null))}>
                    {hasMenu ? (
                      <div className="flex items-center">
                        <Link
                          aria-current={isActive(item.href) ? 'page' : undefined}
                          className={cn('px-3 py-2 text-[0.9rem] transition-colors hover:text-bronze-700', isActive(item.href) && 'text-bronze-700')}
                          href={item.href}
                        >
                          {item.label}
                        </Link>
                        <button
                          aria-controls={`mega-${item.megaMenu}`}
                          aria-expanded={open === item.megaMenu}
                          aria-label={`Show ${item.label} menu`}
                          className="-ml-2 inline-flex size-7 items-center justify-center hover:text-bronze-700"
                          onClick={() => setOpen(open === item.megaMenu ? null : item.megaMenu)}
                          type="button"
                        >
                          <ChevronDown className={cn('size-3.5 transition-transform', open === item.megaMenu && 'rotate-180')} />
                        </button>
                      </div>
                    ) : (
                      <Link
                        aria-current={isActive(item.href) ? 'page' : undefined}
                        className={cn('px-3 py-2 text-[0.9rem] transition-colors hover:text-bronze-700', isActive(item.href) && 'text-bronze-700')}
                        href={item.href}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1 xl:ml-0">
            <button aria-label="Search (Ctrl K)" className="inline-flex size-11 items-center justify-center hover:bg-sand-200" onClick={() => setSearchOpen(true)} type="button">
              <Search className="size-5" />
            </button>
            <Link aria-label="My account" className="hidden size-11 items-center justify-center hover:bg-sand-200 sm:inline-flex" href="/account">
              <User className="size-5" />
            </Link>
            <Link aria-label="Shopping cart" className="relative inline-flex size-11 items-center justify-center hover:bg-sand-200" href="/cart">
              <ShoppingBag className="size-5" />
              <CartCount />
            </Link>
            <Link className="ml-2 hidden text-sm underline decoration-sand underline-offset-4 hover:decoration-bronze 2xl:inline" href="/trade#bulk-pricing">
              Request Bulk Pricing
            </Link>
            <ButtonLink className="ml-3 hidden md:inline-flex" href={cta.href} size="sm">
              {cta.label}
            </ButtonLink>
            <button
              aria-expanded={mobileOpen}
              aria-label="Open menu"
              className="ml-1 inline-flex size-11 items-center justify-center hover:bg-sand-200 xl:hidden"
              onClick={() => setMobileOpen(true)}
              type="button"
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>

        {/* Mega menus */}
        <div
          className={cn('absolute inset-x-0 top-full hidden border-b border-sand bg-ivory shadow-[0_24px_48px_-24px_rgba(28,37,34,0.25)] xl:block', open === 'products' ? 'visible' : 'invisible')}
          hidden={open !== 'products'}
          id="mega-products"
          onMouseEnter={() => enter('products')}
        >
          <div className="container-x grid grid-cols-12 gap-10 py-10">
            <div className="col-span-9 grid grid-cols-3 gap-x-10 gap-y-8">
              {categories.map((c) => (
                <div key={c.id}>
                  <Link className="font-heading text-[0.95rem] font-semibold hover:text-bronze-700" href={`/products/category/${c.slug}`}>
                    {c.title}
                  </Link>
                  <ul className="mt-3 space-y-2">
                    {c.children.slice(0, 7).map((s) => (
                      <li key={s.id}>
                        <Link className="text-sm text-muted hover:text-charcoal" href={`/products/category/${s.slug}`}>
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="col-span-3 flex flex-col gap-4 border-l border-sand pl-10">
              {categories[0]?.image ? (
                <Link className="group block" href={`/products/category/${categories[0].slug}`}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand-200">
                    <Image alt={categories[0].image.alt} className="object-cover transition-transform duration-700 group-hover:scale-105" fill sizes="320px" src={categories[0].image.url} />
                  </div>
                  <p className="mt-3 text-sm font-medium">Featured: {categories[0].title}</p>
                </Link>
              ) : null}
              <Link className="text-sm font-medium underline decoration-sand underline-offset-4" href="/products">
                Shop all materials
              </Link>
              <Link className="text-sm font-medium underline decoration-sand underline-offset-4" href="/calculators">
                Material calculators
              </Link>
            </div>
          </div>
        </div>
        <div
          className={cn('absolute inset-x-0 top-full hidden border-b border-sand bg-ivory shadow-[0_24px_48px_-24px_rgba(28,37,34,0.25)] xl:block', open === 'services' ? 'visible' : 'invisible')}
          hidden={open !== 'services'}
          id="mega-services"
          onMouseEnter={() => enter('services')}
        >
          <div className="container-x grid grid-cols-4 gap-6 py-10">
            {services.slice(0, 8).map((s) => (
              <Link className="group flex gap-4" href={`/services/${s.slug}`} key={s.id}>
                <div className="relative size-20 shrink-0 overflow-hidden bg-sand-200">
                  {s.image ? <Image alt="" className="object-cover transition-transform duration-700 group-hover:scale-105" fill sizes="80px" src={s.image.url} /> : null}
                </div>
                <div>
                  <p className="font-heading text-[0.95rem] font-semibold group-hover:text-bronze-700">{s.title}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{s.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </header>

      <MobileNav categories={categories} cta={cta} nav={nav} onOpenChange={setMobileOpen} open={mobileOpen} services={services} />
      <SearchDialog onOpenChange={setSearchOpen} open={searchOpen} />
    </>
  )
}

function MobileNav({
  open,
  onOpenChange,
  nav,
  categories,
  services,
  cta,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  nav: HeaderNavItem[]
  categories: NavCategory[]
  services: NavService[]
  cta: { label: string; href: string }
}) {
  const [expanded, setExpanded] = useState<string | null>(null)
  return (
    <Sheet onOpenChange={onOpenChange} open={open} title="Menu">
      <nav aria-label="Mobile" className="flex h-full flex-col">
        <ul className="divide-y divide-sand border-b border-sand">
          {nav.map((item) => {
            const children =
              item.megaMenu === 'products'
                ? categories.map((c) => ({ key: c.id, label: c.title, href: `/products/category/${c.slug}`, sub: c.children.map((s) => ({ label: s.title, href: `/products/category/${s.slug}` })) }))
                : item.megaMenu === 'services'
                  ? services.map((s) => ({ key: s.id, label: s.title, href: `/services/${s.slug}`, sub: [] as { label: string; href: string }[] }))
                  : null
            const isOpen = expanded === item.href
            return (
              <li key={item.href}>
                <div className="flex items-center">
                  <Link className="flex-1 px-5 py-4 font-heading text-lg" href={item.href}>
                    {item.label}
                  </Link>
                  {children ? (
                    <button
                      aria-expanded={isOpen}
                      aria-label={`${isOpen ? 'Hide' : 'Show'} ${item.label}`}
                      className="inline-flex size-14 items-center justify-center"
                      onClick={() => setExpanded(isOpen ? null : item.href)}
                      type="button"
                    >
                      <ChevronDown className={cn('size-5 transition-transform', isOpen && 'rotate-180')} />
                    </button>
                  ) : null}
                </div>
                {children && isOpen ? (
                  <ul className="bg-white pb-3">
                    {children.map((c) => (
                      <li key={c.key}>
                        <Link className="block px-8 py-2.5 text-[0.95rem]" href={c.href}>
                          {c.label}
                        </Link>
                        {c.sub.length ? (
                          <ul className="pb-1">
                            {c.sub.map((s) => (
                              <li key={s.href}>
                                <Link className="block px-11 py-2 text-sm text-muted" href={s.href}>
                                  {s.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            )
          })}
        </ul>
        <div className="mt-auto space-y-3 p-5">
          <ButtonLink className="w-full" href={cta.href} size="lg">
            {cta.label}
          </ButtonLink>
          <div className="grid grid-cols-2 gap-3">
            <ButtonLink className="w-full" href="/account" variant="secondary">
              My account
            </ButtonLink>
            <ButtonLink className="w-full" href="/trade#bulk-pricing" variant="secondary">
              Bulk pricing
            </ButtonLink>
          </div>
        </div>
      </nav>
    </Sheet>
  )
}
