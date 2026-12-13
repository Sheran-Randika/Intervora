import type { Metadata } from 'next'
import Link from 'next/link'

import { ResetPasswordForm } from '@/components/account/AuthForms'
import { Container, Notice } from '@/components/ui'

export const metadata: Metadata = { title: 'Choose a new password', robots: { index: false, follow: false } }

type Props = { searchParams: Promise<{ token?: string }> }

export default async function ResetPasswordPage({ searchParams }: Props) {
  const { token } = await searchParams
  return (
    <Container className="section-y max-w-md">
      <h1 className="mb-8 text-4xl">Choose a new password</h1>
      {typeof token === 'string' && token ? <ResetPasswordForm token={token} /> : <Notice tone="error">This link is incomplete. <Link className="underline" href="/forgot-password">Request a new one</Link>.</Notice>}
    </Container>
  )
}
