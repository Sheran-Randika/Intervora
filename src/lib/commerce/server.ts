import { createHash, randomBytes } from 'node:crypto'

import { commitTransaction, createLocalReq, initTransaction, killTransaction, type Payload, type PayloadRequest } from 'payload'

import type { Where } from 'payload'

import { execute, sql } from '@/lib/db/sql'
import { env, integrations } from '@/lib/env'
import { InsufficientStockError, recordMovement, reserveLine } from '@/lib/inventory/server'
import { formatLKR, multiply, percentageOf, type Minor } from '@/lib/money'
import { pricingUnitInfo, type PricingUnit } from '@/lib/pricing/units'
import { districtLabel, provinceForDistrict, type District } from '@/lib/localisation/sri-lanka'
import type { Cart, Customer, Discount, Media, PricingTier, Product, ProductVariant, TradeAccount } from '@/payload-types'
import { calculateTotals, type DeliveryQuote, type DiscountRule, type PricedLine, type TotalsResult } from './totals'
import type { PaymentMethod } from './order-status'

/**
 * Server-authoritative cart and checkout. Every price, stock figure, discount
 * and delivery fee is read from the database here; nothing the browser sends
 * is trusted except product ids and integer quantities.
 *
 * Not marked `server-only` so integration tests can exercise it, but it is
 * only ever imported by server actions and route handlers.
 */

export const CART_COOKIE = 'cart_token'
export const CART_COUNT_COOKIE = 'cart-count'
export const MAX_LINE_QUANTITY = 100_000
export const MAX_CART_LINES = 60

export type CartIdentity = { customerId?: number | null; guestToken?: string | null }

export const hashToken = (token: string) => createHash('sha256').update(token).digest('hex')
export const newGuestToken = () => randomBytes(32).toString('base64url')

const relId = (v: unknown): number | null => (v == null ? null : typeof v === 'object' ? ((v as { id: number }).id ?? null) : Number(v))
const num = (v: unknown) => (v == null ? 0 : Number(v))

// ---------------------------------------------------------------------------
// Cart persistence
// ---------------------------------------------------------------------------

export async function findCart(payload: Payload, identity: CartIdentity, req?: Partial<PayloadRequest>): Promise<Cart | null> {
  const where: Where | null = identity.customerId
    ? { customer: { equals: identity.customerId } }
    : identity.guestToken
      ? { guestTokenHash: { equals: hashToken(identity.guestToken) } }
      : null
  if (!where) return null
  const { docs } = await payload.find({ collection: 'carts', where, limit: 1, depth: 0, overrideAccess: true, req })
  return (docs[0] as Cart | undefined) ?? null
}

async function ensureCart(payload: Payload, identity: CartIdentity): Promise<Cart> {
  const existing = await findCart(payload, identity)
  if (existing) return existing
  if (!identity.customerId && !identity.guestToken) throw new Error('No cart identity')
  return (await payload.create({
    collection: 'carts',
    data: identity.customerId
      ? { customer: identity.customerId, items: [], lastActiveAt: new Date().toISOString() }
      : { guestTokenHash: hashToken(identity.guestToken!), items: [], lastActiveAt: new Date().toISOString() },
    overrideAccess: true,
  })) as Cart
}

type CartItem = { product: number; variant?: number | null; quantity: number }

function itemsOf(cart: Cart | null): CartItem[] {
  return (cart?.items ?? []).map((i) => ({ product: relId(i.product)!, variant: relId(i.variant), quantity: num(i.quantity) }))
}

async function saveItems(payload: Payload, cart: Cart, items: CartItem[], extra: Partial<Cart> = {}) {
  return (await payload.update({
    collection: 'carts',
    id: cart.id,
    data: { items: items.map((i) => ({ product: i.product, variant: i.variant ?? undefined, quantity: i.quantity })), lastActiveAt: new Date().toISOString(), ...extra },
    overrideAccess: true,
    depth: 0,
  })) as Cart
}

export class CartError extends Error {}

function assertQuantity(q: number) {
  if (!Number.isInteger(q) || q < 1 || q > MAX_LINE_QUANTITY) throw new CartError('Enter a whole-number quantity.')
}

