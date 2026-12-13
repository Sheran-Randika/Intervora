import type { PayloadHandler, PayloadRequest, Where } from 'payload'

import { commitTransaction, initTransaction, killTransaction } from 'payload'

import { hasRole, isCustomer, OPERATIONS } from '@/access'
import { formatLKR } from '@/lib/money'
import { sendNotification } from '@/lib/notifications/server'
import { formatDate } from '@/lib/utils/time'

const json = (body: unknown, status = 200) => Response.json(body, { status })
const idParam = (req: PayloadRequest) => Number(req.routeParams?.id)

function requireStaff(req: PayloadRequest) {
  return hasRole(req.user, ...OPERATIONS)
}

/** Snapshot the quotation into an immutable version, mark it sent and email the customer. */
export const sendQuotation: PayloadHandler = async (req) => {
  if (!requireStaff(req)) return json({ error: 'Forbidden' }, 403)
  const id = idParam(req)
  await initTransaction(req)
  try {
    const q = await req.payload.findByID({ collection: 'quotations', id, depth: 1, req, overrideAccess: true })
    if (!q.items?.length) throw new Error('Add at least one line item before sending.')
    if (['accepted', 'converted'].includes(q.status)) throw new Error('This quotation has already been accepted.')
    const version = (q.currentVersion ?? 0) + 1
    const site = await req.payload.findGlobal({ slug: 'business-settings', req, overrideAccess: true })

    const snapshot = {
      reference: q.reference,
      title: q.title,
      version,
      issuedAt: new Date().toISOString(),
      validUntil: q.validUntil,
      estimatedTimeline: q.estimatedTimeline,
      contact: q.contact,
      items: (q.items ?? []).map((i) => ({
        kind: i.kind,
        description: i.description,
        quantityMilli: i.quantityMilli,
        unit: i.unit,
        unitPriceMinor: i.unitPriceMinor,
        lineTotalMinor: i.lineTotalMinor,
      })),
      additionalCharges: q.additionalCharges ?? [],
      discountMinor: q.discountMinor ?? 0,
      taxRateBps: q.taxRateBps ?? 0,
      totals: q.totals,
      totalMinor: q.totalMinor,
      terms: q.terms || site.quotationTerms || '',
      customerMessage: q.customerMessage ?? '',
    }

    const customerId = q.customer ? (typeof q.customer === 'object' ? q.customer.id : q.customer) : undefined
    await req.payload.create({
      collection: 'quotation-versions',
      data: {
        quotation: id,
        customer: customerId,
        version,
        label: `${q.reference} v${version}`,
        totalMinor: q.totalMinor ?? 0,
        snapshot,
        sentBy: (req.user as { email?: string }).email,
      },
      req,
      overrideAccess: true,
    })
    await req.payload.update({
      collection: 'quotations',
      id,
      data: { status: 'sent', currentVersion: version },
      req,
      overrideAccess: true,
      context: { allowLockedEdit: true },
    })
    if (q.quoteRequest) {
      const qrId = typeof q.quoteRequest === 'object' ? q.quoteRequest.id : q.quoteRequest
      await req.payload.update({ collection: 'quote-requests', id: qrId, data: { status: 'quotation-sent' }, req, overrideAccess: true })
    }
    await commitTransaction(req)

    if (q.contact?.email) {
      await sendNotification(req, {
        to: q.contact.email,
        template: 'quotation-sent',
        subject: `Your quotation ${q.reference} is ready`,
        heading: 'Your quotation is ready',
        paragraphs: [
          `Hello ${q.contact.name},`,
          `Your quotation "${q.title}" is ready to review.`,
          customerId
            ? 'Sign in to your account to download the PDF, accept it or request changes.'
            : 'Our team will send you the PDF and talk you through it. Create an account with this email address to manage quotations online.',
        ],
        table: [
          { label: 'Reference', value: `${q.reference} (version ${version})` },
          { label: 'Total', value: formatLKR(q.totalMinor ?? 0) },
          { label: 'Valid until', value: formatDate(q.validUntil) },
        ],
        cta: customerId ? { label: 'View quotation', href: `/account/quotations/${id}` } : undefined,
        relatedCollection: 'quotations',
        relatedId: id,
      })
    }
    return json({ ok: true, version })
  } catch (err) {
    await killTransaction(req)
    return json({ error: err instanceof Error ? err.message : 'Failed to send' }, 400)
  }
}

