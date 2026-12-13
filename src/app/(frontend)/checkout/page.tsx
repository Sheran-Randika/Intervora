import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'

import { CheckoutForm } from '@/components/commerce/CheckoutForm'
import { Container } from '@/components/ui'
import { quoteCheckoutAction } from '@/app/(frontend)/actions/cart'
import { cartIdentity } from '@/lib/commerce/identity'
import { priceCart } from '@/lib/commerce/server'
import { getCustomer, getPayloadClient } from '@/lib/data/payload'
import { getGlobal } from '@/lib/data/site'
import { formatLKR } from '@/lib/money'

export const metadata: Metadata = { title: 'Checkout', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function CheckoutPage() {
  const payload = await getPayloadClient()
  const [priced, customer, delivery] = await Promise.all([priceCart(payload, await cartIdentity()), getCustomer(), getGlobal('delivery-settings', 0)])
  if (!priced.lines.length) redirect('/cart')
  const quote = await quoteCheckoutAction({ method: 'delivery', district: customer?.addresses?.[0]?.district ?? null })
  if (!quote.ok) redirect('/cart')

  return (
    <section className="section-y pt-10">
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h1 className="text-4xl md:text-5xl">Checkout</h1>
          {!customer ? (
            <p className="text-sm text-muted">
              Have an account? <Link className="link-underline" href="/login?next=/checkout">Sign in</Link> for saved addresses and order history.
            </p>
          ) : null}
        </div>
        <details className="mb-10 border border-sand bg-white p-5 lg:hidden">
          <summary className="cursor-pointer font-medium">{priced.lines.length} items · {formatLKR(priced.totals.subtotalMinor)}</summary>
          <ItemList lines={priced.lines} />
        </details>
        <CheckoutForm
          initial={{ name: customer?.name, email: customer?.email, phone: customer?.phone ?? undefined, companyName: customer?.companyName ?? undefined }}
          initialQuote={quote.data}
          pickupEnabled={delivery.pickupEnabled !== false}
          pickupLocation={delivery.pickupLocation}
          savedAddresses={(customer?.addresses ?? []).filter((a) => a.line1 && a.city && a.district && a.fullName && a.phone).map((a) => ({ label: a.label, fullName: a.fullName!, phone: a.phone!, line1: a.line1!, line2: a.line2, city: a.city!, district: a.district!, postalCode: a.postalCode }))}
        />
        <div className="mt-12 hidden lg:block">
          <h2 className="eyebrow mb-3">Items</h2>
          <ItemList lines={priced.lines} />
        </div>
      </Container>
    </section>
  )
}

function ItemList({ lines }: { lines: Awaited<ReturnType<typeof priceCart>>['lines'] }) {
  return (
    <ul className="mt-4 divide-y divide-sand">
      {lines.map((l) => (
        <li className="flex items-center gap-4 py-3 text-sm" key={l.key}>
          <span className="relative size-14 shrink-0 overflow-hidden bg-sand-200">{l.image ? <Image alt="" className="object-cover" fill sizes="56px" src={l.image.url} /> : null}</span>
          <span className="flex-1">
            {l.title}
            {l.variantTitle ? <span className="text-muted"> · {l.variantTitle}</span> : null}
            <span className="block text-muted">× {l.quantity}</span>
          </span>
          <span>{formatLKR(l.lineTotalMinor)}</span>
        </li>
      ))}
    </ul>
  )
}
