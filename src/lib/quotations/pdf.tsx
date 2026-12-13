import { Document, Page, StyleSheet, Text, View, renderToBuffer } from '@react-pdf/renderer'

import { formatLKR } from '@/lib/money'
import { formatDate } from '@/lib/utils/time'

export type QuotationSnapshot = {
  reference: string
  title: string
  version: number
  issuedAt: string
  validUntil?: string | null
  estimatedTimeline?: string | null
  contact?: { name?: string; companyName?: string | null; email?: string; phone?: string } | null
  items: { kind: string; description: string; quantityMilli: number; unit?: string | null; unitPriceMinor: number; lineTotalMinor: number }[]
  additionalCharges: { label: string; amountMinor: number }[]
  discountMinor: number
  taxRateBps: number
  totals?: { subtotalMinor?: number | null; taxMinor?: number | null } | null
  totalMinor: number
  terms?: string
  customerMessage?: string
}

const c = { charcoal: '#1C2522', ivory: '#F7F5F0', bronze: '#A78660', sand: '#D9CBB8', muted: '#686C68' }

const s = StyleSheet.create({
  page: { padding: 40, fontSize: 9.5, fontFamily: 'Helvetica', color: c.charcoal },
  header: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 2, borderBottomColor: c.charcoal, paddingBottom: 14 },
  company: { fontSize: 15, fontFamily: 'Helvetica-Bold', letterSpacing: 1.5, textTransform: 'uppercase' },
  small: { color: c.muted, fontSize: 8.5, lineHeight: 1.5 },
  title: { fontSize: 20, fontFamily: 'Helvetica-Bold', marginTop: 22 },
  eyebrow: { fontSize: 8, color: c.bronze, letterSpacing: 1.5, textTransform: 'uppercase', marginTop: 18, marginBottom: 6 },
  row: { flexDirection: 'row', borderBottomWidth: 0.5, borderBottomColor: c.sand, paddingVertical: 6 },
  th: { flexDirection: 'row', backgroundColor: c.ivory, paddingVertical: 6, fontFamily: 'Helvetica-Bold', fontSize: 8.5 },
  cDesc: { flex: 5, paddingHorizontal: 4 },
  cQty: { flex: 1.4, textAlign: 'right', paddingHorizontal: 4 },
  cUnit: { flex: 1, paddingHorizontal: 4 },
  cPrice: { flex: 1.8, textAlign: 'right', paddingHorizontal: 4 },
  cTotal: { flex: 2, textAlign: 'right', paddingHorizontal: 4 },
  totals: { marginTop: 10, marginLeft: 'auto', width: 230 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 3 },
  grand: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1.5, borderTopColor: c.charcoal, paddingTop: 6, marginTop: 4, fontFamily: 'Helvetica-Bold', fontSize: 11 },
  footer: { position: 'absolute', bottom: 24, left: 40, right: 40, flexDirection: 'row', justifyContent: 'space-between', color: c.muted, fontSize: 7.5 },
})

const qty = (milli: number) => (milli / 1000).toLocaleString('en-LK', { maximumFractionDigits: 3 })

type Site = { companyName?: string | null; legalName?: string | null }
type Contact = { phone?: string | null; email?: string | null; address?: { line1?: string | null; line2?: string | null; city?: string | null } | null }

