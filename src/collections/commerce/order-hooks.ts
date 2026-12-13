import type { CollectionAfterChangeHook } from 'payload'

import { commitsStock, releasesStock, type OrderStatus } from '@/lib/commerce/order-status'

/**
 * Side effects of order status changes: stock commit/release and customer email.
 * Runs inside the same request/transaction as the status update.
 */
export const onOrderStatusChange: CollectionAfterChangeHook = async ({ doc, previousDoc, operation, req }) => {
  if (operation !== 'update' || doc.status === previousDoc?.status) return doc
  const status = doc.status as OrderStatus
  const { commitOrderReservations, releaseOrderReservations } = await import('@/lib/inventory/server')

  if (commitsStock(status) && !doc.stockCommittedAt) {
    await commitOrderReservations(req, doc.id)
    await req.payload.update({
      collection: 'orders',
      id: doc.id,
      data: { stockCommittedAt: new Date().toISOString() },
      req,
      overrideAccess: true,
      context: { skipAudit: true },
    })
  }
  if (releasesStock(status) && !doc.stockReleasedAt && !doc.stockCommittedAt) {
    await releaseOrderReservations(req, doc.id)
    await req.payload.update({
      collection: 'orders',
      id: doc.id,
      data: { stockReleasedAt: new Date().toISOString() },
      req,
      overrideAccess: true,
      context: { skipAudit: true },
    })
  }

  if (!req.context?.skipNotifications) {
    const { notifyOrderStatus } = await import('@/lib/notifications/server')
    await notifyOrderStatus(req, doc).catch((err) => req.payload.logger.error({ err, msg: 'Order status email failed' }))
  }
  return doc
}
