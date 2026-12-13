import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'

import { AutoSubmitForm } from '@/components/commerce/AutoSubmit'
import { Container, Notice } from '@/components/ui'
import { env, integrations } from '@/lib/env'
import { getOrderForViewer, orderAccessPath } from '@/lib/orders/access'
import { formatMinorPlain } from '@/lib/money'
import { PAYHERE_URLS, payhereCheckoutHash } from '@/lib/payments/payhere-signature'

export const metadata: Metadata = { title: 'Secure payment', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

type Props = { searchParams: Promise<{ ref?: string; token?: string; cancelled?: string }> }

/**
 * Hands the customer to PayHere with a server-computed hash. The merchant
 * secret never leaves the server, and returning here never marks an order
 * paid – only the verified notify callback does.
 */
export default async function PayPage({ searchParams }: Props) {
  const sp = await searchParams
  const view = await getOrderForViewer({ reference: sp.ref, token: sp.token })
  if (!view) notFound()
  const { order } = view
  const back = orderAccessPath({ id: order.id, reference: order.reference })
  if (order.paymentMethod !== 'payhere' || order.paymentStatus === 'paid' || order.status === 'cancelled') redirect(back)
  if (!integrations.payhere()) {
    return (
      <Container className="section-y max-w-2xl">
        <Notice title="Online payment is temporarily unavailable" tone="warning">Your order {order.reference} has been received. Our team will contact you about payment.</Notice>
      </Container>
    )
  }

  const e = env()
  const base = e.NEXT_PUBLIC_SERVER_URL
  const [firstName, ...rest] = order.contact.name.trim().split(/\s+/)
  const address = order.billingAddress?.line1 ? order.billingAddress : order.shippingAddress
  const fields = {
    merchant_id: e.PAYHERE_MERCHANT_ID!,
    return_url: `${base}${back}`,
    cancel_url: `${base}/checkout/pay?ref=${encodeURIComponent(order.reference ?? '')}&token=${encodeURIComponent(sp.token ?? '')}&cancelled=1`,
    notify_url: `${base}/api/payments/payhere/notify`,
    order_id: order.reference!,
    items: `Order ${order.reference}`,
    currency: 'LKR',
    amount: formatMinorPlain(order.totalMinor),
    first_name: firstName ?? '',
    last_name: rest.join(' ') || firstName || '',
    email: order.contact.email,
    phone: order.contact.phone,
    address: address?.line1 ?? 'N/A',
    city: address?.city ?? 'N/A',
    country: 'Sri Lanka',
    hash: payhereCheckoutHash({ merchantId: e.PAYHERE_MERCHANT_ID!, merchantSecret: e.PAYHERE_MERCHANT_SECRET!, orderId: order.reference!, amountMinor: order.totalMinor, currency: 'LKR' }),
  }

  return (
    <Container className="section-y max-w-2xl text-center">
      {sp.cancelled ? (
        <Notice className="mb-8 text-left" title="Payment not completed" tone="warning">
          Your order is reserved for a limited time. You can try the payment again below.
        </Notice>
      ) : null}
      <h1 className="text-3xl">Redirecting to secure payment…</h1>
      <p className="mb-8 mt-3 text-muted">You will pay Rs. {fields.amount} for order {order.reference} on PayHere&apos;s secure page.</p>
      {sp.cancelled ? <AutoSubmitFormManual action={e.PAYHERE_SANDBOX ? PAYHERE_URLS.sandbox : PAYHERE_URLS.live} fields={fields} /> : <AutoSubmitForm action={e.PAYHERE_SANDBOX ? PAYHERE_URLS.sandbox : PAYHERE_URLS.live} fields={fields} label="Continue to PayHere" />}
    </Container>
  )
}

function AutoSubmitFormManual({ action, fields }: { action: string; fields: Record<string, string> }) {
  return (
    <form action={action} method="post">
      {Object.entries(fields).map(([k, v]) => <input key={k} name={k} type="hidden" value={v} />)}
      <button className="inline-flex h-12 items-center bg-charcoal px-6 text-ivory" type="submit">Try payment again</button>
    </form>
  )
}
