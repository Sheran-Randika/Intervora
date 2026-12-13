import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

import { LoginForm } from '@/components/account/AuthForms'
import { Container } from '@/components/ui'
import { getCustomer } from '@/lib/data/payload'

export const metadata: Metadata = { title: 'Sign in', robots: { index: false, follow: false } }

type Props = { searchParams: Promise<{ next?: string }> }

export default async function LoginPage({ searchParams }: Props) {
  const [{ next }, customer] = await Promise.all([searchParams, getCustomer()])
  if (customer) redirect('/account')
  return (
    <Container className="section-y max-w-md">
      <h1 className="text-4xl">Sign in</h1>
      <p className="mb-8 mt-3 text-muted">Track orders and quotations, save products and check out faster.</p>
      <LoginForm next={typeof next === 'string' ? next : undefined} />
    </Container>
  )
}
