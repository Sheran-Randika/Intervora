import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'

import { RegisterForm } from '@/components/account/AuthForms'
import { Container } from '@/components/ui'
import { getCustomer } from '@/lib/data/payload'

export const metadata: Metadata = { title: 'Create an account', robots: { index: false, follow: false } }

export default async function RegisterPage() {
  if (await getCustomer()) redirect('/account')
  return (
    <Container className="section-y max-w-md">
      <h1 className="text-4xl">Create an account</h1>
      <p className="mb-8 mt-3 text-muted">Already registered? <Link className="link-underline" href="/login">Sign in</Link>.</p>
      <RegisterForm />
    </Container>
  )
}
