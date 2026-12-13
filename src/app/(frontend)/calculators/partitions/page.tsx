import type { Metadata } from 'next'

import { PartitionEstimator } from '@/components/calculators/Calculators'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container, Notice } from '@/components/ui'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({ title: 'Glass partition estimator', description: 'Prepare a glass partition enquiry with area, doors, glass and hardware preferences.', path: '/calculators/partitions' })

export default function Page() {
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Glass partition estimator' }]} eyebrow="Calculator" intro="Describe the partition you have in mind. Our team will review structure, glazing and hardware before quoting." title="Glass partition estimator" />
      <section className="section-y pt-10">
        <Container>
          <PartitionEstimator />
          <Notice className="mt-10" title="About these estimates">
            Results are preliminary and area-based. They do not replace a site measurement or a cutting plan, and exclude delivery and installation.
          </Notice>
        </Container>
      </section>
    </>
  )
}
