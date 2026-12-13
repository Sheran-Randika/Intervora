import { multiplyMilli, percentageOf, sum, type Minor } from '@/lib/money'

export type QuotationLine = {
  kind: 'material' | 'labour' | 'transport' | 'other'
  description: string
  /** Quantity in milli-units (245.5 ft² → 245500). */
  quantityMilli: number
  unit?: string | null
  unitPriceMinor: Minor
}

export type QuotationTotalsInput = {
  items: QuotationLine[]
  additionalCharges?: { label: string; amountMinor: Minor }[]
  discountMinor?: Minor | null
  taxRateBps?: number | null
}

export type QuotationTotals = {
  lineTotals: Minor[]
  materialsMinor: Minor
  labourMinor: Minor
  transportMinor: Minor
  otherMinor: Minor
  additionalMinor: Minor
  subtotalMinor: Minor
  discountMinor: Minor
  taxableMinor: Minor
  taxMinor: Minor
  totalMinor: Minor
}

/** Deterministic quotation totals; used by the admin hook and the PDF renderer. */
export function calculateQuotationTotals(input: QuotationTotalsInput): QuotationTotals {
  const lineTotals = input.items.map((i) => {
    if (!Number.isSafeInteger(i.quantityMilli) || i.quantityMilli < 0) throw new Error(`Invalid quantity on "${i.description}"`)
    return multiplyMilli(i.unitPriceMinor, i.quantityMilli)
  })
  const byKind = (k: QuotationLine['kind']) => sum(input.items.map((i, n) => (i.kind === k ? lineTotals[n] : 0)))
  const additionalMinor = sum((input.additionalCharges ?? []).map((c) => c.amountMinor))
  const subtotalMinor = sum([...lineTotals, additionalMinor])
  const discountMinor = Math.min(input.discountMinor ?? 0, subtotalMinor)
  const taxableMinor = subtotalMinor - discountMinor
  const taxMinor = input.taxRateBps ? percentageOf(taxableMinor, input.taxRateBps) : 0
  return {
    lineTotals,
    materialsMinor: byKind('material'),
    labourMinor: byKind('labour'),
    transportMinor: byKind('transport'),
    otherMinor: byKind('other'),
    additionalMinor,
    subtotalMinor,
    discountMinor,
    taxableMinor,
    taxMinor,
    totalMinor: taxableMinor + taxMinor,
  }
}
