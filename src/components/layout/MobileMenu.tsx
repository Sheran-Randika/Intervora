'use client'

import { ArrowRight, ChevronDown, MessageCircle, Phone, Search, Truck } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { ButtonLink } from '@/components/ui'
import { Sheet } from '@/components/ui/overlays'
import type { NavCategory, NavService } from '@/lib/data/site'
import { whatsappLink } from '@/lib/localisation/sri-lanka'
import { cn } from '@/lib/utils/cn'
import type { HeaderNavItem } from './HeaderClient'
import { InstallAppButton } from './Pwa'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSearch: () => void
  nav: HeaderNavItem[]
  categories: NavCategory[]
  services: NavService[]
  cta: { label: string; href: string }
  companyName: string
  logo: { url: string; alt: string } | null
  phone?: string | null
  whatsapp?: string | null
}

/** Staggered entrance for menu rows (disabled by the global reduced-motion rule). */
const rise = (i: number) => ({ animationDelay: `${80 + i * 45}ms` })

/**
 * Mobile / tablet navigation drawer. Products open as image tiles, services as
 * a thumbnail list; everything else is a single tap. Quick contact actions and
 * the primary call to action stay within thumb reach.
 */
export function MobileMenu({ open, onOpenChange, onSearch, nav, categories, services, cta, companyName, logo, phone, whatsapp }: Props) {
  const pathname = usePathname()
  const [expanded, setExpanded] = useState<string | null>(null)
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))
  const wa = whatsapp ? whatsappLink(whatsapp, `Hello ${companyName}, I have a question.`) : null

  return (
    <Sheet
      className="w-full sm:w-[26rem]"
      footer={
        <ButtonLink className="w-full" href={cta.href} size="lg">
          {cta.label} <ArrowRight aria-hidden className="size-4" />
        </ButtonLink>
      }
      header={
        <Link className="flex min-w-0 items-center" href="/" onClick={() => onOpenChange(false)}>
          {logo ? (
            <Image alt={logo.alt} className="h-8 w-auto object-contain object-left" height={32} src={logo.url} width={140} />
          ) : (
            <span className="truncate font-heading text-base font-bold uppercase tracking-[0.16em]">{companyName}</span>
          )}
        </Link>
      }
      onOpenChange={(o) => {
        onOpenChange(o)
        if (!o) setExpanded(null)
      }}
      open={open}
      title="Menu"
    >
      <nav aria-label="Mobile" className="px-5 pb-8 pt-5">
        {/* Search */}
        <button
          className="flex h-12 w-full items-center gap-3 border border-sand bg-white px-4 text-left text-[0.95rem] text-muted transition-colors hover:border-charcoal"
          onClick={() => {
            onOpenChange(false)
            onSearch()
          }}
          type="button"
        >
          <Search aria-hidden className="size-[18px] text-charcoal" />
          Search products, services…
        </button>

        {/* Primary navigation */}
        <ul className="mt-4">
          {nav.map((item, i) => {
            const kind = item.megaMenu
            const isOpen = expanded === item.href
            const panelId = `mnav-${i}`
            const active = isActive(item.href)
            return (
              <li className="animate-rise-in border-b border-sand/80" key={item.href} style={rise(i)}>
                {kind === 'none' ? (
                  <Link
                    aria-current={active ? 'page' : undefined}
                    className="group flex items-center justify-between py-4 font-heading text-[1.35rem] font-medium tracking-tight"
                    href={item.href}
                  >
                    <span className={cn(active && 'text-bronze-700')}>{item.label}</span>
                    <ArrowRight aria-hidden className="size-4 text-sand transition-transform group-hover:translate-x-0.5 group-hover:text-bronze" />
                  </Link>
                ) : (
                  <>
                    <button
                      aria-controls={panelId}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between py-4 text-left font-heading text-[1.35rem] font-medium tracking-tight"
                      onClick={() => setExpanded(isOpen ? null : item.href)}
                      type="button"
                    >
                      <span className={cn(active && 'text-bronze-700')}>{item.label}</span>
                      <span className={cn('inline-flex size-8 items-center justify-center border border-sand transition-all duration-300', isOpen && 'rotate-180 border-charcoal bg-charcoal text-ivory')}>
                        <ChevronDown aria-hidden className="size-4" />
                      </span>
                    </button>
                    {/* Height animates via grid rows; the closed panel is inert so it is skipped by keyboard and screen readers. */}
                    <div
                      className={cn('grid transition-[grid-template-rows,opacity] duration-400 ease-architect', isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}
                      id={panelId}
                      inert={!isOpen}
                    >
                      <div className="overflow-hidden">
                        {kind === 'products' ? (
                          <div className="pb-5">
                            <ul className="grid grid-cols-2 gap-3">
                              {categories.map((c) => (
                                <li key={c.id}>
                                  <Link className="group block" href={`/products/category/${c.slug}`}>
                                    <span className="relative block aspect-[3/2] overflow-hidden bg-sand-200">
                                      {c.image ? <Image alt="" className="object-cover transition-transform duration-700 group-hover:scale-105" fill sizes="(max-width: 640px) 45vw, 200px" src={c.image.url} /> : null}
                                    </span>
                                    <span className="mt-2 block text-sm font-medium leading-snug">{c.title}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                              <Link className="link-underline font-medium" href={item.href}>
                                Shop all materials
                              </Link>
                              <Link className="link-underline font-medium" href="/calculators">
                                Material calculators
                              </Link>
                            </div>
                          </div>
                        ) : (
                          <ul className="space-y-1 pb-4">
                            {services.map((s) => (
                              <li key={s.id}>
                                <Link className="flex items-center gap-3 py-2" href={`/services/${s.slug}`}>
                                  <span className="relative size-12 shrink-0 overflow-hidden bg-sand-200">
                                    {s.image ? <Image alt="" className="object-cover" fill sizes="48px" src={s.image.url} /> : null}
                                  </span>
                                  <span className="text-[0.95rem] font-medium leading-snug">{s.title}</span>
                                </Link>
                              </li>
                            ))}
                            <li className="pt-2">
                              <Link className="link-underline text-sm font-medium" href={item.href}>
                                All services
                              </Link>
                            </li>
                          </ul>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </li>
            )
          })}
        </ul>

        {/* Quick actions */}
        <div className="mt-6 grid animate-rise-in grid-cols-3 gap-2" style={rise(nav.length)}>
          {phone ? (
            <a className="flex flex-col items-center gap-1.5 border border-sand bg-white py-3 text-xs font-medium" href={`tel:${phone.replace(/\s/g, '')}`}>
              <Phone aria-hidden className="size-[18px] text-bronze-700" /> Call us
            </a>
          ) : null}
          {wa ? (
            <a className="flex flex-col items-center gap-1.5 border border-sand bg-white py-3 text-xs font-medium" href={wa} rel="noopener noreferrer" target="_blank">
              <MessageCircle aria-hidden className="size-[18px] text-bronze-700" /> WhatsApp
            </a>
          ) : null}
          <Link className="flex flex-col items-center gap-1.5 border border-sand bg-white py-3 text-xs font-medium" href="/track-order">
            <Truck aria-hidden className="size-[18px] text-bronze-700" /> Track order
          </Link>
        </div>

        <div className="mt-6 flex animate-rise-in flex-wrap gap-x-5 gap-y-2 text-sm text-muted" style={rise(nav.length + 1)}>
          <Link className="hover:text-charcoal" href="/account">
            My account
          </Link>
          <Link className="hover:text-charcoal" href="/trade#bulk-pricing">
            Bulk pricing
          </Link>
          <Link className="hover:text-charcoal" href="/faq">
            FAQ
          </Link>
        </div>

        <div className="mt-8">
          <InstallAppButton companyName={companyName} />
        </div>
      </nav>
    </Sheet>
  )
}
