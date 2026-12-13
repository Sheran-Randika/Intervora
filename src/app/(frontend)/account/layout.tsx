import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

import { AccountNav } from '@/components/account/AccountNav'
import { Container } from '@/components/ui'
import { getCustomer } from '@/lib/data/payload'

export const metadata: Metadata = { title: { default: 'My account', template: '%s · My account' }, robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const customer = await getCustomer()
  if (!customer) redirect('/login?next=/account')
  return (
    <Container className="section-y pt-10">
      <p className="eyebrow mb-2">My account</p>
      <h1 className="mb-10 text-4xl">Hello, {customer.name.split(' ')[0]}</h1>
      <div className="grid gap-10 lg:grid-cols-[14rem_1fr]">
        <AccountNav />
        <div className="min-w-0">{children}</div>
      </div>
    </Container>
  )
}
