import type { Metadata } from 'next'

import { InspectionForm } from '@/components/forms/LeadForms'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container } from '@/components/ui'
import { getServices } from '@/lib/data/content'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Book a site inspection',
  description: 'Request a site visit to measure your space, review conditions and advise on materials before quoting.',
  path: '/book-site-inspection',
})

type Props = { searchParams: Promise<{ ref?: string }> }

export default async function BookInspectionPage({ searchParams }: Props) {
  const [sp, services] = await Promise.all([searchParams, getServices()])
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Book a site inspection' }]}
        eyebrow="Site inspection"
        intro="Choose a preferred date and time. Your booking is a request until our team confirms the appointment with you."
        title="Book a site inspection"
      />
      <section className="section-y pt-10">
        <Container className="max-w-3xl">
          <InspectionForm quoteReference={typeof sp.ref === 'string' ? sp.ref.slice(0, 40) : undefined} services={services.map((s) => ({ id: s.id, title: s.title }))} />
        </Container>
      </section>
    </>
  )
}
