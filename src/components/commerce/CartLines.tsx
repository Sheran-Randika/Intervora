'use client'

import { Minus, Plus, Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { toast } from 'sonner'

import { applyDiscountAction, updateCartLineAction } from '@/app/(frontend)/actions/cart'
import { notifyCartUpdated } from '@/components/layout/CartCount'
import { Button, Input } from '@/components/ui'
import { formatLKR } from '@/lib/money'
import { cn } from '@/lib/utils/cn'

export type CartLineDTO = {
  index: number
  key: string
  title: string
  variantTitle?: string | null
  slug: string
  sku: string
  image?: { url: string; alt: string } | null
  quantity: number
  unitLabel: string
  unitPriceMinor: number
  listUnitPriceMinor: number
  lineTotalMinor: number
  minOrderQuantity: number
  issue?: string
}

export function CartLines({ lines }: { lines: CartLineDTO[] }) {
  const router = useRouter()
  const [pending, start] = useTransition()
  const [busy, setBusy] = useState<number | null>(null)

  const update = (index: number, quantity: number) => {
    setBusy(index)
    start(async () => {
      const res = await updateCartLineAction({ index, quantity })
      if (!res.ok) toast.error(res.error)
      notifyCartUpdated()
      router.refresh()
      setBusy(null)
    })
  }

  return (
    <ul className="divide-y divide-sand border-y border-sand">
      {lines.map((l) => (
        <li className={cn('grid grid-cols-[5rem_1fr] gap-4 py-6 sm:grid-cols-[7rem_1fr_auto]', busy === l.index && pending && 'opacity-60')} key={l.key}>
          <Link className="relative block aspect-square overflow-hidden bg-sand-200" href={`/products/${l.slug}`}>
            {l.image ? <Image alt={l.image.alt} className="object-cover" fill sizes="7rem" src={l.image.url} /> : null}
          </Link>
          <div className="min-w-0">
            <Link className="font-heading text-lg font-semibold hover:underline" href={`/products/${l.slug}`}>{l.title}</Link>
            {l.variantTitle ? <p className="text-sm text-muted">{l.variantTitle}</p> : null}
            <p className="text-xs text-muted">SKU {l.sku}</p>
            <p className="mt-2 text-sm">
              {formatLKR(l.unitPriceMinor)} <span className="text-muted">/ {l.unitLabel}</span>
              {l.listUnitPriceMinor > l.unitPriceMinor ? <s className="ml-2 text-muted">{formatLKR(l.listUnitPriceMinor)}</s> : null}
            </p>
            {l.issue ? <p className="mt-2 text-sm text-error" role="alert">{l.issue}</p> : null}
            <div className="mt-4 flex items-center gap-4">
              <div className="flex h-10 items-center border border-sand bg-white">
                <button aria-label={`Decrease quantity of ${l.title}`} className="inline-flex h-full w-10 items-center justify-center disabled:opacity-40" disabled={pending || l.quantity <= Math.max(1, l.minOrderQuantity)} onClick={() => update(l.index, l.quantity - 1)} type="button">
                  <Minus aria-hidden className="size-3.5" />
                </button>
                <span aria-live="polite" className="w-12 text-center text-sm tabular-nums">{l.quantity}</span>
                <button aria-label={`Increase quantity of ${l.title}`} className="inline-flex h-full w-10 items-center justify-center disabled:opacity-40" disabled={pending} onClick={() => update(l.index, l.quantity + 1)} type="button">
                  <Plus aria-hidden className="size-3.5" />
                </button>
              </div>
              <button className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-error" disabled={pending} onClick={() => update(l.index, 0)} type="button">
                <Trash2 aria-hidden className="size-4" /> Remove<span className="sr-only"> {l.title}</span>
              </button>
            </div>
          </div>
          <p className="col-start-2 font-heading text-lg font-semibold sm:col-start-3 sm:text-right">{formatLKR(l.lineTotalMinor)}</p>
        </li>
      ))}
    </ul>
  )
}

export function DiscountForm({ current }: { current?: string | null }) {
  const router = useRouter()
  const [code, setCode] = useState(current ?? '')
  const [pending, start] = useTransition()
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)
  const submit = (value: string) =>
    start(async () => {
      const res = await applyDiscountAction(value)
      setMessage(res.ok ? { ok: true, text: res.data.message } : { ok: false, text: res.error })
      if (res.ok && !value) setCode('')
      router.refresh()
    })
  return (
    <form
      className="space-y-2"
      onSubmit={(e) => {
        e.preventDefault()
        submit(code)
      }}
    >
      <label className="text-sm font-medium" htmlFor="discount">Discount code</label>
      <div className="flex gap-2">
        <Input autoComplete="off" className="uppercase" id="discount" maxLength={40} onChange={(e) => setCode(e.target.value)} value={code} />
        <Button disabled={pending || !code} type="submit" variant="secondary">Apply</Button>
      </div>
      {current ? (
        <button className="text-sm underline underline-offset-4" onClick={() => submit('')} type="button">Remove code {current}</button>
      ) : null}
      {message ? <p className={cn('text-sm', message.ok ? 'text-success' : 'text-error')} role="status">{message.text}</p> : null}
    </form>
  )
}
