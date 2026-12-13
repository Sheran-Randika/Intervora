import type { CollectionBeforeChangeHook } from 'payload'

import { generateReference } from '@/lib/utils/reference'
import { calculateQuotationTotals, type QuotationLine } from './totals'

/**
 * Server-side recalculation of every quotation line and total on save.
 * Values typed into the read-only total fields are always overwritten.
 * Sent quotations are locked: editing requires the "Create revision" action,
 * which moves the status back to draft.
 */
export const quotationBeforeChange: CollectionBeforeChangeHook = async ({ data, operation, originalDoc, req }) => {
  if (operation === 'create' && !data.reference) data.reference = generateReference('QT')

  if (operation === 'create' && !data.validUntil) {
    const settings = (await req.payload.findGlobal({ slug: 'business-settings', depth: 0, req, overrideAccess: true }).catch(() => null)) as {
      quotationValidityDays?: number
    } | null
    const days = settings?.quotationValidityDays ?? 30
    data.validUntil = new Date(Date.now() + days * 86_400_000).toISOString()
  }

  const lockedStatuses = ['sent', 'accepted', 'converted']
  const contentChanged =
    originalDoc &&
    ['items', 'additionalCharges', 'discountMinor', 'taxRateBps'].some(
      (k) => k in data && JSON.stringify(data[k]) !== JSON.stringify(originalDoc[k]),
    )
  if (operation === 'update' && originalDoc && lockedStatuses.includes(originalDoc.status) && contentChanged && !req.context?.allowLockedEdit) {
    throw new Error('This quotation has been sent. Use "Create revision" before changing prices or items.')
  }

  const items: QuotationLine[] = (data.items ?? []).map((i: Record<string, unknown>) => ({
    kind: (i.kind as QuotationLine['kind']) ?? 'material',
    description: String(i.description ?? ''),
    quantityMilli: Number(i.quantityMilli ?? 0),
    unit: (i.unit as string) ?? null,
    unitPriceMinor: Number(i.unitPriceMinor ?? 0),
  }))
  const totals = calculateQuotationTotals({
    items,
    additionalCharges: (data.additionalCharges ?? []).map((c: { label: string; amountMinor: number }) => ({
      label: c.label,
      amountMinor: Number(c.amountMinor ?? 0),
    })),
    discountMinor: Number(data.discountMinor ?? 0),
    taxRateBps: Number(data.taxRateBps ?? 0),
  })
  data.items = (data.items ?? []).map((i: Record<string, unknown>, n: number) => ({ ...i, lineTotalMinor: totals.lineTotals[n] }))
  data.totals = {
    materialsMinor: totals.materialsMinor,
    labourMinor: totals.labourMinor,
    transportMinor: totals.transportMinor,
    subtotalMinor: totals.subtotalMinor,
    taxMinor: totals.taxMinor,
  }
  data.discountMinor = totals.discountMinor
  data.totalMinor = totals.totalMinor
  return data
}