/** Validates the product/variant pair is purchasable before it enters a cart. */
async function assertPurchasable(payload: Payload, productId: number, variantId?: number | null) {
  const product = await payload
    .findByID({ collection: 'products', id: productId, depth: 0, overrideAccess: true })
    .catch(() => null)
  if (!product || (product as Product)._status !== 'published') throw new CartError('This product is no longer available.')
  const p = product as Product
  if (!isPurchasableMode(p.sellingMode)) throw new CartError('This product is sold by quotation. Please request a quote.')
  if (variantId) {
    const v = (await payload.findByID({ collection: 'product-variants', id: variantId, depth: 0, overrideAccess: true }).catch(() => null)) as ProductVariant | null
    if (!v || relId(v.product) !== productId || v.active === false) throw new CartError('This option is no longer available.')
    if ((v.priceMinor ?? p.priceMinor) == null) throw new CartError('This option is sold by quotation.')
  } else if (p.priceMinor == null) {
    throw new CartError('This product is sold by quotation.')
  }
}

export const isPurchasableMode = (mode?: string | null) => mode === 'retail' || mode === 'bulk-quote'

export async function addToCart(payload: Payload, identity: CartIdentity, input: { productId: number; variantId?: number | null; quantity: number }) {
  assertQuantity(input.quantity)
  await assertPurchasable(payload, input.productId, input.variantId)
  const cart = await ensureCart(payload, identity)
  const items = itemsOf(cart)
  const match = items.find((i) => i.product === input.productId && (i.variant ?? null) === (input.variantId ?? null))
  if (match) {
    match.quantity = Math.min(match.quantity + input.quantity, MAX_LINE_QUANTITY)
  } else {
    if (items.length >= MAX_CART_LINES) throw new CartError('Your cart is full. For large orders please request a bulk quotation.')
    items.push({ product: input.productId, variant: input.variantId ?? null, quantity: input.quantity })
  }
  return saveItems(payload, cart, items)
}

export async function setCartQuantity(payload: Payload, identity: CartIdentity, input: { index: number; quantity: number }) {
  const cart = await findCart(payload, identity)
  if (!cart) throw new CartError('Your cart is empty.')
  const items = itemsOf(cart)
  if (!items[input.index]) throw new CartError('That item is no longer in your cart.')
  if (input.quantity === 0) items.splice(input.index, 1)
  else {
    assertQuantity(input.quantity)
    items[input.index].quantity = input.quantity
  }
  return saveItems(payload, cart, items)
}

export async function setDiscountCode(payload: Payload, identity: CartIdentity, code: string | null) {
  const cart = await ensureCart(payload, identity)
  return saveItems(payload, cart, itemsOf(cart), { discountCode: code ? code.trim().toUpperCase().slice(0, 40) : '' })
}

/** On sign-in: fold the guest cart into the customer's cart and delete it. */
export async function mergeGuestCart(payload: Payload, customerId: number, guestToken: string | null | undefined) {
  if (!guestToken) return
  const guest = await findCart(payload, { guestToken })
  if (!guest || !(guest.items ?? []).length) return
  const own = await ensureCart(payload, { customerId })
  const items = itemsOf(own)
  for (const g of itemsOf(guest)) {
    const match = items.find((i) => i.product === g.product && (i.variant ?? null) === (g.variant ?? null))
    if (match) match.quantity = Math.min(Math.max(match.quantity, g.quantity), MAX_LINE_QUANTITY)
    else if (items.length < MAX_CART_LINES) items.push(g)
  }
  await saveItems(payload, own, items, { discountCode: own.discountCode || guest.discountCode })
  await payload.delete({ collection: 'carts', id: guest.id, overrideAccess: true })
}

export async function cartCount(payload: Payload, identity: CartIdentity) {
  return itemsOf(await findCart(payload, identity)).length
}

// ---------------------------------------------------------------------------
// Pricing
// ---------------------------------------------------------------------------

type TradeContext = { isTrade: boolean; tier: PricingTier | null }

