'use server'

import { createLocalReq } from 'payload'
import type { z } from 'zod'

import type { ActionResult } from '@/lib/forms/guard'
import { guardSubmission, HONEYPOT_FIELD, STARTED_FIELD } from '@/lib/forms/guard'
import { filesFrom, storePrivateUploads } from '@/lib/forms/uploads'
import { getCustomer, getPayloadClient } from '@/lib/data/payload'
import { districtLabel } from '@/lib/localisation/sri-lanka'
import { notifyStaff, sendNotification } from '@/lib/notifications/server'
import { generateReference } from '@/lib/utils/reference'
import {
  contractorApplicationSchema,
  fieldErrors,
  inquirySchema,
  inspectionSchema,
  quoteRequestSchema,
  subcontractSchema,
  tradeApplicationSchema,
} from '@/lib/validation/schemas'

/**
 * Public lead-capture actions. Every action:
 *  1. runs the anti-abuse guard,
 *  2. validates with the shared Zod schema (never trusting client validation),
 *  3. writes with overrideAccess (collections deny public create) after validation,
 *  4. emails a confirmation and notifies staff (failures are logged + retried, never fatal).
 */

function parse<T extends z.ZodTypeAny>(schema: T, formData: FormData): { ok: true; data: z.output<T> } | { ok: false; result: ActionResult<never> } {
  let raw: unknown
  try {
    raw = JSON.parse(String(formData.get('payload') ?? '{}'))
  } catch {
    return { ok: false, result: { ok: false, error: 'Invalid submission.' } }
  }
  const parsed = schema.safeParse(raw)
  if (!parsed.success) return { ok: false, result: { ok: false, error: 'Please correct the highlighted fields.', fieldErrors: fieldErrors(parsed.error) } }
  return { ok: true, data: parsed.data }
}

async function guard(formData: FormData, action: string, limit = 5) {
  const payload = await getPayloadClient()
  const g = await guardSubmission(
    payload,
    { honeypot: formData.get(HONEYPOT_FIELD), startedAt: formData.get(STARTED_FIELD), turnstileToken: formData.get('cf-turnstile-response') },
    { action, limit },
  )
  return { payload, g }
}

// ---------------------------------------------------------------------------

export async function submitInquiry(formData: FormData): Promise<ActionResult<{ reference: string }>> {
  const { payload, g } = await guard(formData, 'inquiry', 8)
  if (!g.ok) return g.silent ? { ok: true, data: { reference: '' } } : { ok: false, error: g.error }
  const parsed = parse(inquirySchema, formData)
  if (!parsed.ok) return parsed.result
  const d = parsed.data
  const customer = await getCustomer()
  const reference = generateReference('INQ')

  await payload.create({
    collection: 'inquiries',
    data: {
      reference,
      type: d.type,
      name: d.name,
      email: d.email,
      phone: d.phone,
      companyName: d.companyName,
      message: d.message,
      product: d.productId,
      variant: d.variantId,
      service: d.serviceId,
      quantity: d.quantity,
      district: d.district as never,
      customer: customer?.id,
      sourcePath: d.sourcePath,
      status: 'new',
    },
    overrideAccess: true,
  })

  const ctx = await createLocalReq({}, payload)
  await Promise.allSettled([
    sendNotification(ctx, {
      to: d.email,
      template: 'inquiry-received',
      subject: `We received your enquiry (${reference})`,
      heading: 'Thank you for your enquiry',
      paragraphs: [`Hello ${d.name},`, 'Our team will review your message and get back to you shortly.'],
      table: [{ label: 'Reference', value: reference }],
    }),
    notifyStaff(ctx, 'sales', {
      template: 'staff-new-inquiry',
      subject: `New ${d.type.replace('-', ' ')} enquiry ${reference}`,
      heading: 'New website enquiry',
      paragraphs: [d.message],
      table: [
        { label: 'Name', value: d.name },
        { label: 'Email', value: d.email },
        { label: 'Phone', value: d.phone ?? '—' },
      ],
      cta: { label: 'Open in admin', href: '/admin/collections/inquiries' },
    }),
  ])
  return { ok: true, data: { reference } }
}

// ---------------------------------------------------------------------------

