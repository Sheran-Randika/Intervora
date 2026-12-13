import type { PayloadRequest } from 'payload'

import { formatDateTime } from '@/lib/utils/time'
import { sendNotification } from '@/lib/notifications/server'

type InspectionDoc = {
  id: number
  reference: string
  status: string
  scheduledAt?: string | null
  contact: { name: string; email: string }
}

export async function notifyInspectionStatus(req: PayloadRequest, doc: InspectionDoc) {
  const when = doc.scheduledAt ? formatDateTime(doc.scheduledAt) : null
  const text: Record<string, string> = {
    confirmed: when ? `Your site inspection is confirmed for ${when} (Sri Lanka time).` : 'Your site inspection is confirmed. We will call you to agree a time.',
    rescheduled: when ? `Your site inspection has been rescheduled to ${when} (Sri Lanka time).` : 'Your site inspection has been rescheduled. We will contact you shortly.',
    cancelled: 'Your site inspection has been cancelled. Please contact us if you would like to arrange a new date.',
  }
  if (!text[doc.status]) return
  await sendNotification(req, {
    to: doc.contact.email,
    template: `inspection-${doc.status}`,
    subject: `Site inspection ${doc.reference}: ${doc.status}`,
    heading: 'Site inspection update',
    paragraphs: [`Hello ${doc.contact.name},`, text[doc.status]],
    table: [{ label: 'Reference', value: doc.reference }],
    cta: { label: 'View in your account', href: '/account/inspections' },
    relatedCollection: 'site-inspections',
    relatedId: doc.id,
  })
}