export async function tradeContextFor(payload: Payload, customerId?: number | null, req?: Partial<PayloadRequest>): Promise<TradeContext> {
  if (!customerId) return { isTrade: false, tier: null }
  const customer = (await payload.findByID({ collection: 'customers', id: customerId, depth: 0, overrideAccess: true, req }).catch(() => null)) as Customer | null
  if (!customer || !(customer.roles ?? []).includes('trade-customer')) return { isTrade: false, tier: null }
  const accountId = relId(customer.tradeAccount)
  if (!accountId) return { isTrade: false, tier: null }
  const account = (await payload.findByID({ collection: 'trade-accounts', id: accountId, depth: 1, overrideAccess: true, req }).catch(() => null)) as TradeAccount | null
  if (!account || account.status !== 'approved') return { isTrade: false, tier: null }
  const tier = account.pricingTier && typeof account.pricingTier === 'object' ? (account.pricingTier as PricingTier) : null
  return { isTrade: true, tier }
}

function tradeUnitPrice(product: Product, baseMinor: Minor, tier: PricingTier | null): Minor {
  if (!tier) return baseMinor
  const override = (product.tradePrices ?? []).find((t) => relId(t.tier) === tier.id)
  if (override?.priceMinor != null) return Math.min(num(override.priceMinor), baseMinor)
  const categoryIds = (product.categories ?? []).map(relId)
  const categoryBps = (tier.categoryDiscounts ?? []).filter((c) => categoryIds.includes(relId(c.category))).map((c) => num(c.discountBps))
  const bps = categoryBps.length ? Math.max(...categoryBps) : num(tier.defaultDiscountBps)
  return bps > 0 ? baseMinor - percentageOf(baseMinor, bps) : baseMinor
}

const activeSale = (p: { salePriceMinor?: number | null; saleEndsAt?: string | null }, now: Date) =>
  p.salePriceMinor == null || (p.saleEndsAt && new Date(p.saleEndsAt) < now) ? null : num(p.salePriceMinor)

export type CartLineView = PricedLine & {
  index: number
  slug: string
  variantTitle?: string | null
  image?: { url: string; alt: string } | null
  pricingUnit: PricingUnit
  unitLabel: string
  purchasable: boolean
  lineTotalMinor: Minor
  discountMinor: Minor
}

export type DeliveryOption = DeliveryQuote & { zoneId?: number | null; estimatedDays?: string | null; codAvailable: boolean; codMaxOrderMinor?: number | null }

export type PricedCart = {
  lines: CartLineView[]
  totals: TotalsResult
  isTrade: boolean
  discountCode?: string | null
  /** Lines that were dropped because the product was unpublished or deleted. */
  removed: number
}