export async function submitQuoteRequest(formData: FormData): Promise<ActionResult<{ reference: string }>> {
  const { payload, g } = await guard(formData, 'quote', 5)
  if (!g.ok) return g.silent ? { ok: true, data: { reference: '' } } : { ok: false, error: g.error }
  const parsed = parse(quoteRequestSchema, formData)
  if (!parsed.ok) return parsed.result
  const d = parsed.data
  if (!d.services.length && !d.otherServices && !d.items.length) {
    return { ok: false, error: 'Choose at least one service or describe what you need.', fieldErrors: { services: 'Choose at least one service' } }
  }
  const customer = await getCustomer()

  let attachments: number[] = []
  try {
    attachments = await storePrivateUploads(payload, filesFrom(formData), {
      category: (kind) => (kind === 'xlsx' ? 'boq' : kind === 'pdf' || kind === 'dwg' ? 'drawing' : kind === 'docx' ? 'requirement' : 'site-photo'),
      ownerCustomer: customer?.id,
      uploadedByEmail: d.contact.email,
    })
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Upload failed.' }
  }

  // Only reference services/products that exist and are published.
  const [services, products] = await Promise.all([
    d.services.length ? payload.find({ collection: 'services', where: { and: [{ id: { in: d.services } }, { _status: { equals: 'published' } }] }, limit: 20, depth: 0 }) : null,
    d.items.length ? payload.find({ collection: 'products', where: { and: [{ id: { in: d.items.map((i) => i.productId) } }, { _status: { equals: 'published' } }] }, limit: 50, depth: 0 }) : null,
  ])
  const validProducts = new Set(products?.docs.map((p) => p.id) ?? [])
  const reference = generateReference('QR')

  const doc = await payload.create({
    collection: 'quote-requests',
    data: {
      reference,
      customerType: d.customerType,
      services: services?.docs.map((s) => s.id) ?? [],
      otherServices: d.otherServices,
      items: d.items.filter((i) => validProducts.has(i.productId)).map((i) => ({ product: i.productId, variant: i.variantId, quantity: i.quantity })),
      project: {
        propertyType: d.project.propertyType,
        city: d.project.city,
        dimensions: d.project.dimensions,
        budget: d.project.budget,
        expectedCompletion: d.project.expectedCompletion ? new Date(`${d.project.expectedCompletion}T00:00:00+05:30`).toISOString() : undefined,
        materialPreferences: d.project.materialPreferences,
        scope: d.project.scope,
        details: d.project.details,
      },
      district: d.project.district as never,
      attachments,
      contact: d.contact,
      customer: customer?.id,
      status: 'new',
      source: 'website-wizard',
    },
    overrideAccess: true,
  })

  const ctx = await createLocalReq({}, payload)
  await Promise.allSettled([
    sendNotification(ctx, {
      to: d.contact.email,
      template: 'quote-request-received',
      subject: `Quotation request received – ${reference}`,
      heading: 'We have received your quotation request',
      paragraphs: [
        `Hello ${d.contact.name},`,
        'Thank you for the details. A member of our team will review your requirements and contact you to discuss the next step – this may include a site inspection to take accurate measurements.',
      ],
      table: [
        { label: 'Reference', value: reference },
        { label: 'Location', value: `${d.project.city}, ${districtLabel(d.project.district)}` },
      ],
      cta: customer ? { label: 'View in your account', href: '/account/quotations' } : undefined,
      relatedCollection: 'quote-requests',
      relatedId: doc.id,
    }),
    notifyStaff(ctx, 'sales', {
      template: 'staff-new-quote-request',
      subject: `New quote request ${reference} (${districtLabel(d.project.district)})`,
      heading: 'New quotation request',
      paragraphs: [d.project.details ?? 'See the request for details.'],
      table: [
        { label: 'Customer', value: `${d.contact.name} (${d.customerType})` },
        { label: 'Phone', value: d.contact.phone },
        { label: 'Attachments', value: String(attachments.length) },
      ],
      cta: { label: 'Open request', href: `/admin/collections/quote-requests/${doc.id}` },
    }),
  ])

  return { ok: true, data: { reference } }
}

// ---------------------------------------------------------------------------

