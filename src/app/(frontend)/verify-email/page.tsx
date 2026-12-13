import type { Metadata } from 'next'

import { VerifyEmail } from '@/components/account/AuthForms'
import { Container, Notice } from '@/components/ui'

export const metadata: Metadata = { title: 'Verify your email', robots: { index: false, follow: false } }

type Props = { searchParams: Promise<{ token?: string }> }

export default async function VerifyEmailPage({ searchParams }: Props) {
  const { token } = await searchParams
  return (
    <Container className="section-y max-w-md">
      <h1 className="mb-8 text-4xl">Verify your email</h1>
      {typeof token === 'string' && token ? <VerifyEmail token={token} /> : <Notice tone="error">This verification link is incomplete.</Notice>}
    </Container>
  )
}
