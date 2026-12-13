import type { Metadata } from 'next'
import { Download } from 'lucide-react'
import { notFound } from 'next/navigation'

import { QuotationResponse } from '@/components/account/AccountForms'
import { Notice } from '@/components/ui'
import { asCustomer } from '@/lib/data/account'
import { formatLKR, fromMilli } from '@/lib/money'
import type { QuotationSnapshot } from '@/lib/quotations/pdf'
import { formatDate } from '@/lib/utils/time'

export const metadata: Metadata = { title: 'Quotation' }

type Props = { params: Promise<{ id: string }> }

export default async function QuotationPage({ params }: Props) {
  const id = Number((await params).id)
  if (!Number.isInteger(id) || id < 1) notFound()
  const { payload, user } = await asCustomer()
  const { docs } = await payload.find({ collection: 'quotations', where: { id: { equals: id } }, limit: 1, depth: 0, overrideAccess: false, user })
  const q = docs[0]
  if (!q) notFound()
  // Customers see the immutable snapshot that was sent, never the working draft.
  const { docs: versions } = await payload.find({ collection: 'quotation-versions', where: { quotation: { equals: id } }, sort: '-version', limit: 20, depth: 0, overrideAccess: false, user })
  const latest = versions[0]
  if (!latest) notFound()
  const s = latest.snapshot as QuotationSnapshot
  const expired = q.validUntil ? new Date(q.validUntil) < new Date() : false

  return (
    <article className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Quotation {s.reference} · version {s.version}</p>
          <h2 className="mt-1 font-heading text-3xl">{s.title}</h2>
          <p className="mt-1 text-sm text-muted">Issued {formatDate(s.issuedAt)} · valid until {formatDate(s.validUntil)}</p>
        </div>
        <a className="inline-flex items-center gap-2 border border-charcoal px-4 py-2.5 text-sm hover:bg-charcoal hover:text-ivory" href={`/api/quotation-actions/${id}/pdf?version=${s.version}`}>
          <Download aria-hidden className="size-4" /> Download PDF
        </a>
      </header>
      {s.customerMessage ? <p className="whitespace-pre-line">{s.customerMessage}</p> : null}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[36rem] text-sm">
          <caption className="sr-only">Quotation items</caption>
          <thead><tr className="border-b border-charcoal text-left"><th className="py-2 font-medium" scope="col">Description</th><th className="py-2 text-right font-medium" scope="col">Qty</th><th className="py-2 text-right font-medium" scope="col">Rate</th><th className="py-2 text-right font-medium" scope="col">Amount</th></tr></thead>
          <tbody className="divide-y divide-sand">
            {s.items.map((i, n) => (
              <tr key={n}>
                <td className="py-3">{i.description}<span className="block text-xs capitalize text-muted">{i.kind}</span></td>
                <td className="py-3 text-right tabular-nums">{fromMilli(i.quantityMilli)} {i.unit}</td>
                <td className="py-3 text-right tabular-nums">{formatLKR(i.unitPriceMinor)}</td>
                <td className="py-3 text-right tabular-nums">{formatLKR(i.lineTotalMinor)}</td>
              </tr>
            ))}
            {s.additionalCharges.map((c, n) => (
              <tr key={`c${n}`}><td className="py-3" colSpan={3}>{c.label}</td><td className="py-3 text-right tabular-nums">{formatLKR(c.amountMinor)}</td></tr>
            ))}
          </tbody>
          <tfoot className="text-right">
            {s.discountMinor ? <tr><td className="pt-3 text-muted" colSpan={3}>Discount</td><td className="pt-3 tabular-nums">− {formatLKR(s.discountMinor)}</td></tr> : null}
            {s.totals?.taxMinor ? <tr><td className="text-muted" colSpan={3}>Tax ({s.taxRateBps / 100}%)</td><td className="tabular-nums">{formatLKR(s.totals.taxMinor)}</td></tr> : null}
            <tr className="font-heading text-xl font-semibold"><td className="pt-3" colSpan={3}>Total</td><td className="pt-3 tabular-nums">{formatLKR(s.totalMinor)}</td></tr>
          </tfoot>
        </table>
      </div>
      {s.estimatedTimeline ? <p className="text-sm"><span className="text-muted">Estimated timeline:</span> {s.estimatedTimeline}</p> : null}
      {s.terms ? <details className="border border-sand bg-white p-4 text-sm"><summary className="cursor-pointer font-medium">Terms and conditions</summary><p className="mt-3 whitespace-pre-line text-muted">{s.terms}</p></details> : null}

      {q.status === 'sent' && !expired ? <QuotationResponse quotationId={id} /> : null}
      {q.status === 'sent' && expired ? <Notice tone="warning">This quotation has expired. Contact us for an updated price.</Notice> : null}
      {q.status === 'accepted' ? <Notice tone="success">You accepted this quotation. Our team will contact you to confirm the schedule and any deposit.</Notice> : null}
      {q.status === 'revision-requested' ? <Notice>You asked for changes. We will send a revised quotation.</Notice> : null}

      {versions.length > 1 ? (
        <section>
          <h3 className="eyebrow mb-2">Previous versions</h3>
          <ul className="text-sm">
            {versions.slice(1).map((v) => <li key={v.id}><a className="underline underline-offset-4" href={`/api/quotation-actions/${id}/pdf?version=${v.version}`}>{v.label}</a></li>)}
          </ul>
        </section>
      ) : null}
    </article>
  )
}
