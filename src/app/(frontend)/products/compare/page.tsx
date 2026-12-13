import type { Metadata } from 'next'
import Link from 'next/link'

import { labelFor } from '@/components/cards'
import { Availability, Img, Price } from '@/components/common'
import { PageHeader } from '@/components/layout/PageHeader'
import { ButtonLink, Container } from '@/components/ui'
import { getProductBySlug, getProductCards } from '@/lib/data/catalogue'

export const metadata: Metadata = { title: 'Compare products', robots: { index: false, follow: true } }

type Props = { searchParams: Promise<{ ids?: string }> }

export default async function ComparePage({ searchParams }: Props) {
  const { ids } = await searchParams
  const list = [...new Set((ids ?? '').split(',').map(Number).filter((n) => Number.isInteger(n) && n > 0))].slice(0, 4)
  const cards = await getProductCards(list)
  const details = await Promise.all(cards.map((c) => getProductBySlug(c.slug)))
  const rows: { label: string; value: (i: number) => React.ReactNode }[] = [
    { label: 'Price', value: (i) => <Price priceMinor={cards[i].priceMinor} pricingUnit={cards[i].pricingUnit} salePriceMinor={cards[i].salePriceMinor} sellingMode={cards[i].sellingMode} size="sm" /> },
    { label: 'Availability', value: (i) => <Availability value={cards[i].availability} /> },
    { label: 'Material', value: (i) => labelFor(details[i]?.product.material) },
    { label: 'Finish', value: (i) => labelFor(details[i]?.product.finish) },
    { label: 'Colour', value: (i) => details[i]?.product.colour },
    { label: 'Size', value: (i) => details[i]?.product.dimensions?.nominalSize },
    { label: 'Thickness', value: (i) => (details[i]?.product.dimensions?.thicknessMm ? `${details[i]!.product.dimensions!.thicknessMm} mm` : null) },
    { label: 'Coverage', value: (i) => details[i]?.product.coverage },
    { label: 'Applications', value: (i) => (details[i]?.product.applicationAreas ?? []).map(labelFor).join(', ') },
  ]
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: 'Products', href: '/products' }, { label: 'Compare' }]} title="Compare products" />
      <section className="section-y pt-10">
        <Container>
          {cards.length < 2 ? (
            <div className="text-muted">
              <p>Select at least two products to compare.</p>
              <ButtonLink className="mt-6" href="/products" variant="secondary">Browse products</ButtonLink>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[40rem] table-fixed border-collapse text-sm">
                <caption className="sr-only">Product comparison</caption>
                <thead>
                  <tr>
                    <th className="w-36" scope="col"><span className="sr-only">Attribute</span></th>
                    {cards.map((c) => (
                      <th className="p-3 text-left align-top font-normal" key={c.id} scope="col">
                        <Img aspect="aspect-square" media={c.image} sizes="15rem" />
                        <Link className="mt-3 block font-heading text-base font-semibold hover:underline" href={`/products/${c.slug}`}>{c.title}</Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr className="border-t border-sand" key={r.label}>
                      <th className="p-3 text-left font-medium text-muted" scope="row">{r.label}</th>
                      {cards.map((c, i) => <td className="p-3 align-top" key={c.id}>{r.value(i) || '—'}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