/** Unlock a sent quotation for editing; the next send creates a new version. */
export const reviseQuotation: PayloadHandler = async (req) => {
  if (!requireStaff(req)) return json({ error: 'Forbidden' }, 403)
  const id = idParam(req)
  const q = await req.payload.findByID({ collection: 'quotations', id, depth: 0, overrideAccess: true })
  if (q.status === 'converted') return json({ error: 'Converted quotations cannot be revised.' }, 400)
  await req.payload.update({ collection: 'quotations', id, data: { status: 'draft' }, req, overrideAccess: true, context: { allowLockedEdit: true } })
  return json({ ok: true })
}

/** Create an internal contract from an accepted quotation. */
export const convertQuotation: PayloadHandler = async (req) => {
  if (!requireStaff(req)) return json({ error: 'Forbidden' }, 403)
  const id = idParam(req)
  await initTransaction(req)
  try {
    const q = await req.payload.findByID({ collection: 'quotations', id, depth: 0, req, overrideAccess: true })
    if (q.status !== 'accepted') throw new Error('Only accepted quotations can be converted to a contract.')
    const contract = await req.payload.create({
      collection: 'contracts',
      data: {
        title: q.title,
        type: 'direct',
        quotation: id,
        quoteRequest: (q.quoteRequest as number | null) ?? undefined,
        customer: (q.customer as number | null) ?? undefined,
        client: {
          name: q.contact?.name ?? '',
          email: q.contact?.email ?? '',
          phone: q.contact?.phone ?? '',
          companyName: q.contact?.companyName ?? undefined,
        },
        valueMinor: q.totalMinor ?? 0,
        status: 'draft',
      },
      req,
      overrideAccess: true,
    })
    await req.payload.update({ collection: 'quotations', id, data: { status: 'converted' }, req, overrideAccess: true, context: { allowLockedEdit: true } })
    if (q.quoteRequest) {
      await req.payload.update({ collection: 'quote-requests', id: q.quoteRequest as number, data: { status: 'converted' }, req, overrideAccess: true })
    }
    await commitTransaction(req)
    return json({ ok: true, contractId: contract.id })
  } catch (err) {
    await killTransaction(req)
    return json({ error: err instanceof Error ? err.message : 'Conversion failed' }, 400)
  }
}

/**
 * Download a quotation PDF rendered from an immutable version snapshot.
 * Staff: any version. Customers: only versions of their own quotations.
 */
export const quotationPdf: PayloadHandler = async (req) => {
  const id = idParam(req)
  if (!req.user) return json({ error: 'Unauthorised' }, 401)
  const staff = requireStaff(req)
  if (!staff && !isCustomer(req.user)) return json({ error: 'Forbidden' }, 403)

  const versionParam = Number(new URL(req.url!).searchParams.get('version') || 0)
  const where: Where = versionParam
    ? { and: [{ quotation: { equals: id } }, { version: { equals: versionParam } }] }
    : { quotation: { equals: id } }
  // Access control is enforced by the collection: customers only match their own versions.
  const { docs } = await req.payload.find({
    collection: 'quotation-versions',
    where,
    sort: '-version',
    limit: 1,
    depth: 0,
    user: req.user,
    overrideAccess: false,
  })
  const version = docs[0]
  if (!version) return json({ error: 'Not found' }, 404)

  const [{ renderQuotationPdf }, site, contact] = await Promise.all([
    import('@/lib/quotations/pdf'),
    req.payload.findGlobal({ slug: 'site-settings', depth: 1, overrideAccess: true }),
    req.payload.findGlobal({ slug: 'contact-settings', overrideAccess: true }),
  ])
  const buffer = await renderQuotationPdf({ snapshot: version.snapshot as never, site, contact })
  return new Response(new Uint8Array(buffer), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${version.label.replace(/[^\w.-]+/g, '_')}.pdf"`,
      'Cache-Control': 'private, no-store',
    },
  })
}
