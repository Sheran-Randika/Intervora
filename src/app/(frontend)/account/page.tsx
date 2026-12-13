import Link from 'next/link'

import { statusLabel } from '@/lib/commerce/order-status'
import { asCustomer, findOwn } from '@/lib/data/account'
import { formatLKR } from '@/lib/money'
import { formatDate } from '@/lib/utils/time'
import type { Order, Quotation, SiteInspection } from '@/payload-types'

export default async function AccountOverview() {
  const { customer } = await asCustomer()
  const [orders, quotations, inspections] = await Promise.all([
    findOwn<Order>('orders', { limit: 3 }),
    findOwn<Quotation>('quotations', { limit: 3, sort: '-updatedAt' }),
    findOwn<SiteInspection>('site-inspections', { limit: 3 }),
  ])
  const awaiting = quotations.docs.filter((q) => q.status === 'sent')
  return (
    <div className="space-y-12">
      {awaiting.length ? (
        <div className="border border-bronze bg-white p-5">
          <p className="font-medium">You have {awaiting.length} quotation{awaiting.length > 1 ? 's' : ''} awaiting your response.</p>
          <Link className="mt-2 inline-block text-sm underline underline-offset-4" href={`/account/quotations/${awaiting[0].id}`}>Review now</Link>
        </div>
      ) : null}
      <Section empty="No orders yet." href="/account/orders" title="Recent orders">
        {orders.docs.map((o) => (
          <Row href={`/account/orders/${o.id}`} key={o.id} meta={`${formatDate(o.createdAt)} · ${statusLabel(o.status)}`} title={o.reference ?? ''} value={formatLKR(o.totalMinor)} />
        ))}
      </Section>
      <Section empty="No quotations yet." href="/account/quotations" title="Quotations">
        {quotations.docs.map((q) => (
          <Row href={`/account/quotations/${q.id}`} key={q.id} meta={`${q.title} · ${q.status.replace('-', ' ')}`} title={q.reference ?? ''} value={q.totalMinor != null ? formatLKR(q.totalMinor) : ''} />
        ))}
      </Section>
      <Section empty="No site inspections booked." href="/account/inspections" title="Site inspections">
        {inspections.docs.map((i) => (
          <Row href="/account/inspections" key={i.id} meta={`${i.location?.city ?? ''} · ${String(i.status).replace('-', ' ')}`} title={i.reference ?? ''} value={formatDate(i.scheduledAt ?? i.preferredDate)} />
        ))}
      </Section>
      {!customer.phone ? <p className="text-sm text-muted">Add a mobile number in <Link className="underline" href="/account/profile">your profile</Link> so our team can reach you about deliveries.</p> : null}
    </div>
  )
}

function Section({ title, href, empty, children }: { title: string; href: string; empty: string; children: React.ReactNode[] }) {
  return (
    <section>
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="font-heading text-xl">{title}</h2>
        <Link className="text-sm underline underline-offset-4" href={href}>View all</Link>
      </div>
      {children.length ? <ul className="divide-y divide-sand border-y border-sand">{children}</ul> : <p className="text-sm text-muted">{empty}</p>}
    </section>
  )
}

function Row({ href, title, meta, value }: { href: string; title: string; meta: string; value: string }) {
  return (
    <li>
      <Link className="flex items-center justify-between gap-4 py-3 hover:bg-white" href={href}>
        <span><span className="block font-medium">{title}</span><span className="block text-sm capitalize text-muted">{meta}</span></span>
        <span className="text-sm tabular-nums">{value}</span>
      </Link>
    </li>
  )
}
