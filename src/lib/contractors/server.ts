import type { PayloadRequest } from 'payload'

import { sendNotification } from '@/lib/notifications/server'

type ApplicationDoc = {
  id: number
  reference: string
  status: string
  name: string
  contactPerson?: string | null
  email: string
  phone: string
  serviceAreas?: string[] | null
  specialisations?: string[] | null
  contractor?: number | { id: number } | null
}

/**
 * On approval, create (once) a contractor profile from the application. Login
 * access for the contractor is granted separately by a super admin creating a
 * staff user with the `contractor` role – never automatically.
 */
export async function onContractorApplicationStatus(req: PayloadRequest, doc: ApplicationDoc) {
  if (doc.status === 'approved' && !doc.contractor) {
    const contractor = await req.payload.create({
      collection: 'contractors',
      data: {
        name: doc.name,
        contactPerson: doc.contactPerson ?? undefined,
        email: doc.email,
        phone: doc.phone,
        serviceAreas: (doc.serviceAreas ?? undefined) as never,
        specialisations: (doc.specialisations ?? undefined) as never,
        application: doc.id,
        status: 'active',
      },
      req,
      overrideAccess: true,
    })
    await req.payload.update({
      collection: 'contractor-applications',
      id: doc.id,
      data: { contractor: contractor.id },
      req,
      overrideAccess: true,
      context: { skipAudit: true },
    })
  }

  if (doc.status === 'suspended' && doc.contractor) {
    const id = typeof doc.contractor === 'object' ? doc.contractor.id : doc.contractor
    await req.payload.update({ collection: 'contractors', id, data: { status: 'suspended' }, req, overrideAccess: true })
  }

  const messages: Record<string, string> = {
    'under-review': 'Your application is now being reviewed by our projects team.',
    approved: 'Your application has been approved. Our projects team will contact you to discuss upcoming work.',
    rejected: 'Thank you for your interest. We are unable to approve your application at this time.',
    suspended: 'Your contractor registration has been suspended. Please contact our projects team.',
  }
  if (messages[doc.status]) {
    await sendNotification(req, {
      to: doc.email,
      template: `contractor-application-${doc.status}`,
      subject: `Contractor application ${doc.reference}`,
      heading: 'Contractor application update',
      paragraphs: [`Hello ${doc.contactPerson || doc.name},`, messages[doc.status]],
      table: [{ label: 'Reference', value: doc.reference }],
      relatedCollection: 'contractor-applications',
      relatedId: doc.id,
    })
  }
}
