import { describe, expect, it } from 'vitest'

import { formatDate } from '@/lib/utils/time'

import {
  divRoundHalfUp,
  formatLKR,
  formatMinorPlain,
  multiply,
  multiplyMilli,
  parseMajorToMinor,
  percentageOf,
  sum,
  toMilli,
} from '@/lib/money'
import { salePriceFor } from '@/lib/pricing/units'

describe('money', () => {
  it('parses major units without floating point errors', () => {
    expect(parseMajorToMinor('1,250.50')).toBe(125050)
    expect(parseMajorToMinor('0.1')).toBe(10)
    expect(parseMajorToMinor('19.99')).toBe(1999)
    expect(parseMajorToMinor(1250)).toBe(125000)
    expect(() => parseMajorToMinor('12.345')).toThrow()
    expect(() => parseMajorToMinor('abc')).toThrow()
  })

  it('rounds half up', () => {
    expect(divRoundHalfUp(5n, 2n)).toBe(3n)
    expect(divRoundHalfUp(4n, 3n)).toBe(1n)
    expect(divRoundHalfUp(-5n, 2n)).toBe(-3n)
  })

  it('multiplies by milli-units exactly', () => {
    // Rs. 450.00 per ft² × 6.667 ft² = Rs. 3,000.15
    expect(multiplyMilli(45000, 6667)).toBe(300015)
    // 0.1 + 0.2 style traps never appear
    expect(multiplyMilli(10, 3000)).toBe(30)
  })

  it('computes percentages in basis points', () => {
    expect(percentageOf(100000, 1800)).toBe(18000)
    expect(percentageOf(333, 1000)).toBe(33) // 33.3 → 33
    expect(percentageOf(335, 1000)).toBe(34) // 33.5 → 34
  })

  it('sums and multiplies safely', () => {
    expect(sum([1, 2, 3])).toBe(6)
    expect(multiply(1999, 3)).toBe(5997)
    expect(() => multiply(1.5, 2)).toThrow()
    expect(() => multiply(Number.MAX_SAFE_INTEGER, 2)).toThrow()
  })

  it('formats for gateways and display', () => {
    expect(formatMinorPlain(125050)).toBe('1250.50')
    expect(formatMinorPlain(5)).toBe('0.05')
    expect(formatLKR(125050)).toBe('Rs. 1,250.50')
    expect(formatLKR(125000)).toBe('Rs. 1,250')
    expect(formatLKR(125000, { showCents: true })).toBe('Rs. 1,250.00')
  })

  it('converts measures to milli-units', () => {
    expect(toMilli('6.667')).toBe(6667)
    expect(toMilli('30')).toBe(30000)
    expect(toMilli(2.5)).toBe(2500)
  })
})

describe('pricing units', () => {
  it('uses the published price for count units', () => {
    expect(salePriceFor({ priceMinor: 125000, pricingUnit: 'box' })).toBe(125000)
  })

  it('multiplies area prices by the measure per sale unit', () => {
    expect(salePriceFor({ priceMinor: 45000, pricingUnit: 'sqft', measurePerSaleUnitMilli: 6667 })).toBe(300015)
  })

  it('refuses area pricing without a measure', () => {
    expect(() => salePriceFor({ priceMinor: 45000, pricingUnit: 'sqft' })).toThrow()
  })
})


describe('formatDate', () => {
  it('accepts explicit fields without throwing (no dateStyle conflict)', () => {
    expect(formatDate('2026-06-15T00:00:00Z', { month: 'long', year: 'numeric' })).toMatch(/June 2026/)
    expect(formatDate('2026-06-15T00:00:00Z')).toMatch(/2026/)
    expect(formatDate('2026-06-15T04:00:00Z', { dateStyle: 'medium', timeStyle: 'short' })).toMatch(/2026/)
  })
})
