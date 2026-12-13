import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import type { MediaDTO } from '@/lib/data/catalogue'
import { formatLKR } from '@/lib/money'
import { pricingUnitInfo, type PricingUnit } from '@/lib/pricing/units'
import { cn } from '@/lib/utils/cn'
import { fileUrl } from '@/hooks/relative-media-url'

// ---------------------------------------------------------------------------
// Media
// ---------------------------------------------------------------------------

type AnyMedia = MediaDTO | { url?: string | null; alt?: string | null; width?: number | null; height?: number | null } | number | null | undefined

export function mediaSrc(m: AnyMedia): { url: string; alt: string } | null {
  if (!m || typeof m !== 'object' || !m.url) return null
  return { url: fileUrl(m.url)!, alt: m.alt ?? '' }
}

/** Responsive image filling its (aspect-ratio-sized) parent. */
export function Img({
  media,
  sizes = '100vw',
  priority,
  className,
  imgClassName,
  aspect,
}: {
  media: AnyMedia
  sizes?: string
  priority?: boolean
  className?: string
  imgClassName?: string
  aspect?: string
}) {
  const src = mediaSrc(media)
  return (
    <div className={cn('relative overflow-hidden bg-sand-200', aspect, className)}>
      {src ? (
        <Image
          alt={src.alt}
          className={cn('object-cover', imgClassName)}
          fill
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? 'eager' : 'lazy'}
          priority={priority}
          sizes={sizes}
          src={src.url}
        />
      ) : (
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(135deg,#eae3d9_0%,#d9cbb8_100%)]" />
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Rich text (Lexical → JSX, no dangerouslySetInnerHTML)
// ---------------------------------------------------------------------------

export function RichText({ data, className, dark }: { data: unknown; className?: string; dark?: boolean }) {
  if (!data || typeof data !== 'object' || !('root' in data)) return null
  return <LexicalRichText className={cn('prose-arch', dark && 'prose-dark', className)} data={data as SerializedEditorState} />
}

/** Plain-text extraction (for meta descriptions and JSON-LD). */
export function richTextToPlain(data: unknown, max = 300): string {
  const parts: string[] = []
  const walk = (n: unknown) => {
    if (!n || typeof n !== 'object') return
    const node = n as { text?: string; children?: unknown[] }
    if (typeof node.text === 'string') parts.push(node.text)
    node.children?.forEach(walk)
  }
  walk((data as { root?: unknown })?.root)
  return parts.join(' ').replace(/\s+/g, ' ').trim().slice(0, max)
}

// ---------------------------------------------------------------------------
// Breadcrumbs (+ BreadcrumbList JSON-LD)
// ---------------------------------------------------------------------------

export type Crumb = { label: string; href?: string }

export function Breadcrumbs({ items, className, dark }: { items: Crumb[]; className?: string; dark?: boolean }) {
  // Callers may include Home themselves; never render it twice.
  const all: Crumb[] = items[0]?.href === '/' ? items : [{ label: 'Home', href: '/' }, ...items]
  const base = process.env.NEXT_PUBLIC_SERVER_URL || ''
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, ...(c.href ? { item: `${base}${c.href}` } : {}) })),
  }
  return (
    <nav aria-label="Breadcrumb" className={cn('text-sm', dark ? 'text-sand' : 'text-muted', className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {all.map((c, i) => (
          <li className="flex items-center gap-1.5" key={`${c.label}-${i}`}>
            {i > 0 ? <ChevronRight aria-hidden className="size-3.5 opacity-60" /> : null}
            {c.href && i < all.length - 1 ? (
              <Link className="hover:underline" href={c.href}>
                {c.label}
              </Link>
            ) : (
              <span aria-current={i === all.length - 1 ? 'page' : undefined} className={dark ? 'text-ivory' : 'text-charcoal'}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={ld} />
    </nav>
  )
}

/** JSON-LD script; `<` is escaped so content cannot break out of the script tag. */
export function JsonLd({ data }: { data: unknown }) {
  return <script dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} type="application/ld+json" />
}

// ---------------------------------------------------------------------------
// Price
// ---------------------------------------------------------------------------

export function Price({
  priceMinor,
  salePriceMinor,
  pricingUnit,
  sellingMode,
  size = 'md',
  className,
}: {
  priceMinor: number | null
  salePriceMinor?: number | null
  pricingUnit: PricingUnit
  sellingMode: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  const text = { sm: 'text-sm', md: 'text-base', lg: 'text-2xl md:text-3xl' }[size]
  if (sellingMode === 'request-price' || priceMinor == null) {
    return <p className={cn('font-medium text-charcoal', text, className)}>Price on request</p>
  }
  const unit = pricingUnitInfo(pricingUnit).short
  const prefix = sellingMode === 'custom-measurement' || sellingMode === 'bulk-quote' ? 'From ' : ''
  const onSale = salePriceMinor != null && salePriceMinor < priceMinor
  return (
    <p className={cn('flex flex-wrap items-baseline gap-x-2 font-heading font-semibold text-charcoal', text, className)}>
      <span>
        {prefix}
        {formatLKR(onSale ? salePriceMinor! : priceMinor)}
      </span>
      {onSale ? (
        <s className="text-[0.8em] font-normal text-muted">
          <span className="sr-only">was </span>
          {formatLKR(priceMinor)}
        </s>
      ) : null}
      <span className="font-sans text-[0.75em] font-normal text-muted">/ {unit}</span>
    </p>
  )
}

export const AVAILABILITY_LABEL: Record<string, { label: string; tone: string }> = {
  'in-stock': { label: 'In stock', tone: 'text-success' },
  'low-stock': { label: 'Low stock', tone: 'text-bronze-700' },
  'out-of-stock': { label: 'Out of stock', tone: 'text-error' },
  'made-to-order': { label: 'Made to order', tone: 'text-muted' },
  'on-request': { label: 'Available on request', tone: 'text-muted' },
}

export function Availability({ value, className }: { value: string; className?: string }) {
  const a = AVAILABILITY_LABEL[value] ?? AVAILABILITY_LABEL['in-stock']
  return (
    <p className={cn('flex items-center gap-2 text-sm', a.tone, className)}>
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {a.label}
    </p>
  )
}
