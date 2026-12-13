import type { PayloadHandler } from 'payload'

import { commitTransaction, initTransaction, killTransaction } from 'payload'

import {
  PAYHERE_STATUS,
  parseNotification,
  payhereAmountToMinor,
  verifyNotificationSignature,
} from '@/lib/payments/payhere-signature'

/**
 * PayHere server-to-server notification (notify_url).
 *
 * - Verifies md5sig with the merchant secret (constant time).
 * - Verifies merchant id, amount and currency against the stored order.
 * - Idempotent: a (provider, payment_id) pair is recorded once; replays are no-ops.
 * - Never trusts the browser return_url.
 */
export const payhereNotify: PayloadHandler = async (req) => {
  const secret = process.env.PAYHERE_MERCHANT_SECRET
  const merchantId = process.env.PAYHERE_MERCHANT_ID
  if (!secret || !merchantId) return new Response('PayHere not configured', { status: 503 })

  let form: URLSearchParams
  try {
    form = new URLSearchParams(await req.text!())
  } catch {
    return new Response('Bad request', { status: 400 })
  }
  const n = parseNotification(form)
  if (!n) return new Response('Missing fields', { status: 400 })
  if (n.merchant_id !== merchantId || !verifyNotificationSignature(n, secret)) {
    req.payload.logger.warn({ msg: 'PayHere notification rejected: bad signature', order: n.order_id })
    return new Response('Invalid signature', { status: 401 })
  }

  const { docs } = await req.payload.find({
    collection: 'orders',
    where: { reference: { equals: n.order_id } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  })
  const order = docs[0]
  if (!order) return new Response('Unknown order', { status: 404 })

  const amountMinor = payhereAmountToMinor(n.payhere_amount)
  const amountMatches = amountMinor === order.totalMinor && n.payhere_currency === (order.currency ?? 'LKR')

  const statusMap: Record<string, 'succeeded' | 'pending' | 'cancelled' | 'failed' | 'chargedback'> = {
    [PAYHERE_STATUS.SUCCESS]: 'succeeded',
    [PAYHERE_STATUS.PENDING]: 'pending',
    [PAYHERE_STATUS.CANCELED]: 'cancelled',
    [PAYHERE_STATUS.FAILED]: 'failed',
    [PAYHERE_STATUS.CHARGEDBACK]: 'chargedback',
  }
  const paymentStatus = statusMap[n.status_code] ?? 'failed'

  await initTransaction(req)
  try {
    const existing = await req.payload.find({
      collection: 'payments',
      where: { and: [{ provider: { equals: 'payhere' } }, { providerReference: { equals: n.payment_id } }] },
      limit: 1,
      depth: 0,
      req,
      overrideAccess: true,
    })
    const gatewayPayload = {
      status_code: n.status_code,
      status_message: n.status_message,
      method: n.method,
      payhere_amount: n.payhere_amount,
      payhere_currency: n.payhere_currency,
      amount_matches: amountMatches,
    }

    let payment = existing.docs[0]
    if (payment && payment.status === paymentStatus) {
      await commitTransaction(req)
      return new Response('OK (duplicate)', { status: 200 })
    }
    if (payment) {
      payment = await req.payload.update({
        collection: 'payments',
        id: payment.id,
        data: { status: paymentStatus, gatewayPayload, verifiedAt: new Date().toISOString() },
        req,
        overrideAccess: true,
      })
    } else {
      payment = await req.payload.create({
        collection: 'payments',
        data: {
          order: order.id,
          provider: 'payhere',
          providerReference: n.payment_id,
          amountMinor,
          currency: n.payhere_currency,
          status: paymentStatus,
          method: n.method,
          gatewayPayload,
          verifiedAt: new Date().toISOString(),
        },
        req,
        overrideAccess: true,
      })
    }

    if (paymentStatus === 'succeeded') {
      if (!amountMatches) {
        // Signature is valid but the amount is wrong – flag for staff, do not mark paid.
        await req.payload.update({
          collection: 'orders',
          id: order.id,
          data: { staffNotes: `${order.staffNotes ?? ''}\nPayHere amount mismatch on payment ${n.payment_id}. Review before fulfilment.`.trim() },
          req,
          overrideAccess: true,
        })
      } else if (order.paymentStatus !== 'paid') {
        await req.payload.update({
          collection: 'orders',
          id: order.id,
          data: {
            paymentStatus: 'paid',
            paidAt: new Date().toISOString(),
            status: order.status === 'pending-payment' ? 'payment-confirmed' : order.status,
          },
          req,
          overrideAccess: true,
        })
        // Paid orders keep their reservation until fulfilment – clear expiry.
        const { docs: reservations } = await req.payload.find({
          collection: 'inventory-reservations',
          where: { and: [{ order: { equals: order.id } }, { status: { equals: 'active' } }] },
          limit: 500,
          depth: 0,
          req,
          overrideAccess: true,
        })
        for (const r of reservations) {
          await req.payload.update({ collection: 'inventory-reservations', id: r.id, data: { expiresAt: null }, req, overrideAccess: true })
        }
      }
    } else if (paymentStatus === 'chargedback' && order.paymentStatus === 'paid') {
      await req.payload.update({ collection: 'orders', id: order.id, data: { paymentStatus: 'chargedback' }, req, overrideAccess: true })
    } else if ((paymentStatus === 'failed' || paymentStatus === 'cancelled') && order.paymentStatus === 'unpaid') {
      await req.payload.update({ collection: 'orders', id: order.id, data: { paymentStatus: 'failed' }, req, overrideAccess: true })
    }

    await commitTransaction(req)
    return new Response('OK', { status: 200 })
  } catch (err) {
    await killTransaction(req)
    req.payload.logger.error({ err, msg: 'PayHere notification processing failed' })
    // 500 lets PayHere retry the notification.
    return new Response('Error', { status: 500 })
  }
}