/** Prices raw cart items from the database. `req` binds reads to an open transaction. */
export async function priceItems(
  payload: Payload,
  items: CartItem[],
  opts: { customerId?: number | null; discountCode?: string | null; delivery?: DeliveryQuote | null; req?: Partial<PayloadRequest>; now?: Date },
): Promise<PricedCart> {
  const now = opts.now ?? new Date()
  const req = opts.req
  const trade = await tradeContextFor(payload, opts.customerId, req)
  const productIds = [...new Set(items.map((i) => i.product))]
  const variantIds = [...new Set(items.map((i) => i.variant).filter((v): v is number => Boolean(v)))]

  const [{ docs: products }, { docs: variants }] = await Promise.all([
    productIds.length
      ? payload.find({ collection: 'products', where: { and: [{ id: { in: productIds } }, { _status: { equals: 'published' } }] }, limit: productIds.length, depth: 1, overrideAccess: true, req })
      : Promise.resolve({ docs: [] as Product[] }),
    variantIds.length
      ? payload.find({ collection: 'product-variants', where: { id: { in: variantIds } }, limit: variantIds.length, depth: 0, overrideAccess: true, req })
      : Promise.resolve({ docs: [] as ProductVariant[] }),
  ])
  const productMap = new Map((products as Product[]).map((p) => [p.id, p]))
  const variantMap = new Map((variants as ProductVariant[]).map((v) => [v.id, v]))

  // Live stock straight from the main tables (product saves keep drafts separate).
  const stock = new Map<string, number | null>()
  for (const id of productIds) {
    const rows = await execute<{ track_inventory: boolean; stock_quantity: unknown; reserved_quantity: unknown }>(
      payload,
      sql`SELECT track_inventory, stock_quantity, reserved_quantity FROM products WHERE id = ${id}`,
      req,
    )
    if (rows[0]) stock.set(`p${id}`, rows[0].track_inventory ? num(rows[0].stock_quantity) - num(rows[0].reserved_quantity) : null)
  }
  for (const id of variantIds) {
    const rows = await execute<{ track_inventory: boolean; stock_quantity: unknown; reserved_quantity: unknown }>(
      payload,
      sql`SELECT track_inventory, stock_quantity, reserved_quantity FROM product_variants WHERE id = ${id}`,
      req,
    )
    if (rows[0]) stock.set(`v${id}`, rows[0].track_inventory ? num(rows[0].stock_quantity) - num(rows[0].reserved_quantity) : null)
  }

  let removed = 0
  const views: Omit<CartLineView, 'lineTotalMinor' | 'discountMinor'>[] = []
  items.forEach((item, index) => {
    const p = productMap.get(item.product)
    const v = item.variant ? variantMap.get(item.variant) : null
    if (!p || (item.variant && (!v || v.active === false || relId(v.product) !== p.id))) {
      removed++
      return
    }
    const base = num(v?.priceMinor ?? p.priceMinor)
    const purchasable = isPurchasableMode(p.sellingMode) && (v?.priceMinor ?? p.priceMinor) != null
    const sale = v ? (activeSale(v as never, now) ?? (v.priceMinor == null ? activeSale(p, now) : null)) : activeSale(p, now)
    const retailUnit = sale != null ? Math.min(sale, base) : base
    const unit = trade.isTrade ? Math.min(retailUnit, tradeUnitPrice(p, base, trade.tier)) : retailUnit
    const image = ((v?.images?.[0] ?? p.images?.[0]) as Media | number | undefined) ?? null
    const imageView = image && typeof image === 'object' && image.url ? { url: image.sizes?.thumbnail?.url ?? image.url, alt: image.alt ?? '' } : null
    const available = v ? (stock.get(`v${v.id}`) ?? null) : (stock.get(`p${p.id}`) ?? null)
    views.push({
      index,
      key: `${p.id}:${v?.id ?? 0}`,
      productId: p.id,
      variantId: v?.id ?? null,
      title: p.title,
      variantTitle: v?.title ?? null,
      sku: v?.sku ?? p.sku,
      slug: p.slug ?? '',
      image: imageView,
      quantity: item.quantity,
      unitPriceMinor: unit,
      listUnitPriceMinor: base,
      categoryIds: (p.categories ?? []).map(relId).filter((c): c is number => c != null),
      available: purchasable ? available : 0,
      minOrderQuantity: Math.max(1, num(p.minOrderQuantity) || 1),
      deliverable: p.deliveryRestriction !== 'pickup-only',
      pricingUnit: p.pricingUnit as PricingUnit,
      unitLabel: pricingUnitInfo((p.saleUnit ?? p.pricingUnit) as PricingUnit)?.short ?? 'piece',
      purchasable,
    })
  })

  const code = opts.discountCode?.trim().toUpperCase() || null
  let rule: DiscountRule | null = null
  if (code) {
    const { docs } = await payload.find({ collection: 'discounts', where: { code: { equals: code } }, limit: 1, depth: 0, overrideAccess: true, req })
    const d = docs[0] as Discount | undefined
    if (d) {
      rule = {
        code: d.code,
        type: d.type as 'percentage' | 'fixed',
        value: d.type === 'percentage' ? num(d.percentageBps) : num(d.amountMinor),
        minimumSubtotalMinor: d.minimumSubtotalMinor,
        maximumDiscountMinor: d.maximumDiscountMinor,
        appliesToCategoryIds: (d.appliesToCategories ?? []).map(relId).filter((c): c is number => c != null),
        active: Boolean(d.active),
        startsAt: d.startsAt,
        endsAt: d.endsAt,
        usageLimit: d.usageLimit,
        usageCount: d.usageCount,
        tradeOnly: d.tradeOnly,
      }
    }
  }

  const business = (await payload.findGlobal({ slug: 'business-settings', depth: 0, overrideAccess: true, req })) as { taxRateBps?: number | null; pricesIncludeTax?: boolean | null }
  const totals = calculateTotals({
    lines: views,
    discount: rule,
    discountCode: code,
    delivery: opts.delivery ?? null,
    taxRateBps: num(business.taxRateBps),
    taxInclusive: business.pricesIncludeTax !== false,
    isTrade: trade.isTrade,
    now,
  })
  const byKey = new Map(totals.lines.map((l) => [l.key, l]))
  const lines = views.map((v) => ({ ...v, lineTotalMinor: byKey.get(v.key)?.lineTotalMinor ?? multiply(v.unitPriceMinor, v.quantity), discountMinor: byKey.get(v.key)?.discountMinor ?? 0 }))
  for (const l of lines) if (!l.purchasable) totals.issues.push({ key: l.key, code: 'out-of-stock', message: `${l.title} is now sold by quotation only.` })

  return { lines, totals, isTrade: trade.isTrade, discountCode: code, removed }
}

