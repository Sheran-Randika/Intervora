import type { Metadata } from 'next'

import { ContractorApplicationForm } from '@/components/forms/LeadForms'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container } from '@/components/ui'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({ title: 'Apply as an installer', description: 'Apply to join our network of ceiling, partition, glass and aluminium installers.', path: '/contractors/apply' })

export default function ContractorApplyPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contractors', href: '/contractors' }, { label: 'Apply' }]}
        eyebrow="Installer network"
        intro="Tell us about your experience and team. Documents you upload are stored privately and seen only by our projects team."
        title="Apply as an installer"
      />
      <section className="section-y pt-10">
        <Container className="max-w-3xl"><ContractorApplicationForm /></Container>
      </section>
    </>
  )
}
