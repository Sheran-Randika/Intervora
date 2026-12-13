import type { PayloadRequest } from 'payload'

type TradeDoc = { id: number; status: string; customer: number | { id: number }; companyName?: string; reference?: string }

/**
 * Keeps the customer's `trade-customer` role in sync with the trade account
 * status. Only this server hook (triggered by sales staff) can grant the role.
 */
export async function syncTradeRole(req: PayloadRequest, doc: TradeDoc) {
  const customerId = typeof doc.customer === 'object' ? doc.customer.id : doc.customer
  const customer = await req.payload.findByID({ collection: 'customers', id: customerId, depth: 0, req, overrideAccess: true })
  const current = new Set((customer.roles ?? []).filter(Boolean) as string[])
  current.add('customer')
  if (doc.status === 'approved') current.add('trade-customer')
  else current.delete('trade-customer')

  await req.payload.update({
    collection: 'customers',
    id: customerId,
    data: { roles: [...current] as ('customer' | 'trade-customer')[], tradeAccount: doc.id },
    req,
    overrideAccess: true,
  })
  await req.payload.update({
    collection: 'trade-accounts',
    id: doc.id,
    data: { reviewedAt: new Date().toISOString() },
    req,
    overrideAccess: true,
    context: { skipAudit: true },
  })

  const { sendNotification } = await import('@/lib/notifications/server')
  const statusText: Record<string, string> = {
    approved: 'has been approved. Trade pricing is now available when you are signed in.',
    rejected: 'could not be approved at this time. Our team will contact you with details.',
    suspended: 'has been suspended. Please contact our sales team.',
    'under-review': 'is now under review.',
  }
  if (statusText[doc.status]) {
    await sendNotification(req, {
      to: customer.email,
      template: 'trade-account-status',
      subject: `Trade account ${doc.reference ?? ''} – ${doc.status.replace('-', ' ')}`,
      heading: 'Trade account update',
      paragraphs: [`Your trade account application for ${doc.companyName ?? 'your company'} ${statusText[doc.status]}`],
      cta: { label: 'View your account', href: '/account/trade' },
      relatedCollection: 'trade-accounts',
      relatedId: doc.id,
    })
  }
}