export async function priceCart(payload: Payload, identity: CartIdentity, opts: { delivery?: DeliveryQuote | null } = {}) {
  const cart = await findCart(payload, identity)
  return priceItems(payload, itemsOf(cart), { customerId: identity.customerId, discountCode: cart?.discountCode, delivery: opts.delivery })
}

// ---------------------------------------------------------------------------
// Delivery and payment options
// ---------------------------------------------------------------------------

export async function deliveryOptionFor(payload: Payload, district: string | null | undefined, subtotalMinor: Minor, req?: Partial<PayloadRequest>): Promise<DeliveryOption> {
  if (!district) return { method: 'delivery', feeMinor: 0, label: 'Delivery', available: false, reason: 'Choose a district to see delivery options.', codAvailable: false }
  const { docs } = await payload.find({
    collection: 'delivery-zones',
    where: { and: [{ active: { equals: true } }, { districts: { contains: district } }] },
    limit: 1,
    depth: 0,
    overrideAccess: true,
    req,
  })
  const zone = docs[0]
  if (!zone) {
    const settings = (await payload.findGlobal({ slug: 'delivery-settings', depth: 0, overrideAccess: true, req })) as { deliverOutsideZones?: boolean | null }
    return settings.deliverOutsideZones
      ? { method: 'delivery', feeMinor: 0, label: `Delivery to ${districtLabel(district)} – fee confirmed before dispatch`, available: true, codAvailable: false, zoneId: null }
      : { method: 'delivery', feeMinor: 0, label: 'Delivery', available: false, reason: `We do not currently deliver to ${districtLabel(district)}. Choose store pickup or contact us.`, codAvailable: false }
  }
  const free = zone.freeAboveMinor != null && subtotalMinor >= num(zone.freeAboveMinor)
  return {
    method: 'delivery',
    feeMinor: free ? 0 : num(zone.feeMinor),
    label: free ? `${zone.name} – free delivery` : `${zone.name} – ${formatLKR(num(zone.feeMinor))}`,
    available: true,
    zoneId: zone.id,
    estimatedDays: zone.estimatedDays,
    codAvailable: Boolean(zone.codAvailable),
    codMaxOrderMinor: zone.codMaxOrderMinor ?? null,
  }
}

export async function pickupOption(payload: Payload, req?: Partial<PayloadRequest>): Promise<DeliveryOption> {
  const s = (await payload.findGlobal({ slug: 'delivery-settings', depth: 0, overrideAccess: true, req })) as { pickupEnabled?: boolean | null }
  return { method: 'pickup', feeMinor: 0, label: 'Store pickup – free', available: s.pickupEnabled !== false, reason: s.pickupEnabled === false ? 'Store pickup is not available.' : undefined, codAvailable: false }
}

export type PaymentOption = { method: PaymentMethod; label: string; description: string; available: boolean; reason?: string }

