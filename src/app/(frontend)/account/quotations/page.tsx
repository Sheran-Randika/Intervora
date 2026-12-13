import type { Metadata } from 'next'
import Link from 'next/link'

import { Badge } from '@/components/ui'
import { findOwn } from '@/lib/data/account'
import { formatLKR } from '@/lib/money'
import { formatDate } from '@/lib/utils/time'
import type { QuoteRequest, Quotation } from '@/payload-types'

export const metadata: Metadata = { title: 'Quotations' }

const STATUS: Record<string, string> = { sent: 'Awaiting your response', 'revision-requested': 'Revision requested', accepted: 'Accepted', rejected: 'Declined', expired: 'Expired' }

export default async function QuotationsPage() {
  const [quotations, requests] = await Promise.all([findOwn<Quotation>('quotations', { limit: 50, sort: '-updatedAt' }), findOwn<QuoteRequest>('quote-requests', { limit: 20 })])
  return (
    <div className="space-y-12">
      <section>
        <h2 className="mb-4 font-heading text-2xl">Quotations</h2>
        {quotations.docs.length ? (
          <ul className="divide-y divide-sand border-y border-sand">
            {quotations.docs.map((q) => (
              <li key={q.id}>
                <Link className="flex flex-wrap items-center justify-between gap-3 py-4 hover:bg-white" href={`/account/quotations/${q.id}`}>
                  <span><span className="block font-medium">{q.reference} · {q.title}</span><span className="text-sm text-muted">Valid until {formatDate(q.validUntil)}</span></span>
                  <span className="flex items-center gap-4"><Badge tone={q.status === 'sent' ? 'accent' : 'neutral'}>{STATUS[q.status] ?? q.status}</Badge><span className="tabular-nums">{q.totalMinor != null ? formatLKR(q.totalMinor) : ''}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-muted">Quotations we send you will appear here.</p>}
      </section>
      <section>
        <h2 className="mb-4 font-heading text-2xl">Quote requests</h2>
        {requests.docs.length ? (
          <ul className="divide-y divide-sand border-y border-sand text-sm">
            {requests.docs.map((r) => (
              <li className="flex justify-between gap-4 py-3" key={r.id}><span className="font-medium">{r.reference}</span><span className="capitalize text-muted">{String(r.status).replace(/-/g, ' ')} · {formatDate(r.createdAt)}</span></li>
            ))}
          </ul>
        ) : <p className="text-sm text-muted">No quote requests yet. <Link className="underline" href="/request-quote">Request a quote</Link>.</p>}
      </section>
    </div>
  )
}
