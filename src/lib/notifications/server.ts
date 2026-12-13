import type { PayloadRequest } from 'payload'

import { renderEmail, renderText, type EmailContent } from '@/emails/layout'
import { formatLKR } from '@/lib/money'
import { statusLabel } from '@/lib/commerce/order-status'

export type NotificationInput = {
  to: string
  subject: string
  template: string
  heading: string
  paragraphs: string[]
  table?: EmailContent['table']
  cta?: EmailContent['cta']
  relatedCollection?: string
  relatedId?: number | string
}

const MAX_ATTEMPTS = 5

async function branding(req: PayloadRequest) {
  const site = await req.payload.findGlobal({ slug: 'site-settings', depth: 0, req, overrideAccess: true }).catch(() => null)
  return {
    companyName: (site as { companyName?: string } | null)?.companyName || '[COMPANY_NAME]',
    siteUrl: process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
  }
}

/**
 * Logs a notification and attempts delivery. Failures are stored with the
 * error and retried by /api/notifications/retry (cron) with backoff.
 * Email delivery failure never fails the business operation that triggered it.
 */
export async function sendNotification(req: PayloadRequest, input: NotificationInput) {
  const brand = await branding(req)
  const content: EmailContent = { ...brand, heading: input.heading, paragraphs: input.paragraphs, table: input.table, cta: input.cta }
  const html = renderEmail(content)
  const text = renderText(content)

  const record = await req.payload.create({
    collection: 'notifications',
    data: {
      channel: 'email',
      to: input.to,
      subject: input.subject,
      template: input.template,
      html,
      text,
      status: 'queued',
      attempts: 0,
      relatedCollection: input.relatedCollection,
      relatedId: input.relatedId != null ? String(input.relatedId) : undefined,
    },
    req,
    overrideAccess: true,
  })
  await deliver(req, record.id)
  return record.id
}

export async function deliver(req: PayloadRequest, id: number) {
  const n = await req.payload.findByID({ collection: 'notifications', id, depth: 0, req, overrideAccess: true })
  if (n.status === 'sent') return
  const attempts = (n.attempts ?? 0) + 1
  try {
    await req.payload.sendEmail({ to: n.to, subject: n.subject, html: n.html ?? undefined, text: n.text ?? undefined })
    await req.payload.update({
      collection: 'notifications',
      id,
      data: { status: 'sent', attempts, sentAt: new Date().toISOString(), lastError: null },
      req,
      overrideAccess: true,
    })
  } catch (err) {
    const backoffMinutes = Math.min(2 ** attempts, 120)
    await req.payload.update({
      collection: 'notifications',
      id,
      data: {
        status: attempts >= MAX_ATTEMPTS ? 'failed' : 'retrying',
        attempts,
        lastError: err instanceof Error ? err.message.slice(0, 500) : 'Unknown error',
        nextAttemptAt: new Date(Date.now() + backoffMinutes * 60_000).toISOString(),
      },
      req,
      overrideAccess: true,
    })
    req.payload.logger.warn({ msg: `Email delivery failed (attempt ${attempts})`, notification: id })
  }
}

export async function retryDueNotifications(req: PayloadRequest) {
  const { docs } = await req.payload.find({
    collection: 'notifications',
    where: { and: [{ status: { equals: 'retrying' } }, { nextAttemptAt: { less_than_equal: new Date().toISOString() } }] },
    limit: 50,
    depth: 0,
    req,
    overrideAccess: true,
  })
  for (const n of docs) await deliver(req, n.id)
  return docs.length
}

/** Staff recipients from NotificationSettings, falling back to the contact email. */
export async function staffRecipients(req: PayloadRequest, kind: 'sales' | 'projects' | 'trade' | 'contractors' | 'orders') {
  const settings = (await req.payload
    .findGlobal({ slug: 'notification-settings', depth: 0, req, overrideAccess: true })
    .catch(() => null)) as Record<string, string | null | undefined> | null
  const contact = (await req.payload.findGlobal({ slug: 'contact-settings', depth: 0, req, overrideAccess: true }).catch(() => null)) as {
    email?: string
  } | null
  const list = settings?.[`${kind}Recipients`] || settings?.defaultRecipients || contact?.email || ''
  return list
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

export async function notifyStaff(req: PayloadRequest, kind: Parameters<typeof staffRecipients>[1], input: Omit<NotificationInput, 'to'>) {
  const recipients = await staffRecipients(req, kind)
  for (const to of recipients) await sendNotification(req, { ...input, to })
}

type OrderDoc = {
  id: number
  reference: string
  status: string
  totalMinor: number
  trackingInfo?: string | null
  contact: { name: string; email: string }
}

export async function notifyOrderStatus(req: PayloadRequest, order: OrderDoc) {
  const messages: Record<string, string> = {
    'payment-confirmed': 'We have received your payment. Your order is being prepared.',
    processing: 'Your order is being prepared.',
    'ready-for-pickup': 'Your order is ready for collection. Please bring your order reference.',
    dispatched: order.trackingInfo ? `Your order has been dispatched. Tracking: ${order.trackingInfo}` : 'Your order has been dispatched.',
    delivered: 'Your order has been delivered. Thank you for choosing us.',
    cancelled: 'Your order has been cancelled. If you have already paid, our team will contact you about the refund.',
    refunded: 'Your refund has been processed.',
  }
  const message = messages[order.status]
  if (!message) return
  await sendNotification(req, {
    to: order.contact.email,
    template: `order-${order.status}`,
    subject: `Order ${order.reference}: ${statusLabel(order.status)}`,
    heading: `Order ${statusLabel(order.status).toLowerCase()}`,
    paragraphs: [`Hello ${order.contact.name},`, message],
    table: [
      { label: 'Order reference', value: order.reference },
      { label: 'Order total', value: formatLKR(order.totalMinor) },
    ],
    cta: { label: 'Track your order', href: '/track-order' },
    relatedCollection: 'orders',
    relatedId: order.id,
  })
}
