'use client'

import { ChevronDown, Menu, Search, ShoppingBag, User } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { ButtonLink } from '@/components/ui'
import type { NavCategory, NavService } from '@/lib/data/site'
import { cn } from '@/lib/utils/cn'
import { CartCount } from './CartCount'
import { MobileMenu } from './MobileMenu'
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
  phone?: string | null
  whatsapp?: string | null
}

export function HeaderClient({ nav, categories, services, companyName, logo, cta, announcement, phone, whatsapp }: Props) {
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
        <div className="container-x flex h-16 items-center gap-3 sm:gap-6 md:h-[72px] lg:h-20">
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
            {/* On phones the cart lives in the bottom tab bar. */}
            <Link aria-label="Shopping cart" className="relative hidden size-11 items-center justify-center hover:bg-sand-200 md:inline-flex" href="/cart">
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

      <MobileMenu
        categories={categories}
        companyName={companyName}
        cta={cta}
        logo={logo}
        nav={nav}
        onOpenChange={setMobileOpen}
        onSearch={() => setSearchOpen(true)}
        open={mobileOpen}
        phone={phone}
        services={services}
        whatsapp={whatsapp}
      />
      <SearchDialog onOpenChange={setSearchOpen} open={searchOpen} />
    </>
  )
}
