import { ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'

import { cn } from '@/lib/utils/cn'

/** Link-based pagination that preserves the current query string. */
export function Pagination({ page, totalPages, basePath, params }: { page: number; totalPages: number; basePath: string; params?: Record<string, string | string[] | undefined> }) {
  if (totalPages <= 1) return null
  const href = (p: number) => {
    const sp = new URLSearchParams()
    for (const [k, v] of Object.entries(params ?? {})) {
      if (k === 'page' || v == null) continue
      for (const item of Array.isArray(v) ? v : [v]) sp.append(k, item)
    }
    if (p > 1) sp.set('page', String(p))
    const qs = sp.toString()
    return qs ? `${basePath}?${qs}` : basePath
  }
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
  const item = 'inline-flex size-11 items-center justify-center border text-sm transition-colors'
  return (
    <nav aria-label="Pagination" className="mt-16 flex items-center justify-center gap-2">
      {page > 1 ? (
        <Link aria-label="Previous page" className={cn(item, 'border-sand hover:border-charcoal')} href={href(page - 1)} rel="prev">
          <ChevronLeft aria-hidden className="size-4" />
        </Link>
      ) : null}
      {pages.map((p, i) => (
        <span className="contents" key={p}>
          {i > 0 && p - pages[i - 1] > 1 ? <span aria-hidden className="px-1 text-muted">…</span> : null}
          <Link aria-current={p === page ? 'page' : undefined} className={cn(item, p === page ? 'border-charcoal bg-charcoal text-ivory' : 'border-sand hover:border-charcoal')} href={href(p)}>
            {p}
          </Link>
        </span>
      ))}
      {page < totalPages ? (
        <Link aria-label="Next page" className={cn(item, 'border-sand hover:border-charcoal')} href={href(page + 1)} rel="next">
          <ChevronRight aria-hidden className="size-4" />
        </Link>
      ) : null}
    </nav>
  )
}

/** Horizontal filter chips that link to filtered URLs (works without JS). */
export function FilterChips({ items, active, param, basePath, allLabel = 'All' }: { items: { label: string; value: string }[]; active?: string; param: string; basePath: string; allLabel?: string }) {
  const chip = 'shrink-0 border px-4 py-2 text-sm transition-colors'
  return (
    <nav aria-label="Filter" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
      <Link aria-current={!active ? 'page' : undefined} className={cn(chip, !active ? 'border-charcoal bg-charcoal text-ivory' : 'border-sand hover:border-charcoal')} href={basePath}>
        {allLabel}
      </Link>
      {items.map((i) => (
        <Link
          aria-current={active === i.value ? 'page' : undefined}
          className={cn(chip, active === i.value ? 'border-charcoal bg-charcoal text-ivory' : 'border-sand hover:border-charcoal')}
          href={`${basePath}?${param}=${encodeURIComponent(i.value)}`}
          key={i.value}
        >
          {i.label}
        </Link>
      ))}
    </nav>
  )
}