export async function paymentOptions(payload: Payload, ctx: { fulfilment: DeliveryOption; totalMinor: Minor; req?: Partial<PayloadRequest> }): Promise<PaymentOption[]> {
  const s = (await payload.findGlobal({ slug: 'payment-settings', depth: 0, overrideAccess: true, req: ctx.req })) as {
    bankTransferEnabled?: boolean | null
    codEnabled?: boolean | null
    payAtPickupEnabled?: boolean | null
    payhereEnabled?: boolean | null
  }
  const isPickup = ctx.fulfilment.method === 'pickup'
  const codLimitOk = ctx.fulfilment.codMaxOrderMinor == null || ctx.totalMinor <= ctx.fulfilment.codMaxOrderMinor
  const options: PaymentOption[] = [
    {
      method: 'payhere',
      label: 'Card or online payment',
      description: 'Pay securely with Visa, Mastercard, Amex or online banking via PayHere.',
      available: Boolean(s.payhereEnabled) && integrations.payhere(),
    },
    {
      method: 'bank-transfer',
      label: 'Bank transfer',
      description: 'Transfer to our bank account using your order reference. We confirm your order once payment is received.',
      available: s.bankTransferEnabled !== false,
    },
    {
      method: 'cod',
      label: 'Cash on delivery',
      description: 'Pay the driver on delivery.',
      available: Boolean(s.codEnabled) && !isPickup && ctx.fulfilment.codAvailable && codLimitOk,
      reason: isPickup ? 'Not available for pickup' : !codLimitOk ? 'Order total exceeds the cash on delivery limit' : !ctx.fulfilment.codAvailable ? 'Not available in your area' : undefined,
    },
    {
      method: 'pay-at-pickup',
      label: 'Pay at pickup',
      description: 'Pay by cash or card when you collect your order.',
      available: s.payAtPickupEnabled !== false && isPickup,
      reason: !isPickup ? 'Only for store pickup' : undefined,
    },
  ]
  // Options switched off entirely in settings or without credentials are hidden, not shown disabled.
  return options.filter((o) => {
    if (o.method === 'payhere') return o.available
    if (o.method === 'bank-transfer') return o.available
    if (o.method === 'cod') return Boolean(s.codEnabled)
    return s.payAtPickupEnabled !== false
  })
}

// ---------------------------------------------------------------------------
// Checkout
// ---------------------------------------------------------------------------

export type AddressData = { fullName: string; phone: string; line1: string; line2?: string; city: string; district: District; postalCode?: string }

const withProvince = (a?: AddressData) => (a ? { ...a, province: provinceForDistrict(a.district) } : undefined)

export type PlaceOrderInput = {
  contact: { name: string; email: string; phone: string; companyName?: string }
  fulfilmentMethod: 'delivery' | 'pickup'
  shippingAddress?: AddressData
  billingSameAsShipping: boolean
  billingAddress?: AddressData
  paymentMethod: PaymentMethod
  customerNotes?: string
}

export class CheckoutError extends Error {
  constructor(
    message: string,
    public code: 'empty' | 'stock' | 'issues' | 'delivery' | 'payment' | 'discount' | 'unknown' = 'unknown',
    public details?: string[],
  ) {
    super(message)
  }
}

export type PlacedOrder = { id: number; reference: string; totalMinor: Minor; paymentMethod: PaymentMethod; email: string }

/**
 * Creates an order from the caller's cart in one database transaction:
 * re-prices every line, validates delivery/payment, reserves stock with
 * conditional updates, writes immutable item snapshots, consumes the discount
 * and empties the cart. Any failure rolls the whole thing back.
 */
