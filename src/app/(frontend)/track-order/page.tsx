import type { Metadata } from 'next'
import Link from 'next/link'

import { TrackOrderForm } from '@/components/commerce/TrackOrderForm'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container } from '@/components/ui'

export const metadata: Metadata = { title: 'Track your order', robots: { index: false, follow: true } }

export default function TrackOrderPage() {
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: 'Track order' }]} intro="Enter your order reference and the email address you used at checkout." title="Track your order" />
      <section className="section-y pt-10">
        <Container className="max-w-xl">
          <TrackOrderForm />
          <p className="mt-8 text-sm text-muted">Have an account? <Link className="link-underline" href="/account/orders">See all your orders</Link>.</p>
        </Container>
      </section>
    </>
  )
}
