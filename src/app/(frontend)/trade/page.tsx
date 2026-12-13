import type { Metadata } from 'next'
import { BadgePercent, FileSpreadsheet, History, Truck } from 'lucide-react'

import { Img } from '@/components/common'
import { PageHeader } from '@/components/layout/PageHeader'
import { ButtonLink, Container } from '@/components/ui'
import { getMediaByPrefix } from '@/lib/data/site'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({ title: 'Trade accounts', description: 'Account pricing and bulk quotations for contractors, architects, interior designers and developers.', path: '/trade' })

const BENEFITS = [
  { icon: BadgePercent, title: 'Account pricing', body: 'Approved accounts see their agreed pricing when signed in.' },
  { icon: FileSpreadsheet, title: 'Bulk quotations', body: 'Send BOQs and quantities for project pricing.' },
  { icon: Truck, title: 'Coordinated delivery', body: 'Site deliveries scheduled around your programme.' },
  { icon: History, title: 'Order history', body: 'Orders, quotations and documents in one account.' },
]

export default async function TradePage() {
  const [banner, studio] = await Promise.all([getMediaByPrefix('contractors-banner'), getMediaByPrefix('about-studio')])
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contractors', href: '/contractors' }, { label: 'Trade accounts' }]}
        eyebrow="Trade"
        image={banner}
        intro="Each application is reviewed by our sales team. Pricing terms are agreed individually."
        title="Trade accounts"
      >
        <ButtonLink href="/trade/apply" size="lg" variant={banner ? 'inverse' : 'primary'}>Apply for a trade account</ButtonLink>
      </PageHeader>
      <section className="section-y">
        <Container>
          <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map(({ icon: Icon, title, body }) => (
              <li className="border-t border-charcoal pt-6" key={title}>
                <Icon aria-hidden className="mb-4 size-5 text-bronze-700" />
                <h2 className="font-heading text-lg font-semibold">{title}</h2>
                <p className="mt-2 text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      {studio ? (
        <section className="section-y bg-white" id="bulk-pricing">
          <Container className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Img aspect="aspect-[16/10]" media={studio} sizes="(min-width: 1024px) 55vw, 100vw" />
            </div>
            <div className="lg:col-span-5">
              <p className="eyebrow mb-4">Project supply</p>
              <h2 className="text-3xl md:text-4xl">Built for architects, designers and contractors</h2>
              <p className="mt-4 text-muted">
                Whether you are specifying finishes for a single residence or procuring ceilings, partitions and hardware across a commercial development, our trade desk prepares itemised project pricing and sample sets.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/trade/apply">Apply online</ButtonLink>
                <ButtonLink href="/request-quote" variant="secondary">Request bulk quotation</ButtonLink>
              </div>
            </div>
          </Container>
        </section>
      ) : null}
    </>
  )
}
