/**
 * Pure, server-authoritative cart/order total calculation.
 * Inputs come from the database (prices, stock, discount rules) – never from the client.
 */
import { divRoundHalfUp, multiply, percentageOf, sum, type Minor } from '@/lib/money'

export type PricedLine = {
  key: string
  productId: number | string
  variantId?: number | string | null
  title: string
  sku: string
  quantity: number
  /** Price of one sale unit after trade tier, before discount codes. */
  unitPriceMinor: Minor
  /** List price before trade tier, for "you save" display. */
  listUnitPriceMinor: Minor
  categoryIds: (number | string)[]
  available: number | null
  minOrderQuantity: number
  deliverable: boolean
}

export type DiscountRule = {
  code: string
  type: 'percentage' | 'fixed'
  /** basis points for percentage (1000 = 10 %), minor units for fixed */
  value: number
  minimumSubtotalMinor?: number | null
  maximumDiscountMinor?: number | null
  appliesToCategoryIds?: (number | string)[] | null
  active: boolean
  startsAt?: string | null
  endsAt?: string | null
  usageLimit?: number | null
  usageCount?: number | null
  tradeOnly?: boolean | null
}

export type DeliveryQuote = {
  method: 'delivery' | 'pickup'
  feeMinor: Minor
  label: string
  available: boolean
  reason?: string
}

export type LineIssue = { key: string; code: 'out-of-stock' | 'insufficient-stock' | 'below-moq' | 'not-deliverable'; message: string }

export type TotalsResult = {
  lines: (PricedLine & { lineTotalMinor: Minor; discountMinor: Minor })[]
  subtotalMinor: Minor
  discountMinor: Minor
  discountCode?: string
  discountError?: string
  deliveryMinor: Minor
  taxMinor: Minor
  totalMinor: Minor
  issues: LineIssue[]
}

export function validateDiscount(
  rule: DiscountRule | null,
  ctx: { subtotalMinor: Minor; now: Date; isTrade: boolean },
): { ok: true } | { ok: false; reason: string } {
  if (!rule) return { ok: false, reason: 'This discount code is not valid.' }
  if (!rule.active) return { ok: false, reason: 'This discount code is not active.' }
  if (rule.startsAt && new Date(rule.startsAt) > ctx.now) return { ok: false, reason: 'This discount code is not active yet.' }
  if (rule.endsAt && new Date(rule.endsAt) < ctx.now) return { ok: false, reason: 'This discount code has expired.' }
  if (rule.usageLimit != null && (rule.usageCount ?? 0) >= rule.usageLimit) {
    return { ok: false, reason: 'This discount code has reached its usage limit.' }
  }
  if (rule.tradeOnly && !ctx.isTrade) return { ok: false, reason: 'This code is only available to approved trade accounts.' }
  if (rule.minimumSubtotalMinor && ctx.subtotalMinor < rule.minimumSubtotalMinor) {
    return { ok: false, reason: 'Your order does not meet the minimum amount for this code.' }
  }
  return { ok: true }
}

/** Distribute an order-level discount across eligible lines proportionally (largest remainder). */
function allocate(total: Minor, weights: Minor[]): Minor[] {
  const weightSum = sum(weights)
  if (weightSum === 0 || total === 0) return weights.map(() => 0)
  const raw = weights.map((w) => (BigInt(total) * BigInt(w)) / BigInt(weightSum))
  let remainder = BigInt(total) - raw.reduce((a, b) => a + b, 0n)
  const order = weights
    .map((w, i) => ({ i, frac: (BigInt(total) * BigInt(w)) % BigInt(weightSum) }))
    .sort((a, b) => (b.frac > a.frac ? 1 : b.frac < a.frac ? -1 : 0))
  for (const { i } of order) {
    if (remainder <= 0n) break
    raw[i] += 1n
    remainder -= 1n
  }
  return raw.map(Number)
}

export function calculateTotals(args: {
  lines: PricedLine[]
  discount?: DiscountRule | null
  discountCode?: string | null
  delivery?: DeliveryQuote | null
  taxRateBps: number
  taxInclusive: boolean
  isTrade: boolean
  now?: Date
}): TotalsResult {
  const now = args.now ?? new Date()
  const issues: LineIssue[] = []

  const lines = args.lines.map((line) => {
    if (!Number.isInteger(line.quantity) || line.quantity < 1) throw new Error('Quantity must be a positive integer')
    if (line.available !== null) {
      if (line.available <= 0) issues.push({ key: line.key, code: 'out-of-stock', message: `${line.title} is out of stock.` })
      else if (line.quantity > line.available)
        issues.push({ key: line.key, code: 'insufficient-stock', message: `Only ${line.available} of ${line.title} available.` })
    }
    if (line.quantity < line.minOrderQuantity) {
      issues.push({ key: line.key, code: 'below-moq', message: `${line.title} has a minimum order of ${line.minOrderQuantity}.` })
    }
    if (args.delivery?.method === 'delivery' && !line.deliverable) {
      issues.push({ key: line.key, code: 'not-deliverable', message: `${line.title} is available for store pickup only.` })
    }
    return { ...line, lineTotalMinor: multiply(line.unitPriceMinor, line.quantity), discountMinor: 0 }
  })

  const subtotalMinor = sum(lines.map((l) => l.lineTotalMinor))
  let discountMinor = 0
  let discountError: string | undefined
  let discountCode: string | undefined

  if (args.discountCode) {
    const rule = args.discount ?? null
    const check = validateDiscount(rule, { subtotalMinor, now, isTrade: args.isTrade })
    if (!check.ok) {
      discountError = check.reason
    } else if (rule) {
      const eligibleIdx = lines
        .map((l, i) => ({ l, i }))
        .filter(({ l }) =>
          rule.appliesToCategoryIds?.length
            ? l.categoryIds.some((c) => rule.appliesToCategoryIds!.map(String).includes(String(c)))
            : true,
        )
      const eligibleTotal = sum(eligibleIdx.map(({ l }) => l.lineTotalMinor))
      if (eligibleTotal === 0) {
        discountError = 'This code does not apply to the items in your cart.'
      } else {
        let amount = rule.type === 'percentage' ? percentageOf(eligibleTotal, rule.value) : Math.min(rule.value, eligibleTotal)
        if (rule.maximumDiscountMinor != null) amount = Math.min(amount, rule.maximumDiscountMinor)
        const shares = allocate(amount, eligibleIdx.map(({ l }) => l.lineTotalMinor))
        eligibleIdx.forEach(({ i }, n) => (lines[i].discountMinor = shares[n]))
        discountMinor = amount
        discountCode = rule.code
      }
    }
  }

  const deliveryMinor = args.delivery?.available ? args.delivery.feeMinor : 0
  const taxable = subtotalMinor - discountMinor + deliveryMinor
  let taxMinor = 0
  if (args.taxRateBps > 0) {
    // Inclusive: tax portion = taxable × rate / (1 + rate)
    taxMinor = args.taxInclusive
      ? taxable - Number(divRoundHalfUp(BigInt(taxable) * 10_000n, BigInt(10_000 + args.taxRateBps)))
      : percentageOf(taxable, args.taxRateBps)
  }
  const totalMinor = args.taxInclusive ? taxable : taxable + taxMinor

  return { lines, subtotalMinor, discountMinor, discountCode, discountError, deliveryMinor, taxMinor, totalMinor, issues }
}
