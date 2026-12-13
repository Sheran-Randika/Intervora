import type { Metadata } from 'next'
import Link from 'next/link'

import { CartLines, DiscountForm, type CartLineDTO } from '@/components/commerce/CartLines'
import { PageHeader } from '@/components/layout/PageHeader'
import { ButtonLink, Container, Notice } from '@/components/ui'
import { cartIdentity } from '@/lib/commerce/identity'
import { priceCart } from '@/lib/commerce/server'
import { getPayloadClient } from '@/lib/data/payload'
import { formatLKR } from '@/lib/money'

export const metadata: Metadata = { title: 'Your cart', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function CartPage() {
  const payload = await getPayloadClient()
  const priced = await priceCart(payload, await cartIdentity())
  const issues = new Map(priced.totals.issues.map((i) => [i.key, i.message]))
  const lines: CartLineDTO[] = priced.lines.map((l) => ({
    index: l.index,
    key: l.key,
    title: l.title,
    variantTitle: l.variantTitle,
    slug: l.slug,
    sku: l.sku,
    image: l.image,
    quantity: l.quantity,
    unitLabel: l.unitLabel,
    unitPriceMinor: l.unitPriceMinor,
    listUnitPriceMinor: l.listUnitPriceMinor,
    lineTotalMinor: l.lineTotalMinor,
    minOrderQuantity: l.minOrderQuantity,
    issue: issues.get(l.key),
  }))

  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: 'Cart' }]} title="Your cart" />
      <section className="section-y pt-10">
        <Container>
          {!lines.length ? (
            <div className="max-w-xl">
              <p className="text-lg text-muted">Your cart is empty.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/products">Browse products</ButtonLink>
                <ButtonLink href="/request-quote" variant="secondary">Request a quote</ButtonLink>
              </div>
            </div>
          ) : (
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem]">
              <div>
                {priced.removed ? <Notice className="mb-6" tone="warning">Some items were removed because they are no longer available.</Notice> : null}
                {priced.isTrade ? <Notice className="mb-6" tone="success">Your trade account pricing is applied.</Notice> : null}
                <CartLines lines={lines} />
                <p className="mt-6 text-sm text-muted">
                  Ordering large quantities? <Link className="link-underline" href="/request-quote">Request a bulk quotation</Link>.
                </p>
              </div>
              <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
                <div className="border border-sand bg-white p-6">
                  <h2 className="font-heading text-xl">Summary</h2>
                  <dl className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{formatLKR(priced.totals.subtotalMinor)}</dd></div>
                    {priced.totals.discountMinor ? <div className="flex justify-between"><dt className="text-muted">Discount ({priced.totals.discountCode})</dt><dd>− {formatLKR(priced.totals.discountMinor)}</dd></div> : null}
                    <div className="flex justify-between"><dt className="text-muted">Delivery</dt><dd className="text-muted">Calculated at checkout</dd></div>
                    <div className="flex justify-between border-t border-sand pt-3 font-heading text-lg font-semibold"><dt>Estimated total</dt><dd>{formatLKR(priced.totals.totalMinor)}</dd></div>
                  </dl>
                  {priced.totals.issues.length ? <p className="mt-4 text-sm text-error">Please resolve the highlighted items before checkout.</p> : null}
                  <ButtonLink aria-disabled={priced.totals.issues.length > 0} className={priced.totals.issues.length ? 'pointer-events-none mt-5 w-full opacity-50' : 'mt-5 w-full'} href="/checkout" size="lg">
                    Checkout
                  </ButtonLink>
                </div>
                <div className="border border-sand bg-white p-6">
                  <DiscountForm current={priced.discountCode} />
                  {priced.totals.discountError ? <p className="mt-2 text-sm text-error">{priced.totals.discountError}</p> : null}
                </div>
              </aside>
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