export async function placeOrder(payload: Payload, identity: CartIdentity, input: PlaceOrderInput): Promise<PlacedOrder> {
  const cart = await findCart(payload, identity)
  const items = itemsOf(cart)
  if (!cart || !items.length) throw new CheckoutError('Your cart is empty.', 'empty')

  const req = await createLocalReq({}, payload)
  const shouldCommit = await initTransaction(req)
  try {
    // 1. Price from the database inside the transaction.
    const preliminary = await priceItems(payload, items, { customerId: identity.customerId, discountCode: cart.discountCode, req })
    if (preliminary.removed) throw new CheckoutError('Some items in your cart are no longer available. Please review your cart.', 'issues')

    const fulfilment =
      input.fulfilmentMethod === 'pickup'
        ? await pickupOption(payload, req)
        : await deliveryOptionFor(payload, input.shippingAddress?.district, preliminary.totals.subtotalMinor - preliminary.totals.discountMinor, req)
    if (!fulfilment.available) throw new CheckoutError(fulfilment.reason ?? 'This delivery option is not available.', 'delivery')

    const priced = await priceItems(payload, items, { customerId: identity.customerId, discountCode: cart.discountCode, delivery: fulfilment, req })
    const { totals } = priced
    if (totals.issues.length) throw new CheckoutError('Please review your cart before placing the order.', 'issues', totals.issues.map((i) => i.message))
    if (cart.discountCode && totals.discountError) throw new CheckoutError(totals.discountError, 'discount')

    const payments = await paymentOptions(payload, { fulfilment, totalMinor: totals.totalMinor, req })
    const chosen = payments.find((p) => p.method === input.paymentMethod)
    if (!chosen?.available) throw new CheckoutError('The selected payment method is not available for this order.', 'payment')

    // 2. Order header.
    const isOnline = input.paymentMethod === 'payhere'
    const order = await payload.create({
      collection: 'orders',
      data: {
        status: input.paymentMethod === 'cod' || input.paymentMethod === 'pay-at-pickup' ? 'processing' : 'pending-payment',
        paymentStatus: 'unpaid',
        fulfilmentStatus: 'unfulfilled',
        subtotalMinor: totals.subtotalMinor,
        discountMinor: totals.discountMinor,
        deliveryMinor: totals.deliveryMinor,
        taxMinor: totals.taxMinor,
        totalMinor: totals.totalMinor,
        discountCode: totals.discountCode ?? undefined,
        currency: 'LKR',
        customerNotes: input.customerNotes,
        customer: identity.customerId ?? undefined,
        isTrade: priced.isTrade,
        contact: input.contact,
        fulfilmentMethod: input.fulfilmentMethod,
        deliveryZone: fulfilment.zoneId ?? undefined,
        shippingAddress: input.fulfilmentMethod === 'delivery' ? withProvince(input.shippingAddress) : undefined,
        billingAddress: withProvince(input.billingSameAsShipping ? input.shippingAddress : input.billingAddress),
        paymentMethod: input.paymentMethod,
        statusHistory: [{ status: 'created', at: new Date().toISOString(), by: identity.customerId ? `customer:${identity.customerId}` : 'guest' }],
      },
      req,
      overrideAccess: true,
      context: { skipNotifications: true },
    })

    // 3. Immutable line snapshots + stock reservations.
    const expiresAt = isOnline ? new Date(Date.now() + env().INVENTORY_RESERVATION_MINUTES * 60_000).toISOString() : undefined
    for (const line of priced.lines) {
      await payload.create({
        collection: 'order-items',
        data: {
          order: order.id,
          customer: identity.customerId ?? undefined,
          product: Number(line.productId),
          variant: line.variantId ? Number(line.variantId) : undefined,
          title: line.title,
          variantTitle: line.variantTitle ?? undefined,
          sku: line.sku,
          pricingUnit: line.pricingUnit,
          quantity: line.quantity,
          listUnitPriceMinor: line.listUnitPriceMinor,
          unitPriceMinor: line.unitPriceMinor,
          discountMinor: line.discountMinor,
          lineTotalMinor: line.lineTotalMinor,
        },
        req,
        overrideAccess: true,
      })
      const stockLine = { productId: Number(line.productId), variantId: line.variantId ? Number(line.variantId) : null, quantity: line.quantity }
      const { tracked } = await reserveLine(req, stockLine)
      if (tracked) {
        await payload.create({
          collection: 'inventory-reservations',
          data: { order: order.id, product: stockLine.productId, variant: stockLine.variantId ?? undefined, quantity: line.quantity, status: 'active', expiresAt },
          req,
          overrideAccess: true,
        })
        await recordMovement(req, { product: stockLine.productId, variant: stockLine.variantId, quantityChange: -line.quantity, reason: 'reservation', order: order.id })
      }
    }

    // 4. Consume the discount atomically against its usage limit.
    if (totals.discountCode && totals.discountMinor > 0) {
      const rows = await execute(
        payload,
        sql`UPDATE discounts SET usage_count = COALESCE(usage_count, 0) + 1
            WHERE code = ${totals.discountCode} AND (usage_limit IS NULL OR COALESCE(usage_count, 0) < usage_limit)
            RETURNING id`,
        req,
      )
      if (rows.length !== 1) throw new CheckoutError('This discount code has reached its usage limit.', 'discount')
    }

    // 5. Empty the cart.
    await payload.update({ collection: 'carts', id: cart.id, data: { items: [], discountCode: '' }, req, overrideAccess: true })

    if (shouldCommit) await commitTransaction(req)
    return { id: order.id, reference: order.reference!, totalMinor: totals.totalMinor, paymentMethod: input.paymentMethod, email: input.contact.email }
  } catch (err) {
    if (shouldCommit) await killTransaction(req)
    if (err instanceof InsufficientStockError) {
      throw new CheckoutError('Some items sold out while you were checking out. Please review your cart.', 'stock')
    }
    throw err
  }
}

