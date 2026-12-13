import { describe, expect, it } from 'vitest'

import { canTransition, commitsStock, releasesStock } from '@/lib/commerce/order-status'
import { calculateTotals, validateDiscount, type DiscountRule, type PricedLine } from '@/lib/commerce/totals'
import { calculateQuotationTotals } from '@/lib/quotations/totals'

const line = (over: Partial<PricedLine> = {}): PricedLine => ({
  key: 'a',
  productId: 1,
  title: 'Panel',
  sku: 'P-1',
  quantity: 2,
  unitPriceMinor: 100000,
  listUnitPriceMinor: 100000,
  categoryIds: [10],
  available: 50,
  minOrderQuantity: 1,
  deliverable: true,
  ...over,
})

const rule = (over: Partial<DiscountRule> = {}): DiscountRule => ({ code: 'SAVE10', type: 'percentage', value: 1000, active: true, ...over })

describe('cart totals', () => {
  it('sums lines', () => {
    const t = calculateTotals({ lines: [line(), line({ key: 'b', unitPriceMinor: 5050, quantity: 3 })], taxRateBps: 0, taxInclusive: true, isTrade: false })
    expect(t.subtotalMinor).toBe(200000 + 15150)
    expect(t.totalMinor).toBe(215150)
  })

  it('applies a percentage discount and allocates it to lines', () => {
    const t = calculateTotals({ lines: [line(), line({ key: 'b', unitPriceMinor: 33333, quantity: 1 })], discount: rule(), discountCode: 'SAVE10', taxRateBps: 0, taxInclusive: true, isTrade: false })
    expect(t.discountMinor).toBe(23333) // 10 % of 233,333 → 23,333.3
    expect(t.lines.reduce((a, l) => a + l.discountMinor, 0)).toBe(t.discountMinor)
    expect(t.totalMinor).toBe(233333 - 23333)
  })

  it('caps fixed discounts at the eligible amount and respects category scope', () => {
    const t = calculateTotals({
      lines: [line({ categoryIds: [10] }), line({ key: 'b', categoryIds: [20], unitPriceMinor: 1000, quantity: 1 })],
      discount: rule({ type: 'fixed', value: 5000, appliesToCategoryIds: [20] }),
      discountCode: 'SAVE10',
      taxRateBps: 0,
      taxInclusive: true,
      isTrade: false,
    })
    expect(t.discountMinor).toBe(1000)
  })

  it('rejects invalid discounts with a reason', () => {
    const now = new Date('2026-06-01')
    expect(validateDiscount(null, { subtotalMinor: 1, now, isTrade: false }).ok).toBe(false)
    expect(validateDiscount(rule({ endsAt: '2026-01-01' }), { subtotalMinor: 1, now, isTrade: false })).toEqual({ ok: false, reason: 'This discount code has expired.' })
    expect(validateDiscount(rule({ usageLimit: 5, usageCount: 5 }), { subtotalMinor: 1, now, isTrade: false }).ok).toBe(false)
    expect(validateDiscount(rule({ tradeOnly: true }), { subtotalMinor: 1, now, isTrade: false }).ok).toBe(false)
    expect(validateDiscount(rule({ minimumSubtotalMinor: 500 }), { subtotalMinor: 100, now, isTrade: false }).ok).toBe(false)
    expect(validateDiscount(rule(), { subtotalMinor: 100, now, isTrade: false }).ok).toBe(true)
  })

  it('adds exclusive tax and extracts inclusive tax', () => {
    const exclusive = calculateTotals({ lines: [line({ quantity: 1 })], taxRateBps: 1800, taxInclusive: false, isTrade: false })
    expect(exclusive.taxMinor).toBe(18000)
    expect(exclusive.totalMinor).toBe(118000)
    const inclusive = calculateTotals({ lines: [line({ quantity: 1, unitPriceMinor: 118000 })], taxRateBps: 1800, taxInclusive: true, isTrade: false })
    expect(inclusive.taxMinor).toBe(18000)
    expect(inclusive.totalMinor).toBe(118000)
  })

  it('adds delivery and reports stock / MOQ / delivery issues', () => {
    const t = calculateTotals({
      lines: [line({ quantity: 60 }), line({ key: 'b', available: 0 }), line({ key: 'c', minOrderQuantity: 5 }), line({ key: 'd', deliverable: false })],
      delivery: { method: 'delivery', feeMinor: 150000, label: 'Colombo', available: true },
      taxRateBps: 0,
      taxInclusive: true,
      isTrade: false,
    })
    expect(t.deliveryMinor).toBe(150000)
    expect(t.issues.map((i) => i.code).sort()).toEqual(['below-moq', 'insufficient-stock', 'not-deliverable', 'out-of-stock'])
  })

  it('rejects non-integer quantities', () => {
    expect(() => calculateTotals({ lines: [line({ quantity: 1.5 })], taxRateBps: 0, taxInclusive: true, isTrade: false })).toThrow()
  })
})

describe('order status machine', () => {
  it('allows valid transitions only', () => {
    expect(canTransition('pending-payment', 'payment-confirmed')).toBe(true)
    expect(canTransition('processing', 'dispatched')).toBe(true)
    expect(canTransition('delivered', 'pending-payment')).toBe(false)
    expect(canTransition('cancelled', 'processing')).toBe(false)
    expect(canTransition('refunded', 'processing')).toBe(false)
  })

  it('commits stock on dispatch/pickup and releases on cancel', () => {
    expect(commitsStock('dispatched')).toBe(true)
    expect(commitsStock('ready-for-pickup')).toBe(true)
    expect(commitsStock('processing')).toBe(false)
    expect(releasesStock('cancelled')).toBe(true)
  })
})

describe('quotation totals', () => {
  it('handles fractional quantities exactly', () => {
    const t = calculateQuotationTotals({
      items: [
        { kind: 'material', description: 'UPVC panel', quantityMilli: 245500, unit: 'ft²', unitPriceMinor: 45000 },
        { kind: 'labour', description: 'Installation', quantityMilli: 245500, unit: 'ft²', unitPriceMinor: 12000 },
        { kind: 'transport', description: 'Transport', quantityMilli: 1000, unitPriceMinor: 750000 },
      ],
      additionalCharges: [{ label: 'Scaffolding', amountMinor: 500000 }],
      discountMinor: 100000,
      taxRateBps: 1800,
    })
    expect(t.lineTotals).toEqual([11047500, 2946000, 750000])
    expect(t.materialsMinor).toBe(11047500)
    expect(t.labourMinor).toBe(2946000)
    expect(t.subtotalMinor).toBe(11047500 + 2946000 + 750000 + 500000)
    expect(t.taxableMinor).toBe(t.subtotalMinor - 100000)
    expect(t.taxMinor).toBe(Math.round(t.taxableMinor * 0.18))
    expect(t.totalMinor).toBe(t.taxableMinor + t.taxMinor)
  })

  it('never discounts below zero', () => {
    const t = calculateQuotationTotals({ items: [{ kind: 'other', description: 'x', quantityMilli: 1000, unitPriceMinor: 100 }], discountMinor: 999 })
    expect(t.totalMinor).toBe(0)
  })
})
