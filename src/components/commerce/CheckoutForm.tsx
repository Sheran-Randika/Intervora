'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Store, Truck } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'

import { quoteCheckoutAction, type CheckoutQuote } from '@/app/(frontend)/actions/cart'
import { placeOrderAction } from '@/app/(frontend)/actions/checkout'
import { applyServerErrors, DistrictSelect, Field, Input, Textarea } from '@/components/forms/kit'
import { Button, Checkbox, Notice } from '@/components/ui'
import { formatLKR } from '@/lib/money'
import { cn } from '@/lib/utils/cn'
import { checkoutSchema, type CheckoutInput } from '@/lib/validation/schemas'

type SavedAddress = { label?: string | null; fullName: string; phone: string; line1: string; line2?: string | null; city: string; district: string; postalCode?: string | null }

export function CheckoutForm({
  initial,
  pickupEnabled,
  pickupLocation,
  savedAddresses,
  initialQuote,
}: {
  initial: { name?: string; email?: string; phone?: string; companyName?: string }
  pickupEnabled: boolean
  pickupLocation?: string | null
  savedAddresses: SavedAddress[]
  initialQuote: CheckoutQuote
}) {
  const router = useRouter()
  const [pending, start] = useTransition()
  const [quoting, startQuote] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [quote, setQuote] = useState<CheckoutQuote>(initialQuote)

  const defaultAddress = savedAddresses[0]
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    setError: setFieldError,
    formState: { errors },
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      contact: { name: initial.name ?? '', email: initial.email ?? '', phone: initial.phone ?? '', companyName: initial.companyName ?? '' },
      fulfilmentMethod: 'delivery',
      billingSameAsShipping: true,
      shippingAddress: defaultAddress
        ? { fullName: defaultAddress.fullName, phone: defaultAddress.phone, line1: defaultAddress.line1, line2: defaultAddress.line2 ?? '', city: defaultAddress.city, district: defaultAddress.district as never, postalCode: defaultAddress.postalCode ?? '' }
        : undefined,
    },
  })

  const method = watch('fulfilmentMethod')
  const district = watch('shippingAddress.district')
  const sameBilling = watch('billingSameAsShipping')
  const payment = watch('paymentMethod')

  // Re-quote delivery and payment availability whenever fulfilment or district changes.
  useEffect(() => {
    startQuote(async () => {
      const res = await quoteCheckoutAction({ method, district: method === 'delivery' ? (district as string) || null : null })
      if (res.ok) {
        setQuote(res.data)
        const current = res.data.payments.find((p) => p.method === payment)
        if (!current?.available) setValue('paymentMethod', (res.data.payments.find((p) => p.available)?.method ?? undefined) as never)
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [method, district])

  const onSubmit = (values: CheckoutInput) => {
    setError(null)
    if (method === 'pickup') values.shippingAddress = undefined
    start(async () => {
      const res = await placeOrderAction(values)
      if (res.ok) {
        router.push(res.data.redirectTo)
      } else {
        setError(res.error)
        applyServerErrors(res, setFieldError)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    })
  }

  const canPlace = quote.delivery.available && quote.payments.some((p) => p.available) && !quote.issues.length

  return (
    <form className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_24rem]" noValidate onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-12">
        {error ? <Notice title="We couldn't place your order" tone="error">{error}</Notice> : null}

        <fieldset className="space-y-5">
          <legend className="mb-2 font-heading text-2xl">1. Contact details</legend>
          <div className="grid gap-5 md:grid-cols-2">
            <Field error={errors.contact?.name?.message} id="co-name" label="Full name" required><Input autoComplete="name" {...register('contact.name')} /></Field>
            <Field error={errors.contact?.email?.message} hint="Your confirmation and order link are sent here." id="co-email" label="Email" required><Input autoComplete="email" type="email" {...register('contact.email')} /></Field>
            <Field error={errors.contact?.phone?.message} id="co-phone" label="Mobile number" required><Input autoComplete="tel" type="tel" {...register('contact.phone')} /></Field>
            <Field id="co-company" label="Company (optional)"><Input autoComplete="organization" {...register('contact.companyName')} /></Field>
          </div>
        </fieldset>

        <fieldset className="space-y-5">
          <legend className="mb-2 font-heading text-2xl">2. Delivery or pickup</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { value: 'delivery' as const, icon: Truck, title: 'Delivery', body: 'To your home, office or site' },
              ...(pickupEnabled ? [{ value: 'pickup' as const, icon: Store, title: 'Store pickup', body: pickupLocation || 'Collect from our showroom' }] : []),
            ].map(({ value, icon: Icon, title, body }) => (
              <label className={cn('flex cursor-pointer gap-3 border bg-white p-4', method === value ? 'border-charcoal' : 'border-sand')} key={value}>
                <input className="mt-1 accent-charcoal" type="radio" value={value} {...register('fulfilmentMethod')} />
                <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-bronze-700" />
                <span>
                  <span className="block font-medium">{title}</span>
                  <span className="block text-sm text-muted">{body}</span>
                </span>
              </label>
            ))}
          </div>

          {method === 'delivery' ? (
            <div className="space-y-5">
              {savedAddresses.length > 1 ? (
                <Field id="co-saved" label="Use a saved address">
                  <select
                    className="h-12 w-full border border-sand bg-white px-3"
                    id="co-saved"
                    onChange={(e) => {
                      const a = savedAddresses[Number(e.target.value)]
                      if (!a) return
                      setValue('shippingAddress', { fullName: a.fullName, phone: a.phone, line1: a.line1, line2: a.line2 ?? '', city: a.city, district: a.district as never, postalCode: a.postalCode ?? '' }, { shouldValidate: true })
                    }}
                  >
                    {savedAddresses.map((a, i) => <option key={i} value={i}>{a.label || `${a.line1}, ${a.city}`}</option>)}
                  </select>
                </Field>
              ) : null}
              <div className="grid gap-5 md:grid-cols-2">
                <Field error={errors.shippingAddress?.fullName?.message ?? (errors.shippingAddress as { message?: string } | undefined)?.message} id="sa-name" label="Recipient name" required><Input autoComplete="shipping name" {...register('shippingAddress.fullName')} /></Field>
                <Field error={errors.shippingAddress?.phone?.message} id="sa-phone" label="Recipient phone" required><Input autoComplete="shipping tel" type="tel" {...register('shippingAddress.phone')} /></Field>
                <Field className="md:col-span-2" error={errors.shippingAddress?.line1?.message} id="sa-line1" label="Street address" required><Input autoComplete="shipping address-line1" {...register('shippingAddress.line1')} /></Field>
                <Field className="md:col-span-2" id="sa-line2" label="Apartment, floor, landmark (optional)"><Input autoComplete="shipping address-line2" {...register('shippingAddress.line2')} /></Field>
                <Field error={errors.shippingAddress?.city?.message} id="sa-city" label="City / town" required><Input autoComplete="shipping address-level2" {...register('shippingAddress.city')} /></Field>
                <Field error={errors.shippingAddress?.district?.message} id="sa-district" label="District" required><DistrictSelect {...register('shippingAddress.district')} /></Field>
                <Field id="sa-postal" label="Postal code (optional)"><Input autoComplete="shipping postal-code" inputMode="numeric" {...register('shippingAddress.postalCode')} /></Field>
              </div>
              <p aria-live="polite" className={cn('text-sm', quote.delivery.available ? 'text-muted' : 'text-error')}>
                {quote.delivery.available ? `${quote.delivery.label}${quote.delivery.estimatedDays ? ` · ${quote.delivery.estimatedDays}` : ''}` : quote.delivery.reason}
              </p>
            </div>
          ) : null}
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="mb-2 font-heading text-2xl">3. Payment</legend>
          {quote.payments.length ? (
            <div className="space-y-3">
              {quote.payments.map((p) => (
                <label className={cn('flex gap-3 border bg-white p-4', p.available ? 'cursor-pointer' : 'cursor-not-allowed opacity-50', payment === p.method && p.available ? 'border-charcoal' : 'border-sand')} key={p.method}>
                  <input className="mt-1 accent-charcoal" disabled={!p.available} type="radio" value={p.method} {...register('paymentMethod')} />
                  <span>
                    <span className="block font-medium">{p.label}</span>
                    <span className="block text-sm text-muted">{p.available ? p.description : p.reason}</span>
                  </span>
                </label>
              ))}
            </div>
          ) : (
            <Notice tone="warning">No payment methods are currently available. Please contact us to complete your order.</Notice>
          )}
          {errors.paymentMethod ? <p className="text-sm text-error" role="alert">{errors.paymentMethod.message ?? 'Choose a payment method'}</p> : null}
          <Checkbox label="Billing address is the same as the delivery address" {...register('billingSameAsShipping')} />
          {!sameBilling ? (
            <div className="grid gap-5 md:grid-cols-2">
              <Field error={errors.billingAddress?.fullName?.message} id="ba-name" label="Name" required><Input autoComplete="billing name" {...register('billingAddress.fullName')} /></Field>
              <Field error={errors.billingAddress?.phone?.message} id="ba-phone" label="Phone" required><Input autoComplete="billing tel" {...register('billingAddress.phone')} /></Field>
              <Field className="md:col-span-2" error={errors.billingAddress?.line1?.message} id="ba-line1" label="Street address" required><Input autoComplete="billing address-line1" {...register('billingAddress.line1')} /></Field>
              <Field error={errors.billingAddress?.city?.message} id="ba-city" label="City" required><Input autoComplete="billing address-level2" {...register('billingAddress.city')} /></Field>
              <Field error={errors.billingAddress?.district?.message} id="ba-district" label="District" required><DistrictSelect {...register('billingAddress.district')} /></Field>
            </div>
          ) : null}
        </fieldset>

        <Field id="co-notes" label="Order notes (optional)" hint="Delivery instructions, site access or preferred times.">
          <Textarea rows={3} {...register('customerNotes')} />
        </Field>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className={cn('border border-sand bg-white p-6', quoting && 'opacity-70')}>
          <h2 className="font-heading text-xl">Order total</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{formatLKR(quote.subtotalMinor)}</dd></div>
            {quote.discountMinor ? <div className="flex justify-between"><dt className="text-muted">Discount</dt><dd>− {formatLKR(quote.discountMinor)}</dd></div> : null}
            <div className="flex justify-between"><dt className="text-muted">{method === 'pickup' ? 'Pickup' : 'Delivery'}</dt><dd>{quote.delivery.available ? (quote.deliveryMinor ? formatLKR(quote.deliveryMinor) : 'Free') : '—'}</dd></div>
            {quote.taxMinor ? <div className="flex justify-between text-xs text-muted"><dt>Includes tax</dt><dd>{formatLKR(quote.taxMinor)}</dd></div> : null}
            <div className="flex justify-between border-t border-sand pt-3 font-heading text-lg font-semibold"><dt>Total</dt><dd aria-live="polite">{formatLKR(quote.totalMinor)}</dd></div>
          </dl>
          {quote.issues.length ? (
            <Notice className="mt-4" tone="warning">
              {quote.issues.join(' ')} <Link className="underline" href="/cart">Review cart</Link>
            </Notice>
          ) : null}
          <Checkbox className="mt-5" label={<span>I accept the <Link className="underline" href="/terms" target="_blank">terms</Link>, <Link className="underline" href="/delivery-policy" target="_blank">delivery</Link> and <Link className="underline" href="/refund-policy" target="_blank">refund</Link> policies.</span>} {...register('acceptTerms')} />
          {errors.acceptTerms ? <p className="mt-1 text-sm text-error" role="alert">{errors.acceptTerms.message}</p> : null}
          <Button className="mt-5 w-full" disabled={pending || !canPlace} size="lg" type="submit">
            {pending ? 'Placing order…' : payment === 'payhere' ? 'Continue to payment' : 'Place order'}
          </Button>
          <p className="mt-3 text-xs text-muted">Prices and availability are confirmed when you place the order.</p>
        </div>
      </aside>
    </form>
  )
}