/** Order confirmation emails (customer + staff). Sent after commit; failures are queued for retry. */
export async function sendOrderPlacedEmails(payload: Payload, orderId: number, accessUrl: string) {
  const req = await createLocalReq({}, payload)
  const { sendNotification, notifyStaff } = await import('@/lib/notifications/server')
  const order = await payload.findByID({ collection: 'orders', id: orderId, depth: 0, overrideAccess: true, req })
  const { docs: items } = await payload.find({ collection: 'order-items', where: { order: { equals: orderId } }, limit: 100, depth: 0, overrideAccess: true, req })
  const table = [
    ...items.map((i) => ({ label: `${i.title}${i.variantTitle ? ` – ${i.variantTitle}` : ''} × ${i.quantity}`, value: formatLKR(num(i.lineTotalMinor)) })),
    ...(num(order.discountMinor) ? [{ label: 'Discount', value: `− ${formatLKR(num(order.discountMinor))}` }] : []),
    { label: order.fulfilmentMethod === 'pickup' ? 'Store pickup' : 'Delivery', value: formatLKR(num(order.deliveryMinor)) },
    { label: 'Total', value: formatLKR(num(order.totalMinor)) },
  ]
  const paymentNote: Record<string, string> = {
    'bank-transfer': 'Please transfer the total using your order reference as the payment reference. Bank details are shown on your order page. We will confirm your order once the payment is received.',
    cod: 'Please have the total ready on delivery. We will contact you to arrange the delivery time.',
    'pay-at-pickup': 'We will let you know when your order is ready for collection. Pay when you collect.',
    payhere: 'We will email you again as soon as your online payment is confirmed.',
  }
  await sendNotification(req, {
    to: order.contact.email,
    template: 'order-placed',
    subject: `Order received: ${order.reference}`,
    heading: 'Thank you – we have received your order',
    paragraphs: [`Hello ${order.contact.name},`, `Your order reference is ${order.reference}.`, paymentNote[order.paymentMethod] ?? ''],
    table,
    cta: { label: 'View your order', href: accessUrl },
    relatedCollection: 'orders',
    relatedId: order.id,
  })
  await notifyStaff(req, 'orders', {
    template: 'order-placed-staff',
    subject: `New order ${order.reference} – ${formatLKR(num(order.totalMinor))}`,
    heading: `New order ${order.reference}`,
    paragraphs: [`${order.contact.name} (${order.contact.email}, ${order.contact.phone}) placed an order.`, `Payment: ${order.paymentMethod}. Fulfilment: ${order.fulfilmentMethod}.`],
    table,
    cta: { label: 'Open in admin', href: `/admin/collections/orders/${order.id}` },
    relatedCollection: 'orders',
    relatedId: order.id,
  })
}
