'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'

import { trackOrderAction } from '@/app/(frontend)/actions/checkout'
import { Button, Field, Input, Notice } from '@/components/ui'

export function TrackOrderForm() {
  const router = useRouter()
  const [pending, start] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  return (
    <form
      className="space-y-5"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const fd = new FormData(e.currentTarget)
        setError(null)
        start(async () => {
          const res = await trackOrderAction({ reference: fd.get('reference'), email: fd.get('email') })
          if (res.ok) router.push(res.data.redirectTo)
          else {
            setError(res.error)
            setFieldErrors(res.fieldErrors ?? {})
          }
        })
      }}
    >
      <Field error={fieldErrors.reference} hint="From your confirmation email, e.g. ORD-250101-AB12CD" id="t-ref" label="Order reference" required>
        <Input autoCapitalize="characters" autoComplete="off" name="reference" />
      </Field>
      <Field error={fieldErrors.email} id="t-email" label="Email used for the order" required>
        <Input autoComplete="email" name="email" type="email" />
      </Field>
      {error && !Object.keys(fieldErrors).length ? <Notice tone="error">{error}</Notice> : null}
      <Button disabled={pending} size="lg" type="submit">{pending ? 'Looking up…' : 'Find my order'}</Button>
    </form>
  )
}
