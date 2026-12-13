import type { Metadata } from 'next'

import { WallPanelCalculator } from '@/components/calculators/Calculators'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container, Notice } from '@/components/ui'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({ title: 'Wall panel calculator', description: 'Estimate wall panels for feature walls and cladding, with doors and windows deducted.', path: '/calculators/wall-panels' })

export default function Page() {
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Wall panel calculator' }]} eyebrow="Calculator" intro="Measure the wall, add any doors or windows, and choose your panel size." title="Wall panel calculator" />
      <section className="section-y pt-10">
        <Container>
          <WallPanelCalculator />
          <Notice className="mt-10" title="About these estimates">
            Results are preliminary and area-based. They do not replace a site measurement or a cutting plan, and exclude delivery and installation.
          </Notice>
        </Container>
      </section>
    </>
  )
}
