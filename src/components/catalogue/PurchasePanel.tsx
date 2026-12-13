'use client'

import { ClipboardList, Heart, Minus, Plus, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMemo, useState, useTransition } from 'react'
import { toast } from 'sonner'

import { toggleSavedProductAction } from '@/app/(frontend)/actions/account'
import { addToCartAction } from '@/app/(frontend)/actions/cart'
import { Availability, Price } from '@/components/common'
import { InquiryForm } from '@/components/forms/InquiryForm'
import { addToQuoteList } from '@/components/forms/quote-list'
import { notifyCartUpdated } from '@/components/layout/CartCount'
import { Button, ButtonLink } from '@/components/ui'
import { Dialog, DialogContent } from '@/components/ui/overlays'
import { whatsappLink } from '@/lib/localisation/sri-lanka'
import type { PricingUnit } from '@/lib/pricing/units'
import { cn } from '@/lib/utils/cn'
import { VARIANT_EVENT } from './ProductGallery'

export type PanelVariant = {
  id: number
  title: string
  sku: string
  options: { name: string; value: string }[]
  swatchColour?: string | null
  swatchUrl?: string | null
  priceMinor: number | null
  salePriceMinor: number | null
  availability: string
}

export type PanelProduct = {
  id: number
  title: string
  sku: string
  slug: string
  sellingMode: string
  pricingUnit: PricingUnit
  saleUnitLabel: string
  priceMinor: number | null
  salePriceMinor: number | null
  availability: string
  minOrderQuantity: number
  leadTime?: string | null
  coverage?: string | null
}

