import type { Metadata } from 'next'

import { CeilingPanelCalculator } from '@/components/calculators/Calculators'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container, Notice } from '@/components/ui'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({ title: 'Ceiling panel calculator', description: 'Estimate UPVC, PVC and i-Panel ceiling panels and edge profiles for your room.', path: '/calculators/ceiling' })

export default function Page() {
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Ceiling panel calculator' }]} eyebrow="Calculator" intro="Enter your room size and the panel you are considering. We choose the panel length with the least waste." title="Ceiling panel calculator" />
      <section className="section-y pt-10">
        <Container>
          <CeilingPanelCalculator />
          <Notice className="mt-10" title="About these estimates">
            Results are preliminary and area-based. They do not replace a site measurement or a cutting plan, and exclude delivery and installation.
          </Notice>
        </Container>
      </section>
    </>
  )
}