export async function bookSiteInspection(formData: FormData): Promise<ActionResult<{ reference: string }>> {
  const { payload, g } = await guard(formData, 'inspection', 4)
  if (!g.ok) return g.silent ? { ok: true, data: { reference: '' } } : { ok: false, error: g.error }
  const parsed = parse(inspectionSchema, formData)
  if (!parsed.ok) return parsed.result
  const d = parsed.data
  const customer = await getCustomer()

  let photos: number[] = []
  try {
    photos = await storePrivateUploads(payload, filesFrom(formData), { category: 'site-photo', ownerCustomer: customer?.id, uploadedByEmail: d.contact.email })
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Upload failed.' }
  }

  let quoteRequest: number | undefined
  if (d.quoteRequestReference) {
    const qr = await payload.find({ collection: 'quote-requests', where: { reference: { equals: d.quoteRequestReference.toUpperCase() } }, limit: 1, depth: 0, overrideAccess: true })
    // Only link when the contact email matches, so references cannot be used to attach to others' requests.
    if (qr.docs[0] && qr.docs[0].contact?.email?.toLowerCase() === d.contact.email) quoteRequest = qr.docs[0].id
  }

  const reference = generateReference('SI')
  const doc = await payload.create({
    collection: 'site-inspections',
    data: {
      reference,
      contact: d.contact,
      location: { district: d.district as never, city: d.city, address: d.address },
      services: d.services,
      requirements: d.requirements,
      preferredDate: new Date(`${d.preferredDate}T09:00:00+05:30`).toISOString(),
      preferredTime: d.preferredTime,
      photos,
      customer: customer?.id,
      quoteRequest,
      status: 'requested',
    },
    overrideAccess: true,
  })

  const ctx = await createLocalReq({}, payload)
  await Promise.allSettled([
    sendNotification(ctx, {
      to: d.contact.email,
      template: 'inspection-requested',
      subject: `Site inspection request received – ${reference}`,
      heading: 'Your site inspection request',
      paragraphs: [
        `Hello ${d.contact.name},`,
        'We have received your preferred date. This is a request, not a confirmed booking – our team will contact you to confirm availability.',
      ],
      table: [
        { label: 'Reference', value: reference },
        { label: 'Preferred date', value: `${d.preferredDate} (${d.preferredTime})` },
      ],
      relatedCollection: 'site-inspections',
      relatedId: doc.id,
    }),
    notifyStaff(ctx, 'projects', {
      template: 'staff-new-inspection',
      subject: `Site inspection request ${reference} – ${districtLabel(d.district)}`,
      heading: 'New site inspection request',
      paragraphs: [d.requirements ?? ''],
      table: [
        { label: 'Customer', value: d.contact.name },
        { label: 'Phone', value: d.contact.phone },
        { label: 'Preferred', value: `${d.preferredDate} ${d.preferredTime}` },
      ],
      cta: { label: 'Open request', href: `/admin/collections/site-inspections/${doc.id}` },
    }),
  ])
  return { ok: true, data: { reference } }
}

// ---------------------------------------------------------------------------

export async function applyAsContractor(formData: FormData): Promise<ActionResult<{ reference: string }>> {
  const { payload, g } = await guard(formData, 'contractor', 3)
  if (!g.ok) return g.silent ? { ok: true, data: { reference: '' } } : { ok: false, error: g.error }
  const parsed = parse(contractorApplicationSchema, formData)
  if (!parsed.ok) return parsed.result
  const d = parsed.data

  let documents: number[] = []
  try {
    documents = await storePrivateUploads(payload, filesFrom(formData), { category: 'contractor-document', uploadedByEmail: d.email, allowed: ['pdf', 'jpeg', 'png', 'webp', 'docx'] })
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Upload failed.' }
  }

  const reference = generateReference('CA')
  const { consent: _c, ...rest } = d
  const doc = await payload.create({
    collection: 'contractor-applications',
    data: { ...rest, district: d.district as never, serviceAreas: d.serviceAreas as never, reference, documents, status: 'pending' },
    overrideAccess: true,
  })
  const ctx = await createLocalReq({}, payload)
  await Promise.allSettled([
    sendNotification(ctx, {
      to: d.email,
      template: 'contractor-application-received',
      subject: `Application received – ${reference}`,
      heading: 'Thank you for applying',
      paragraphs: [`Hello ${d.contactPerson || d.name},`, 'Our projects team reviews every application individually. We will contact you if we need more information.'],
      table: [{ label: 'Reference', value: reference }],
      relatedCollection: 'contractor-applications',
      relatedId: doc.id,
    }),
    notifyStaff(ctx, 'contractors', {
      template: 'staff-new-contractor-application',
      subject: `New contractor application ${reference}`,
      heading: 'New installer / contractor application',
      paragraphs: [`${d.name} (${d.applicantType}), ${d.yearsExperience} years, team of ${d.teamSize}.`],
      cta: { label: 'Review application', href: `/admin/collections/contractor-applications/${doc.id}` },
    }),
  ])
  return { ok: true, data: { reference } }
}

// ---------------------------------------------------------------------------

