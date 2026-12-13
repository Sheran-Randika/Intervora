import type { Metadata } from 'next'

import { SubcontractForm } from '@/components/forms/LeadForms'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container } from '@/components/ui'
import { getServices } from '@/lib/data/content'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({ title: 'Subcontracting', description: 'Send interior packages – ceilings, partitions, glass and finishes – with tender documents and BOQs for pricing.', path: '/subcontracting' })

export default async function SubcontractingPage() {
  const services = await getServices()
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contractors', href: '/contractors' }, { label: 'Subcontracting' }]}
        eyebrow="For main contractors"
        intro="Share the scope, quantities and deadline. Tender documents are stored privately and reviewed by our projects team."
        title="Send a subcontracting opportunity"
      />
      <section className="section-y pt-10">
        <Container className="max-w-3xl"><SubcontractForm services={services.map((s) => ({ id: s.id, title: s.title }))} /></Container>
      </section>
    </>
  )
}
