import type { PayloadRequest } from 'payload'

import { execute, sql } from '@/lib/db/sql'

/**
 * Inventory operations use single conditional UPDATE statements so that two
 * concurrent checkouts can never both reserve the last unit. Call inside a
 * Payload transaction (req.transactionID) so a failure rolls everything back.
 */

export type StockLine = { productId: number; variantId?: number | null; quantity: number }

export class InsufficientStockError extends Error {
  constructor(public line: StockLine) {
    super('Insufficient stock')
  }
}

const table = (line: { variantId?: number | null }) => (line.variantId ? sql.raw('product_variants') : sql.raw('products'))
const idOf = (line: StockLine) => line.variantId ?? line.productId
/** Payload maps number fields to PostgreSQL `numeric`, which the driver returns as strings. */
const num = (v: unknown): number => (v == null ? 0 : Number(v))

/** Reserve stock for an order line. Untracked items succeed without change. */
export async function reserveLine(req: PayloadRequest, line: StockLine): Promise<{ tracked: boolean }> {
  if (!Number.isInteger(line.quantity) || line.quantity < 1) throw new Error('Invalid quantity')
  const rows = await execute<{ id: number; track_inventory: boolean }>(
    req.payload,
    sql`UPDATE ${table(line)}
        SET reserved_quantity = COALESCE(reserved_quantity, 0) + ${line.quantity}
        WHERE id = ${idOf(line)}
          AND track_inventory = true
          AND COALESCE(stock_quantity, 0) - COALESCE(reserved_quantity, 0) >= ${line.quantity}
        RETURNING id, track_inventory`,
    req,
  )
  if (rows.length === 1) return { tracked: true }

  // Either untracked (fine) or insufficient stock (fail).
  const check = await execute<{ track_inventory: boolean }>(
    req.payload,
    sql`SELECT track_inventory FROM ${table(line)} WHERE id = ${idOf(line)}`,
    req,
  )
  if (check.length === 1 && check[0].track_inventory === false) return { tracked: false }
  throw new InsufficientStockError(line)
}

/** Convert a reservation into a stock deduction (goods leave the warehouse). */
export async function commitLine(req: PayloadRequest, line: StockLine): Promise<number | null> {
  const rows = await execute<{ stock_quantity: number }>(
    req.payload,
    sql`UPDATE ${table(line)}
        SET stock_quantity = COALESCE(stock_quantity, 0) - ${line.quantity},
            reserved_quantity = GREATEST(COALESCE(reserved_quantity, 0) - ${line.quantity}, 0)
        WHERE id = ${idOf(line)} AND track_inventory = true
        RETURNING stock_quantity`,
    req,
  )
  return rows[0] ? num(rows[0].stock_quantity) : null
}

export async function releaseLine(req: PayloadRequest, line: StockLine): Promise<void> {
  await execute(
    req.payload,
    sql`UPDATE ${table(line)}
        SET reserved_quantity = GREATEST(COALESCE(reserved_quantity, 0) - ${line.quantity}, 0)
        WHERE id = ${idOf(line)} AND track_inventory = true`,
    req,
  )
}

/** Apply a signed stock change (received goods, damage, manual count correction). */
export async function adjustStock(req: PayloadRequest, line: { productId: number; variantId?: number | null }, change: number) {
  const rows = await execute<{ stock_quantity: number }>(
    req.payload,
    sql`UPDATE ${table(line)}
        SET stock_quantity = COALESCE(stock_quantity, 0) + ${change}
        WHERE id = ${line.variantId ?? line.productId}
          AND COALESCE(stock_quantity, 0) + ${change} >= 0
        RETURNING stock_quantity`,
    req,
  )
  if (rows.length !== 1) throw new Error('Stock cannot become negative')
  return num(rows[0].stock_quantity)
}

/** Live stock figures straight from the main table (bypassing draft versions). */
export async function readStock(req: PayloadRequest, line: { productId: number; variantId?: number | null }) {
  const rows = await execute<{ stock_quantity: number; reserved_quantity: number }>(
    req.payload,
    sql`SELECT stock_quantity, reserved_quantity FROM ${table(line)} WHERE id = ${line.variantId ?? line.productId}`,
    req,
  )
  return rows[0] ? { stockQuantity: num(rows[0].stock_quantity), reservedQuantity: num(rows[0].reserved_quantity) } : null
}

type MovementDoc = {
  id: number
  product: number | { id: number }
  variant?: number | { id: number } | null
  quantityChange: number
  reason: string
}

