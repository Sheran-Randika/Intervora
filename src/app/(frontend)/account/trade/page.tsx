import type { Metadata } from 'next'
import Link from 'next/link'

import { Badge, ButtonLink, Notice } from '@/components/ui'
import { findOwn } from '@/lib/data/account'
import { formatDate } from '@/lib/utils/time'
import type { TradeAccount } from '@/payload-types'

export const metadata: Metadata = { title: 'Trade account' }

const STATUS: Record<string, string> = { pending: 'Received', 'under-review': 'Under review', approved: 'Approved', rejected: 'Not approved', suspended: 'Suspended' }

export default async function TradeAccountPage() {
  const { docs } = await findOwn<TradeAccount>('trade-accounts', { limit: 1 })
  const account = docs[0]
  if (!account) {
    return (
      <div className="max-w-xl">
        <h2 className="mb-3 font-heading text-2xl">Trade account</h2>
        <p className="text-muted">Contractors, designers, architects and developers can apply for account pricing and bulk quotations.</p>
        <ButtonLink className="mt-6" href="/trade/apply">Apply for a trade account</ButtonLink>
      </div>
    )
  }
  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-2xl">{account.companyName}</h2>
        <Badge tone={account.status === 'approved' ? 'success' : 'warning'}>{STATUS[account.status as string] ?? account.status}</Badge>
      </div>
      <p className="text-sm text-muted">Reference {account.reference} · applied {formatDate(account.createdAt)}</p>
      {account.status === 'approved' ? <Notice tone="success">Your trade pricing is applied automatically in the cart when you are signed in.</Notice> : null}
      {account.status === 'suspended' ? <Notice tone="warning">This account is currently suspended. Please <Link className="underline" href="/contact">contact us</Link>.</Notice> : null}
      {account.status === 'pending' || account.status === 'under-review' ? <Notice>We review applications within a few working days and will email you the outcome.</Notice> : null}
    </div>
  )
}
