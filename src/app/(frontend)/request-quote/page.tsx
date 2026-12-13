import type { Metadata } from 'next'
import { Clock, FileCheck2, Ruler } from 'lucide-react'

import { QuoteWizard } from '@/components/forms/QuoteWizard'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container } from '@/components/ui'
import { getServices } from '@/lib/data/content'
import { getGlobal } from '@/lib/data/site'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Request a quotation',
  description: 'Tell us about your project – ceilings, walls, glass, partitions or a full fit-out – and receive a detailed quotation.',
  path: '/request-quote',
})

type Props = { searchParams: Promise<{ service?: string; details?: string }> }

export default async function RequestQuotePage({ searchParams }: Props) {
  const [sp, services, site] = await Promise.all([searchParams, getServices(), getGlobal('site-settings', 0)])
  const defaultServiceId = services.find((s) => String(s.id) === sp.service || s.slug === sp.service)?.id
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Request a quote' }]}
        eyebrow="Quotation"
        intro="Six short steps. The more detail you share, the more accurate your quotation will be."
        title="Request a quotation"
      />
      <section className="section-y pt-10">
        <Container className="grid gap-12 lg:grid-cols-[1fr_18rem]">
          <QuoteWizard defaultDetails={typeof sp.details === 'string' ? sp.details : undefined} defaultServiceId={defaultServiceId} freeQuotes={Boolean(site.offersFreeQuotations)} services={services.map((s) => ({ id: s.id, title: s.title }))} />
          <aside className="space-y-8 text-sm lg:border-l lg:border-sand lg:pl-8">
            {[
              { icon: Clock, title: 'Response within one working day', body: 'A member of our team reviews every request personally.' },
              { icon: Ruler, title: 'Site measurement when needed', body: 'For larger or complex spaces we will suggest a site inspection before quoting.' },
              { icon: FileCheck2, title: 'Itemised quotation', body: 'Materials, labour and any additional charges are listed separately.' },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title}>
                <Icon aria-hidden className="mb-3 size-5 text-bronze-700" />
                <h2 className="font-heading text-base font-semibold">{title}</h2>
                <p className="mt-1 text-muted">{body}</p>
              </div>
            ))}
          </aside>
        </Container>
      </section>
    </>
  )
}
