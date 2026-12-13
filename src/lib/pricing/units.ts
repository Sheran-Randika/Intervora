import { multiplyMilli, type Minor } from '@/lib/money'

/**
 * Pricing model
 * -------------
 * `pricingUnit`  – the unit the published price refers to (Rs. 450 *per ft²*).
 * `saleUnit`     – what the customer actually puts in the cart (a piece, a box…).
 * `measurePerSaleUnitMilli` – how many pricing units one sale unit contains,
 *                  in milli-units (a 10 ft × 8 in panel = 6.667 ft² → 6667).
 *
 * Cart quantities are always integers of the sale unit, so all money maths is
 * integer maths: salePrice = price × measurePerSaleUnit (rounded half-up).
 */

export const PRICING_UNITS = [
  { value: 'piece', label: 'Per piece', short: 'piece', kind: 'count' },
  { value: 'sqft', label: 'Per square foot', short: 'ft²', kind: 'area' },
  { value: 'sqm', label: 'Per square metre', short: 'm²', kind: 'area' },
  { value: 'running-ft', label: 'Per running foot', short: 'running ft', kind: 'length' },
  { value: 'metre', label: 'Per metre', short: 'm', kind: 'length' },
  { value: 'sheet', label: 'Per sheet', short: 'sheet', kind: 'count' },
  { value: 'box', label: 'Per box', short: 'box', kind: 'count' },
  { value: 'set', label: 'Per set', short: 'set', kind: 'count' },
  { value: 'bundle', label: 'Per bundle', short: 'bundle', kind: 'count' },
] as const

export type PricingUnit = (typeof PRICING_UNITS)[number]['value']
export type PricingUnitKind = (typeof PRICING_UNITS)[number]['kind']

export const SALE_UNITS = [
  { value: 'piece', label: 'Piece' },
  { value: 'sheet', label: 'Sheet' },
  { value: 'box', label: 'Box' },
  { value: 'pack', label: 'Pack' },
  { value: 'set', label: 'Set' },
  { value: 'bundle', label: 'Bundle' },
  { value: 'length', label: 'Length' },
] as const

export type SaleUnit = (typeof SALE_UNITS)[number]['value']

export const SELLING_MODES = [
  { value: 'retail', label: 'Standard retail (add to cart)' },
  { value: 'request-price', label: 'Request price' },
  { value: 'bulk-quote', label: 'Bulk quotation' },
  { value: 'custom-measurement', label: 'Custom measurement (made to measure)' },
] as const

export type SellingMode = (typeof SELLING_MODES)[number]['value']

export function pricingUnitInfo(unit: PricingUnit) {
  const info = PRICING_UNITS.find((u) => u.value === unit)
  if (!info) throw new Error(`Unknown pricing unit ${unit}`)
  return info
}

export function isCountUnit(unit: PricingUnit): boolean {
  return pricingUnitInfo(unit).kind === 'count'
}

/**
 * Price of one sale unit in minor units.
 * Count units: the published price is already per sale unit.
 * Area/length units: price × measure contained in one sale unit.
 */
export function salePriceFor(args: {
  priceMinor: Minor
  pricingUnit: PricingUnit
  measurePerSaleUnitMilli?: number | null
}): Minor {
  const { priceMinor, pricingUnit, measurePerSaleUnitMilli } = args
  if (isCountUnit(pricingUnit)) return priceMinor
  if (!measurePerSaleUnitMilli || measurePerSaleUnitMilli <= 0) {
    throw new Error(
      `A product priced ${pricingUnitInfo(pricingUnit).label.toLowerCase()} needs "measure per sale unit" to be sold by quantity`,
    )
  }
  return multiplyMilli(priceMinor, measurePerSaleUnitMilli)
}
