'use server'

import { cartIdentity, setCartCountCookie } from '@/lib/commerce/identity'
import { CheckoutError, placeOrder, sendOrderPlacedEmails } from '@/lib/commerce/server'
import { getPayloadClient } from '@/lib/data/payload'
import { guardSubmission, type ActionResult } from '@/lib/forms/guard'
import { orderAccessPath } from '@/lib/orders/access'
import { z } from 'zod'

import { checkoutSchema, fieldErrors } from '@/lib/validation/schemas'

/**
 * Places an order from the caller's cart. Totals, stock, delivery and payment
 * availability are all re-derived on the server inside one transaction.
 * Returns where to send the browser next (payment page or confirmation).
 */
export async function placeOrderAction(raw: unknown): Promise<ActionResult<{ redirectTo: string }>> {
  const payload = await getPayloadClient()
  const g = await guardSubmission(payload, {}, { action: 'checkout', limit: 10, windowSeconds: 600 })
  if (!g.ok) return { ok: false, error: g.error }

  const parsed = checkoutSchema.safeParse(raw)
  if (!parsed.success) return { ok: false, error: 'Please correct the highlighted fields.', fieldErrors: fieldErrors(parsed.error) }
  const d = parsed.data

  try {
    const identity = await cartIdentity()
    const placed = await placeOrder(payload, identity, {
      contact: d.contact,
      fulfilmentMethod: d.fulfilmentMethod,
      shippingAddress: d.shippingAddress as never,
      billingSameAsShipping: d.billingSameAsShipping,
      billingAddress: d.billingAddress as never,
      paymentMethod: d.paymentMethod,
      customerNotes: d.customerNotes,
    })
    await setCartCountCookie(0)

    const accessPath = orderAccessPath(placed)
    // Emails never block or fail the order; failures are queued for retry.
    await sendOrderPlacedEmails(payload, placed.id, accessPath).catch((err) => payload.logger.error({ err, msg: 'Order email failed', order: placed.reference }))

    const token = new URL(accessPath, 'http://x').searchParams.get('token')!
    const redirectTo =
      placed.paymentMethod === 'payhere'
        ? `/checkout/pay?ref=${encodeURIComponent(placed.reference)}&token=${encodeURIComponent(token)}`
        : accessPath
    return { ok: true, data: { redirectTo } }
  } catch (err) {
    if (err instanceof CheckoutError) {
      return { ok: false, error: err.details?.length ? `${err.message} ${err.details.join(' ')}` : err.message }
    }
    payload.logger.error({ err, msg: 'Checkout failed' })
    return { ok: false, error: 'We could not place your order. Nothing has been charged. Please try again or contact us.' }
  }
}

const trackSchema = z.object({
  reference: z.string().trim().toUpperCase().regex(/^ORD-\d{6}-[A-Z0-9]{6}$/, 'Enter the order reference from your confirmation email, e.g. ORD-250101-AB12CD'),
  email: z.string().trim().toLowerCase().email('Enter the email address used for the order'),
})

/**
 * Guest order lookup: requires the reference AND the order email to match,
 * is rate limited per IP, and gives the same answer for "not found" and
 * "wrong email" so references cannot be enumerated.
 */
export async function trackOrderAction(raw: unknown): Promise<ActionResult<{ redirectTo: string }>> {
  const payload = await getPayloadClient()
  const g = await guardSubmission(payload, {}, { action: 'track-order', limit: 10, windowSeconds: 900 })
  if (!g.ok) return { ok: false, error: g.error }
  const parsed = trackSchema.safeParse(raw)
  if (!parsed.success) return { ok: false, error: 'Please check the details.', fieldErrors: fieldErrors(parsed.error) }

  const { docs } = await payload.find({
    collection: 'orders',
    where: { and: [{ reference: { equals: parsed.data.reference } }, { 'contact.email': { equals: parsed.data.email } }] },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  })
  const order = docs[0]
  if (!order) return { ok: false, error: 'We could not find an order matching those details.' }
  // Short-lived link for lookups (the emailed link lasts longer).
  return { ok: true, data: { redirectTo: orderAccessPath({ id: order.id, reference: order.reference }, 60 * 60) } }
}
