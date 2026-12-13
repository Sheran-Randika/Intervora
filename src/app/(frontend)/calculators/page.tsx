import type { Metadata } from 'next'

import { CalculatorLinks } from '@/components/calculators/CalculatorLinks'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container } from '@/components/ui'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({ title: 'Material calculators', description: 'Estimate ceiling panels, 2×2 ceiling tiles and grid, wall panels and glass partitions for your space.', path: '/calculators' })

export default function CalculatorsPage() {
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators' }]} eyebrow="Plan" intro="Preliminary estimates for budgeting. Final quantities are confirmed after site measurement." title="Material calculators" />
      <section className="section-y pt-10"><Container><CalculatorLinks /></Container></section>
    </>
  )
}
