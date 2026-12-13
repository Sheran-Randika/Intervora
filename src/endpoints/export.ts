import type { CollectionSlug, PayloadHandler } from 'payload'

import { hasRole, type Role } from '@/access'

/** Which roles may export which collections, and which columns are exported. */
const EXPORTS: Partial<Record<CollectionSlug, { roles: Role[]; columns: string[] }>> = {
  orders: { roles: ['sales-manager'], columns: ['reference', 'createdAt', 'status', 'paymentStatus', 'fulfilmentStatus', 'paymentMethod', 'contact.name', 'contact.email', 'contact.phone', 'subtotalMinor', 'discountMinor', 'deliveryMinor', 'taxMinor', 'totalMinor'] },
  'quote-requests': { roles: ['sales-manager', 'project-manager'], columns: ['reference', 'createdAt', 'status', 'customerType', 'district', 'contact.name', 'contact.email', 'contact.phone'] },
  quotations: { roles: ['sales-manager', 'project-manager'], columns: ['reference', 'createdAt', 'title', 'status', 'currentVersion', 'totalMinor', 'validUntil'] },
  inquiries: { roles: ['sales-manager'], columns: ['reference', 'createdAt', 'type', 'status', 'name', 'email', 'phone'] },
  'site-inspections': { roles: ['project-manager', 'sales-manager'], columns: ['reference', 'createdAt', 'status', 'preferredDate', 'scheduledAt', 'contact.name', 'contact.phone'] },
  contracts: { roles: ['project-manager', 'sales-manager'], columns: ['reference', 'title', 'status', 'valueMinor', 'startDate', 'endDate'] },
  'contractor-applications': { roles: ['project-manager'], columns: ['reference', 'createdAt', 'name', 'applicantType', 'district', 'status', 'email', 'phone'] },
  'trade-accounts': { roles: ['sales-manager'], columns: ['reference', 'createdAt', 'companyName', 'businessType', 'status'] },
  products: { roles: ['inventory-manager', 'sales-manager'], columns: ['sku', 'title', 'sellingMode', 'pricingUnit', 'priceMinor', 'stockQuantity', 'reservedQuantity', '_status'] },
  'inventory-movements': { roles: ['inventory-manager'], columns: ['createdAt', 'product', 'variant', 'quantityChange', 'reason', 'order', 'stockAfter', 'actorEmail'] },
}

function get(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, key) => (acc && typeof acc === 'object' ? (acc as Record<string, unknown>)[key] : undefined), obj)
}

/** RFC 4180 escaping plus formula-injection protection for spreadsheet apps. */
export function csvCell(value: unknown): string {
  if (value == null) return ''
  let s = typeof value === 'object' ? JSON.stringify(value) : String(value)
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

export const exportCsv: PayloadHandler = async (req) => {
  const slug = req.routeParams?.collection as CollectionSlug
  const config = EXPORTS[slug]
  if (!config) return Response.json({ error: 'Export not available' }, { status: 404 })
  if (!hasRole(req.user, ...config.roles)) return Response.json({ error: 'Forbidden' }, { status: 403 })

  const url = new URL(req.url!)
  const from = url.searchParams.get('from')
  const to = url.searchParams.get('to')
  const where = {
    and: [
      ...(from ? [{ createdAt: { greater_than_equal: new Date(from).toISOString() } }] : []),
      ...(to ? [{ createdAt: { less_than_equal: new Date(to).toISOString() } }] : []),
    ],
  }

  const lines = [config.columns.join(',')]
  let page = 1
  for (;;) {
    const res = await req.payload.find({ collection: slug, where, depth: 0, limit: 500, page, user: req.user, overrideAccess: false, draft: false })
    for (const doc of res.docs) lines.push(config.columns.map((c) => csvCell(get(doc, c))).join(','))
    if (!res.hasNextPage || page >= 40) break
    page++
  }
  return new Response('﻿' + lines.join('\r\n'), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${slug}-${new Date().toISOString().slice(0, 10)}.csv"`,
      'Cache-Control': 'private, no-store',
    },
  })
}
