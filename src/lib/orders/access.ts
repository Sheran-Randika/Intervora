import 'server-only'

import type { Where } from 'payload'

import { signAccessToken, verifyAccessToken } from '@/lib/auth/signed-links'
import { getCustomer, getPayloadClient } from '@/lib/data/payload'
import { orderLinkSecret } from '@/lib/env'
import type { Order, OrderItem, Payment } from '@/payload-types'

/**
 * Guest order access. An order is visible only to:
 *  - the signed-in customer who placed it, or
 *  - the holder of an unexpired HMAC-signed link for that exact order id.
 * A reference number alone is never enough.
 */

const ORDER_SCOPE = 'order'
export const ORDER_LINK_TTL_SECONDS = 60 * 60 * 24 * 30

export function orderAccessToken(orderId: number, ttlSeconds = ORDER_LINK_TTL_SECONDS) {
  return signAccessToken({ scope: ORDER_SCOPE, id: orderId, ttlSeconds, secret: orderLinkSecret() })
}

export function orderAccessPath(order: { id: number; reference?: string | null }, ttlSeconds?: number) {
  return `/order-confirmation?ref=${encodeURIComponent(order.reference ?? '')}&token=${encodeURIComponent(orderAccessToken(order.id, ttlSeconds))}`
}

export type OrderView = {
  order: Omit<Order, 'staffNotes'>
  items: OrderItem[]
  payments: Pick<Payment, 'id' | 'provider' | 'status' | 'amountMinor' | 'createdAt'>[]
  via: 'customer' | 'link'
}

export async function getOrderForViewer(args: { reference?: string | null; token?: string | null; id?: number | null }): Promise<OrderView | null> {
  const payload = await getPayloadClient()
  let order: Order | null = null
  let via: OrderView['via'] = 'link'

  if (args.token) {
    const verified = verifyAccessToken(args.token, { scope: ORDER_SCOPE, secret: orderLinkSecret() })
    if (verified) {
      order = (await payload.findByID({ collection: 'orders', id: Number(verified.id), depth: 0, overrideAccess: true }).catch(() => null)) as Order | null
      if (order && args.reference && order.reference !== args.reference) order = null
    }
  }
  if (!order) {
    const customer = await getCustomer()
    if (!customer) return null
    const where: Where | null = args.id ? { id: { equals: args.id } } : args.reference ? { reference: { equals: args.reference } } : null
    if (!where) return null
    // Enforce collection access as the customer (owner check happens in Payload).
    const { docs } = await payload.find({ collection: 'orders', where, limit: 1, depth: 0, overrideAccess: false, user: { ...customer, collection: 'customers' } })
    order = (docs[0] as Order | undefined) ?? null
    via = 'customer'
  }
  if (!order) return null

  const [{ docs: items }, { docs: payments }] = await Promise.all([
    payload.find({ collection: 'order-items', where: { order: { equals: order.id } }, limit: 200, depth: 0, overrideAccess: true }),
    payload.find({ collection: 'payments', where: { order: { equals: order.id } }, limit: 20, depth: 0, overrideAccess: true, sort: '-createdAt' }),
  ])
  const { staffNotes: _s, ...publicOrder } = order
  return {
    order: publicOrder,
    items: items as OrderItem[],
    payments: (payments as Payment[]).map(({ id, provider, status, amountMinor, createdAt }) => ({ id, provider, status, amountMinor, createdAt })),
    via,
  }
}
