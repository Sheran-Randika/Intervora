import type { Metadata } from 'next'

import { CeilingTileCalculator } from '@/components/calculators/Calculators'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container, Notice } from '@/components/ui'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({ title: '2×2 ceiling tile calculator', description: 'Estimate ceiling tiles, main tees, cross tees and wall angle for metric 600 mm or imperial 2 ft grids.', path: '/calculators/ceiling-tiles' })

export default function Page() {
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: '2×2 ceiling tile calculator' }]} eyebrow="Calculator" intro="Tiles and suspended grid components for metric 600 mm or imperial 2 ft systems." title="2×2 ceiling tile calculator" />
      <section className="section-y pt-10">
        <Container>
          <CeilingTileCalculator />
          <Notice className="mt-10" title="About these estimates">
            Results are preliminary and area-based. They do not replace a site measurement or a cutting plan, and exclude delivery and installation.
          </Notice>
        </Container>
      </section>
    </>
  )
}
