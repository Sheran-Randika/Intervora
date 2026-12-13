import type { Metadata } from 'next'

import { ForgotPasswordForm } from '@/components/account/AuthForms'
import { Container } from '@/components/ui'

export const metadata: Metadata = { title: 'Reset your password', robots: { index: false, follow: false } }

export default function ForgotPasswordPage() {
  return (
    <Container className="section-y max-w-md">
      <h1 className="text-4xl">Reset your password</h1>
      <p className="mb-8 mt-3 text-muted">Enter your email and we will send you a reset link.</p>
      <ForgotPasswordForm />
    </Container>
  )
}