export function PurchasePanel({
  product,
  variants,
  whatsapp,
  signedIn,
  saved: initiallySaved,
}: {
  product: PanelProduct
  variants: PanelVariant[]
  whatsapp?: string | null
  signedIn: boolean
  saved: boolean
}) {
  const router = useRouter()
  const optionNames = useMemo(() => [...new Set(variants.flatMap((v) => v.options.map((o) => o.name)))], [variants])
  const [selection, setSelection] = useState<Record<string, string>>(() => Object.fromEntries((variants[0]?.options ?? []).map((o) => [o.name, o.value])))
  const variant = variants.length ? (variants.find((v) => v.options.every((o) => selection[o.name] === o.value)) ?? null) : null
  const [qty, setQty] = useState(Math.max(1, product.minOrderQuantity))
  const [pending, start] = useTransition()
  const [saved, setSaved] = useState(initiallySaved)
  const [inquiry, setInquiry] = useState<null | 'price-request' | 'bulk-pricing' | 'installation'>(null)

  const priceMinor = variant ? variant.priceMinor : product.priceMinor
  const salePriceMinor = variant ? variant.salePriceMinor : product.salePriceMinor
  const availability = variant ? variant.availability : product.availability
  const needsVariant = variants.length > 0 && !variant
  const purchasable = (product.sellingMode === 'retail' || product.sellingMode === 'bulk-quote') && priceMinor != null
  const unavailable = availability === 'out-of-stock'

  const choose = (name: string, value: string) => {
    const next = { ...selection, [name]: value }
    setSelection(next)
    const match = variants.find((v) => v.options.every((o) => next[o.name] === o.value))
    window.dispatchEvent(new CustomEvent(VARIANT_EVENT, { detail: match?.id ?? null }))
  }

  const addToCart = () =>
    start(async () => {
      const res = await addToCartAction({ productId: product.id, variantId: variant?.id ?? null, quantity: qty })
      if (res.ok) {
        notifyCartUpdated()
        toast.success('Added to cart', { action: { label: 'View cart', onClick: () => router.push('/cart') } })
      } else toast.error(res.error)
    })

  const addToQuote = () => {
    addToQuoteList({ productId: product.id, variantId: variant?.id, title: product.title, variantTitle: variant?.title, quantity: `${qty} ${product.saleUnitLabel}` })
    toast.success('Added to your quotation list', { action: { label: 'Request quote', onClick: () => router.push('/request-quote') } })
  }

  const toggleSave = () =>
    start(async () => {
      const res = await toggleSavedProductAction(product.id)
      if (res.ok) setSaved(res.data.saved)
      else toast.error(res.error)
    })

  const waMessage = `Hello, I'm interested in ${product.title}${variant ? ` (${variant.title})` : ''} – SKU ${variant?.sku ?? product.sku}.`
  // Built from a build-time constant (not window.location) so server and client render the same link.
  const wa = whatsapp ? whatsappLink(whatsapp, `${waMessage} ${process.env.NEXT_PUBLIC_SERVER_URL ?? ''}/products/${product.slug}`) : null

  return (
    <div className="space-y-6">
      <div>
        <Price className="mb-2" priceMinor={priceMinor} pricingUnit={product.pricingUnit} salePriceMinor={salePriceMinor} sellingMode={product.sellingMode} size="lg" />
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Availability value={availability} />
          {product.leadTime && (availability === 'made-to-order' || availability === 'out-of-stock') ? <span className="text-sm text-muted">Lead time: {product.leadTime}</span> : null}
        </div>
        {product.coverage ? <p className="mt-2 text-sm text-muted">{product.coverage}</p> : null}
        <p className="mt-1 text-xs text-muted">SKU {variant?.sku ?? product.sku}</p>
      </div>

      {optionNames.map((name) => {
        const values = [...new Map(variants.flatMap((v) => v.options.filter((o) => o.name === name).map((o) => [o.value, v] as const))).entries()]
        return (
          <fieldset key={name}>
            <legend className="mb-2 text-sm font-medium">
              {name}: <span className="font-normal text-muted">{selection[name] ?? 'Choose'}</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {values.map(([value, v]) => {
                const selected = selection[name] === value
                return (
                  <button
                    aria-pressed={selected}
                    className={cn('inline-flex min-h-11 items-center gap-2 border px-3 text-sm transition-colors', selected ? 'border-charcoal bg-white' : 'border-sand hover:border-charcoal')}
                    key={value}
                    onClick={() => choose(name, value)}
                    type="button"
                  >
                    {v.swatchUrl || v.swatchColour ? (
                      <span aria-hidden className="size-5 border border-sand bg-cover" style={{ backgroundColor: v.swatchColour ?? undefined, backgroundImage: v.swatchUrl ? `url(${v.swatchUrl})` : undefined }} />
                    ) : null}
                    {value}
                  </button>
                )
              })}
            </div>
          </fieldset>
        )
      })}

      {purchasable ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-stretch gap-3">
            <div className="flex h-12 items-center border border-sand bg-white">
              <button aria-label="Decrease quantity" className="inline-flex h-full w-11 items-center justify-center disabled:opacity-40" disabled={qty <= product.minOrderQuantity} onClick={() => setQty((q) => Math.max(product.minOrderQuantity, q - 1))} type="button">
                <Minus aria-hidden className="size-4" />
              </button>
              <label className="sr-only" htmlFor="qty">Quantity ({product.saleUnitLabel})</label>
              <input
                className="h-full w-16 border-x border-sand text-center tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                id="qty"
                inputMode="numeric"
                min={product.minOrderQuantity}
                onChange={(e) => setQty(Math.max(1, Math.min(100000, Math.floor(Number(e.target.value) || 1))))}
                type="number"
                value={qty}
              />
              <button aria-label="Increase quantity" className="inline-flex h-full w-11 items-center justify-center" onClick={() => setQty((q) => Math.min(100000, q + 1))} type="button">
                <Plus aria-hidden className="size-4" />
              </button>
            </div>
            <Button className="h-12 flex-1" disabled={pending || needsVariant || unavailable} onClick={addToCart} size="lg">
              <ShoppingBag aria-hidden className="size-4" />
              {needsVariant ? 'Choose an option' : unavailable ? 'Out of stock' : pending ? 'Adding…' : 'Add to cart'}
            </Button>
          </div>
          <p className="text-xs text-muted">
            Priced per {product.saleUnitLabel}
            {product.minOrderQuantity > 1 ? ` · minimum order ${product.minOrderQuantity}` : ''}. Delivery is calculated at checkout.
          </p>
        </div>
      ) : (
        <Button className="h-12 w-full" onClick={() => setInquiry('price-request')} size="lg">
          {product.sellingMode === 'custom-measurement' ? 'Request a measured quotation' : 'Request a price'}
        </Button>
      )}

      <div className="grid grid-cols-2 gap-2">
        <Button className="h-11" onClick={addToQuote} variant="secondary">
          <ClipboardList aria-hidden className="size-4" /> Add to quotation
        </Button>
        <Button className="h-11" onClick={() => setInquiry('bulk-pricing')} variant="secondary">
          Bulk pricing
        </Button>
        <Button className="h-11" onClick={() => setInquiry('installation')} variant="ghost">
          Installation enquiry
        </Button>
        {signedIn ? (
          <Button aria-pressed={saved} className="h-11" disabled={pending} onClick={toggleSave} variant="ghost">
            <Heart aria-hidden className={cn('size-4', saved && 'fill-current text-bronze-700')} /> {saved ? 'Saved' : 'Save'}
          </Button>
        ) : (
          <ButtonLink className="h-11" href={`/login?next=/products/${product.slug}`} variant="ghost">
            <Heart aria-hidden className="size-4" /> Save
          </ButtonLink>
        )}
      </div>

      {wa ? (
        <a className="inline-flex items-center gap-2 text-sm underline decoration-bronze underline-offset-4" href={wa} rel="noopener noreferrer" target="_blank">
          Ask about this product on WhatsApp
        </a>
      ) : null}
      <p className="text-sm text-muted">
        Trade or contractor? <Link className="link-underline" href="/trade">Apply for a trade account</Link> for account pricing.
      </p>

      <Dialog onOpenChange={(o) => !o && setInquiry(null)} open={inquiry !== null}>
        <DialogContent title={inquiry === 'bulk-pricing' ? 'Request bulk pricing' : inquiry === 'installation' ? 'Installation enquiry' : 'Request a price'}>
          {inquiry ? (
            <InquiryForm
              compact
              defaultMessage={inquiry === 'installation' ? `I would like installation for ${product.title}.` : `Please send me pricing for ${product.title}${variant ? ` (${variant.title})` : ''}.`}
              productId={product.id}
              showQuantity
              type={inquiry}
              variantId={variant?.id}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  )
}
