'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { usePathname } from 'next/navigation'
import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'

import { submitInquiry } from '@/app/(frontend)/actions/leads'
import { Button, Notice } from '@/components/ui'
import { inquirySchema, type InquiryInput } from '@/lib/validation/schemas'
import { applyServerErrors, buildFormData, Field, Input, SpamFields, SuccessPanel, Textarea, Turnstile } from './kit'

type Props = {
  type?: InquiryInput['type']
  productId?: number
  variantId?: number
  serviceId?: number
  defaultMessage?: string
  compact?: boolean
  showQuantity?: boolean
}

export function InquiryForm({ type = 'general', productId, variantId, serviceId, defaultMessage, compact, showQuantity }: Props) {
  const pathname = usePathname()
  const [pending, start] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    setError: setFieldError,
    formState: { errors },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { type, productId, variantId, serviceId, message: defaultMessage ?? '', sourcePath: pathname },
  })

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget
    return handleSubmit((values) => {
    setError(null)
    start(async () => {
      const result = await submitInquiry(buildFormData(form, { ...values, type, productId, variantId, serviceId, sourcePath: pathname }))
      if (result.ok) setDone(result.data.reference)
      else {
        setError(result.error)
        applyServerErrors(result, setFieldError)
      }
    })
    })(event)
  }

  if (done !== null) {
    return (
      <SuccessPanel reference={done || undefined} title="Thank you – we’ll be in touch">
        We have emailed you a confirmation. Our team usually responds within one working day.
      </SuccessPanel>
    )
  }

  return (
    <form className="relative space-y-5" noValidate onSubmit={onSubmit}>
      <SpamFields />
      <div className={compact ? 'space-y-5' : 'grid gap-5 md:grid-cols-2'}>
        <Field error={errors.name?.message} id="inq-name" label="Name" required>
          <Input autoComplete="name" {...register('name')} />
        </Field>
        <Field error={errors.email?.message} id="inq-email" label="Email" required>
          <Input autoComplete="email" inputMode="email" type="email" {...register('email')} />
        </Field>
        <Field error={errors.phone?.message} hint="Sri Lankan number, e.g. 077 123 4567" id="inq-phone" label="Phone">
          <Input autoComplete="tel" inputMode="tel" type="tel" {...register('phone')} />
        </Field>
        {showQuantity ? (
          <Field error={errors.quantity?.message} hint="Approximate area or number of units" id="inq-qty" label="Quantity required">
            <Input {...register('quantity')} />
          </Field>
        ) : (
          <Field error={errors.companyName?.message} id="inq-company" label="Company (optional)">
            <Input autoComplete="organization" {...register('companyName')} />
          </Field>
        )}
      </div>
      <Field error={errors.message?.message} id="inq-message" label="How can we help?" required>
        <Textarea rows={compact ? 4 : 6} {...register('message')} />
      </Field>
      <Turnstile />
      {error ? <Notice tone="error">{error}</Notice> : null}
      <div className="flex flex-wrap items-center gap-4">
        <Button disabled={pending} size="lg" type="submit">
          {pending ? 'Sending…' : 'Send enquiry'}
        </Button>
        <p className="text-sm text-muted">We use your details only to respond to this enquiry.</p>
      </div>
    </form>
  )
}