export async function submitSubcontractOpportunity(formData: FormData): Promise<ActionResult<{ reference: string }>> {
  const { payload, g } = await guard(formData, 'subcontract', 4)
  if (!g.ok) return g.silent ? { ok: true, data: { reference: '' } } : { ok: false, error: g.error }
  const parsed = parse(subcontractSchema, formData)
  if (!parsed.ok) return parsed.result
  const d = parsed.data

  let documents: number[] = []
  try {
    documents = await storePrivateUploads(payload, filesFrom(formData), { category: (k) => (k === 'xlsx' ? 'boq' : 'tender'), uploadedByEmail: d.contact.email })
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Upload failed.' }
  }

  const reference = generateReference('SUB')
  const doc = await payload.create({
    collection: 'subcontract-opportunities',
    data: {
      reference,
      companyName: d.companyName,
      companyRegistration: d.companyRegistration,
      projectTitle: d.projectTitle,
      projectDescription: d.projectDescription,
      district: d.district as never,
      city: d.city,
      requiredServices: d.requiredServices,
      expectedQuantities: d.expectedQuantities,
      deadline: d.deadline ? new Date(`${d.deadline}T00:00:00+05:30`).toISOString() : undefined,
      documents,
      contact: d.contact,
      status: 'new',
    },
    overrideAccess: true,
  })
  const ctx = await createLocalReq({}, payload)
  await Promise.allSettled([
    sendNotification(ctx, {
      to: d.contact.email,
      template: 'subcontract-received',
      subject: `Subcontracting enquiry received – ${reference}`,
      heading: 'Thank you for the opportunity',
      paragraphs: [`Hello ${d.contact.name},`, `We have received the details for "${d.projectTitle}". Our projects team will review the scope and documents and respond.`],
      table: [{ label: 'Reference', value: reference }],
      relatedCollection: 'subcontract-opportunities',
      relatedId: doc.id,
    }),
    notifyStaff(ctx, 'projects', {
      template: 'staff-new-subcontract',
      subject: `Subcontract opportunity ${reference} from ${d.companyName}`,
      heading: 'New subcontracting opportunity',
      paragraphs: [d.projectDescription],
      table: [
        { label: 'Location', value: districtLabel(d.district) },
        { label: 'Deadline', value: d.deadline ?? '—' },
        { label: 'Documents', value: String(documents.length) },
      ],
      cta: { label: 'Open opportunity', href: `/admin/collections/subcontract-opportunities/${doc.id}` },
    }),
  ])
  return { ok: true, data: { reference } }
}

// ---------------------------------------------------------------------------

export async function applyForTradeAccount(formData: FormData): Promise<ActionResult<{ reference: string }>> {
  const customer = await getCustomer()
  if (!customer) return { ok: false, error: 'Please sign in or create an account first.' }
  const { payload, g } = await guard(formData, 'trade', 3)
  if (!g.ok) return g.silent ? { ok: true, data: { reference: '' } } : { ok: false, error: g.error }
  const parsed = parse(tradeApplicationSchema, formData)
  if (!parsed.ok) return parsed.result
  const d = parsed.data

  const existing = await payload.find({ collection: 'trade-accounts', where: { customer: { equals: customer.id } }, limit: 1, depth: 0, overrideAccess: true })
  if (existing.docs[0]) return { ok: false, error: `You already have a trade application (${existing.docs[0].reference}). Status: ${existing.docs[0].status}.` }

  let documents: number[] = []
  try {
    documents = await storePrivateUploads(payload, filesFrom(formData), { category: 'trade-document', ownerCustomer: customer.id, uploadedByEmail: customer.email, allowed: ['pdf', 'jpeg', 'png', 'webp'] })
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Upload failed.' }
  }

  const reference = generateReference('TA')
  const doc = await payload.create({
    collection: 'trade-accounts',
    data: {
      reference,
      customer: customer.id,
      companyName: d.companyName,
      registrationNumber: d.registrationNumber,
      businessType: d.businessType,
      website: d.website,
      address: d.address,
      district: d.district as never,
      contactPerson: d.contactPerson,
      expectedMonthlyVolume: d.expectedMonthlyVolume,
      preferredCategories: d.preferredCategories,
      documents,
      status: 'pending',
    },
    overrideAccess: true,
  })
  const ctx = await createLocalReq({}, payload)
  await Promise.allSettled([
    sendNotification(ctx, {
      to: customer.email,
      template: 'trade-application-received',
      subject: `Trade account application received – ${reference}`,
      heading: 'Trade account application received',
      paragraphs: ['Our sales team will review your application. Trade pricing becomes available on your account once it is approved.'],
      table: [{ label: 'Reference', value: reference }],
      cta: { label: 'View status', href: '/account/trade' },
      relatedCollection: 'trade-accounts',
      relatedId: doc.id,
    }),
    notifyStaff(ctx, 'trade', {
      template: 'staff-new-trade-application',
      subject: `Trade account application ${reference} – ${d.companyName}`,
      heading: 'New trade account application',
      paragraphs: [`${d.companyName} (${d.businessType}), expected volume ${d.expectedMonthlyVolume}.`],
      cta: { label: 'Review application', href: `/admin/collections/trade-accounts/${doc.id}` },
    }),
  ])
  return { ok: true, data: { reference } }
}