export function QuotationDocument({ snapshot: q, site, contact }: { snapshot: QuotationSnapshot; site: Site; contact: Contact }) {
  const company = site.companyName || '[COMPANY_NAME]'
  const address = [contact.address?.line1, contact.address?.line2, contact.address?.city].filter(Boolean).join(', ')
  return (
    <Document title={`${q.reference} v${q.version}`} author={company}>
      <Page size="A4" style={s.page}>
        <View style={s.header}>
          <View>
            <Text style={s.company}>{company}</Text>
            {site.legalName ? <Text style={s.small}>{site.legalName}</Text> : null}
            {address ? <Text style={s.small}>{address}</Text> : null}
            <Text style={s.small}>{[contact.phone, contact.email].filter(Boolean).join('  ·  ')}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 12 }}>QUOTATION</Text>
            <Text style={s.small}>{q.reference} · version {q.version}</Text>
            <Text style={s.small}>Issued {formatDate(q.issuedAt)}</Text>
            {q.validUntil ? <Text style={s.small}>Valid until {formatDate(q.validUntil)}</Text> : null}
          </View>
        </View>

        <Text style={s.title}>{q.title}</Text>

        <Text style={s.eyebrow}>Prepared for</Text>
        <Text>{q.contact?.name}</Text>
        {q.contact?.companyName ? <Text>{q.contact.companyName}</Text> : null}
        <Text style={s.small}>{[q.contact?.phone, q.contact?.email].filter(Boolean).join('  ·  ')}</Text>

        {q.customerMessage ? (
          <>
            <Text style={s.eyebrow}>Notes</Text>
            <Text style={{ lineHeight: 1.5 }}>{q.customerMessage}</Text>
          </>
        ) : null}

        <Text style={s.eyebrow}>Scope and pricing</Text>
        <View style={s.th}>
          <Text style={s.cDesc}>Description</Text>
          <Text style={s.cQty}>Qty</Text>
          <Text style={s.cUnit}>Unit</Text>
          <Text style={s.cPrice}>Unit price</Text>
          <Text style={s.cTotal}>Amount</Text>
        </View>
        {q.items.map((i, n) => (
          <View key={n} style={s.row} wrap={false}>
            <Text style={s.cDesc}>{i.description}</Text>
            <Text style={s.cQty}>{qty(i.quantityMilli)}</Text>
            <Text style={s.cUnit}>{i.unit ?? ''}</Text>
            <Text style={s.cPrice}>{formatLKR(i.unitPriceMinor, { showCents: true })}</Text>
            <Text style={s.cTotal}>{formatLKR(i.lineTotalMinor, { showCents: true })}</Text>
          </View>
        ))}
        {q.additionalCharges.map((a, n) => (
          <View key={`a${n}`} style={s.row} wrap={false}>
            <Text style={s.cDesc}>{a.label}</Text>
            <Text style={s.cQty} />
            <Text style={s.cUnit} />
            <Text style={s.cPrice} />
            <Text style={s.cTotal}>{formatLKR(a.amountMinor, { showCents: true })}</Text>
          </View>
        ))}

        <View style={s.totals} wrap={false}>
          <View style={s.totalRow}>
            <Text>Subtotal</Text>
            <Text>{formatLKR(q.totals?.subtotalMinor ?? 0, { showCents: true })}</Text>
          </View>
          {q.discountMinor ? (
            <View style={s.totalRow}>
              <Text>Discount</Text>
              <Text>-{formatLKR(q.discountMinor, { showCents: true })}</Text>
            </View>
          ) : null}
          {q.taxRateBps ? (
            <View style={s.totalRow}>
              <Text>Tax ({q.taxRateBps / 100}%)</Text>
              <Text>{formatLKR(q.totals?.taxMinor ?? 0, { showCents: true })}</Text>
            </View>
          ) : null}
          <View style={s.grand}>
            <Text>Total (LKR)</Text>
            <Text>{formatLKR(q.totalMinor, { showCents: true })}</Text>
          </View>
        </View>

        {q.estimatedTimeline ? (
          <>
            <Text style={s.eyebrow}>Estimated timeline</Text>
            <Text>{q.estimatedTimeline}</Text>
          </>
        ) : null}
        {q.terms ? (
          <>
            <Text style={s.eyebrow}>Terms and conditions</Text>
            <Text style={{ lineHeight: 1.5, color: c.muted }}>{q.terms}</Text>
          </>
        ) : null}

        <View style={s.footer} fixed>
          <Text>{company}</Text>
          <Text render={({ pageNumber, totalPages }) => `${q.reference} v${q.version} · page ${pageNumber} of ${totalPages}`} />
        </View>
      </Page>
    </Document>
  )
}

export async function renderQuotationPdf(args: { snapshot: QuotationSnapshot; site: Site; contact: Contact }): Promise<Buffer> {
  return renderToBuffer(<QuotationDocument {...args} />)
}
