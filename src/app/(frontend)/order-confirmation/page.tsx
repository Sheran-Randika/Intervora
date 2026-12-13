import type { Metadata } from 'next'
import { CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

import { Container, Notice } from '@/components/ui'
import { statusLabel } from '@/lib/commerce/order-status'
import { getPayloadClient } from '@/lib/data/payload'
import { districtLabel } from '@/lib/localisation/sri-lanka'
import { formatLKR } from '@/lib/money'
import { getOrderForViewer } from '@/lib/orders/access'
import { formatDateTime } from '@/lib/utils/time'
import type { PaymentSetting } from '@/payload-types'

export const metadata: Metadata = { title: 'Your order', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

type Props = { searchParams: Promise<{ ref?: string; token?: string }> }

const PAYMENT_LABEL: Record<string, string> = { 'bank-transfer': 'Bank transfer', cod: 'Cash on delivery', payhere: 'Card / online payment', 'pay-at-pickup': 'Pay at pickup' }

export default async function OrderConfirmationPage({ searchParams }: Props) {
  const sp = await searchParams
  const view = await getOrderForViewer({ reference: sp.ref, token: sp.token })
  if (!view) {
    return (
      <Container className="section-y max-w-2xl">
        <h1 className="text-4xl">Order link expired or invalid</h1>
        <p className="mt-4 text-muted">For your security, order links expire. You can look up your order with its reference and email address.</p>
        <Link className="mt-6 inline-flex h-12 items-center bg-charcoal px-6 text-ivory" href="/track-order">Track an order</Link>
      </Container>
    )
  }
  const { order, items } = view
  const payload = await getPayloadClient()
  const paymentSettings = (await payload.findGlobal({ slug: 'payment-settings', depth: 0, overrideAccess: true })) as PaymentSetting
  const awaitingTransfer = order.paymentMethod === 'bank-transfer' && order.paymentStatus !== 'paid'
  const awaitingGateway = order.paymentMethod === 'payhere' && order.paymentStatus !== 'paid' && order.status !== 'cancelled'
  const address = order.shippingAddress
  // Dynamic server component: reading the clock per request is intended.
  // eslint-disable-next-line react-hooks/purity
  const isNew = Date.now() - new Date(order.createdAt).getTime() < 1000 * 60 * 30

  return (
    <section className="section-y pt-10">
      <Container className="max-w-4xl">
        {isNew ? <CheckCircle2 aria-hidden className="mb-4 size-10 text-success" /> : null}
        <p className="eyebrow mb-2">Order {order.reference}</p>
        <h1 className="text-4xl md:text-5xl">{isNew ? 'Thank you for your order' : statusLabel(order.status)}</h1>
        <p className="mt-3 text-muted">Placed {formatDateTime(order.createdAt)} · A confirmation has been sent to {order.contact.email}.</p>

        <div className="mt-8 space-y-4">
          {awaitingGateway ? (
            <Notice title="Waiting for payment confirmation" tone="info">
              We confirm card payments directly with PayHere. This page updates once the payment is verified – usually within a minute. If you did not complete the payment, <Link className="underline" href={`/checkout/pay?ref=${encodeURIComponent(order.reference ?? '')}&token=${encodeURIComponent(sp.token ?? '')}`}>try again</Link>.
            </Notice>
          ) : null}
          {awaitingTransfer ? (
            <Notice title="Complete your bank transfer" tone="warning">
              <p>Transfer {formatLKR(order.totalMinor)} using <strong>{order.reference}</strong> as the payment reference.</p>
              {paymentSettings.bankAccounts?.length ? (
                <ul className="mt-3 space-y-3">
                  {paymentSettings.bankAccounts.map((b) => (
                    <li key={b.id}>
                      <strong>{b.bankName}</strong>{b.branch ? `, ${b.branch}` : ''}<br />
                      {b.accountName} · <span className="tabular-nums">{b.accountNumber}</span>
                    </li>
                  ))}
                </ul>
              ) : <p className="mt-2">Our team will send you our bank details.</p>}
              {paymentSettings.bankTransferInstructions ? <p className="mt-3">{paymentSettings.bankTransferInstructions}</p> : null}
            </Notice>
          ) : null}
        </div>

        <dl className="mt-10 grid gap-6 border-y border-sand py-6 text-sm sm:grid-cols-4">
          <div><dt className="eyebrow">Status</dt><dd className="mt-1">{statusLabel(order.status)}</dd></div>
          <div><dt className="eyebrow">Payment</dt><dd className="mt-1">{PAYMENT_LABEL[order.paymentMethod] ?? order.paymentMethod} · {order.paymentStatus === 'paid' ? 'Paid' : 'Not yet paid'}</dd></div>
          <div><dt className="eyebrow">{order.fulfilmentMethod === 'pickup' ? 'Pickup' : 'Delivery'}</dt><dd className="mt-1">{order.fulfilmentMethod === 'pickup' ? 'Store pickup' : address ? [address.city, districtLabel(address.district)].filter(Boolean).join(', ') : '—'}</dd></div>
          {order.trackingInfo ? <div><dt className="eyebrow">Tracking</dt><dd className="mt-1">{order.trackingInfo}</dd></div> : null}
        </dl>

        <table className="mt-8 w-full text-sm">
          <caption className="sr-only">Order items</caption>
          <thead><tr className="text-left text-muted"><th className="pb-2 font-normal" scope="col">Item</th><th className="pb-2 text-right font-normal" scope="col">Qty</th><th className="pb-2 text-right font-normal" scope="col">Total</th></tr></thead>
          <tbody className="divide-y divide-sand">
            {items.map((i) => (
              <tr key={i.id}>
                <td className="py-3">{i.title}{i.variantTitle ? <span className="text-muted"> · {i.variantTitle}</span> : null}<span className="block text-xs text-muted">SKU {i.sku}</span></td>
                <td className="py-3 text-right tabular-nums">{i.quantity}</td>
                <td className="py-3 text-right tabular-nums">{formatLKR(i.lineTotalMinor)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="text-right">
            <tr><td className="pt-4 text-muted" colSpan={2}>Subtotal</td><td className="pt-4 tabular-nums">{formatLKR(order.subtotalMinor)}</td></tr>
            {order.discountMinor ? <tr><td className="text-muted" colSpan={2}>Discount</td><td className="tabular-nums">− {formatLKR(order.discountMinor)}</td></tr> : null}
            <tr><td className="text-muted" colSpan={2}>{order.fulfilmentMethod === 'pickup' ? 'Pickup' : 'Delivery'}</td><td className="tabular-nums">{order.deliveryMinor ? formatLKR(order.deliveryMinor) : 'Free'}</td></tr>
            <tr className="font-heading text-lg font-semibold"><td className="pt-2" colSpan={2}>Total</td><td className="pt-2 tabular-nums">{formatLKR(order.totalMinor)}</td></tr>
          </tfoot>
        </table>

        <p className="mt-10 text-sm text-muted">
          Questions about this order? <Link className="link-underline" href="/contact">Contact us</Link> and quote {order.reference}.
          {view.via === 'customer' ? <> · <Link className="link-underline" href="/account/orders">All your orders</Link></> : null}
        </p>
      </Container>
    </section>
  )
}
