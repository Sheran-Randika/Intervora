import type { Metadata } from 'next'

import { TradeApplicationForm } from '@/components/forms/LeadForms'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container } from '@/components/ui'
import { getAllCategories } from '@/lib/data/catalogue'
import { getCustomer } from '@/lib/data/payload'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({ title: 'Apply for a trade account', path: '/trade/apply' })

export default async function TradeApplyPage() {
  const [customer, categories] = await Promise.all([getCustomer(), getAllCategories()])
  const topLevel = categories.filter((c) => !c.parent)
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: 'Trade', href: '/trade' }, { label: 'Apply' }]} eyebrow="Trade" title="Apply for a trade account" />
      <section className="section-y pt-10">
        <Container className="max-w-3xl">
          <TradeApplicationForm categories={topLevel.map((c) => ({ id: c.id, title: c.title }))} signedIn={Boolean(customer)} />
        </Container>
      </section>
    </>
  )
}