const relId = (v: number | { id: number } | null | undefined) => (v == null ? null : typeof v === 'object' ? v.id : v)

/** Hook target for staff-entered movements (received / adjustment / damage / return). */
export async function applyManualAdjustment(req: PayloadRequest, doc: MovementDoc) {
  if (!['received', 'adjustment', 'damage', 'return'].includes(doc.reason)) {
    throw new Error('Sale and reservation movements are created automatically by orders.')
  }
  const change = doc.reason === 'damage' ? -Math.abs(doc.quantityChange) : doc.quantityChange
  const stockAfter = await adjustStock(req, { productId: relId(doc.product)!, variantId: relId(doc.variant) }, change)
  await req.payload.update({
    collection: 'inventory-movements',
    id: doc.id,
    data: { stockAfter, actorEmail: (req.user as { email?: string } | null)?.email ?? 'system' },
    req,
    overrideAccess: true,
    context: { systemMovement: true },
  })
}

/** Record a system movement (reservation, release, sale). */
export async function recordMovement(
  req: PayloadRequest,
  data: { product: number; variant?: number | null; quantityChange: number; reason: 'sale' | 'reservation' | 'release'; order: number; stockAfter?: number | null },
) {
  await req.payload.create({
    collection: 'inventory-movements',
    data: { ...data, variant: data.variant ?? undefined, stockAfter: data.stockAfter ?? undefined, actorEmail: 'system' },
    req,
    overrideAccess: true,
    context: { systemMovement: true },
  })
}

/** Release reservations for an order (cancellation / payment expiry). Idempotent per reservation. */
export async function releaseOrderReservations(req: PayloadRequest, orderId: number) {
  const { docs } = await req.payload.find({
    collection: 'inventory-reservations',
    where: { and: [{ order: { equals: orderId } }, { status: { equals: 'active' } }] },
    limit: 500,
    depth: 0,
    req,
    overrideAccess: true,
  })
  for (const r of docs) {
    const line = { productId: relId(r.product)!, variantId: relId(r.variant), quantity: r.quantity }
    await releaseLine(req, line)
    await req.payload.update({ collection: 'inventory-reservations', id: r.id, data: { status: 'released' }, req, overrideAccess: true })
    await recordMovement(req, { product: line.productId, variant: line.variantId, quantityChange: r.quantity, reason: 'release', order: orderId })
  }
  return docs.length
}

/** Deduct stock for an order's reservations (dispatch / pickup). Idempotent per reservation. */
export async function commitOrderReservations(req: PayloadRequest, orderId: number) {
  const { docs } = await req.payload.find({
    collection: 'inventory-reservations',
    where: { and: [{ order: { equals: orderId } }, { status: { equals: 'active' } }] },
    limit: 500,
    depth: 0,
    req,
    overrideAccess: true,
  })
  for (const r of docs) {
    const line = { productId: relId(r.product)!, variantId: relId(r.variant), quantity: r.quantity }
    const stockAfter = await commitLine(req, line)
    await req.payload.update({ collection: 'inventory-reservations', id: r.id, data: { status: 'committed' }, req, overrideAccess: true })
    await recordMovement(req, { product: line.productId, variant: line.variantId, quantityChange: -r.quantity, reason: 'sale', order: orderId, stockAfter })
  }
  return docs.length
}

/**
 * Cancel unpaid online-payment orders whose reservation window has passed.
 * Bank transfer/COD orders are not auto-cancelled – staff follow up manually.
 */
export async function releaseExpiredReservations(req: PayloadRequest, now = new Date()) {
  const { docs } = await req.payload.find({
    collection: 'inventory-reservations',
    where: { and: [{ status: { equals: 'active' } }, { expiresAt: { less_than: now.toISOString() } }] },
    limit: 200,
    depth: 0,
    req,
    overrideAccess: true,
  })
  const orderIds = [...new Set(docs.map((d) => relId(d.order as never)!))]
  let cancelled = 0
  for (const id of orderIds) {
    const order = await req.payload.findByID({ collection: 'orders', id, depth: 0, req, overrideAccess: true })
    if (order.paymentStatus === 'paid') continue
    await req.payload.update({
      collection: 'orders',
      id,
      data: { status: 'cancelled', fulfilmentStatus: 'cancelled', staffNotes: `${order.staffNotes ?? ''}\nAuto-cancelled: payment not received before reservation expiry.`.trim() },
      req,
      overrideAccess: true,
    })
    cancelled++
  }
  return { cancelled }
}
