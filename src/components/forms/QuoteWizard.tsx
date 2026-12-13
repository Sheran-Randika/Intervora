'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Check, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState, useTransition } from 'react'
import { useForm, type FieldPath } from 'react-hook-form'

import { submitQuoteRequest } from '@/app/(frontend)/actions/leads'
import { Button, Checkbox, Notice } from '@/components/ui'
import { districtLabel } from '@/lib/localisation/sri-lanka'
import { cn } from '@/lib/utils/cn'
import { BUDGET_VALUES, quoteRequestSchema, type QuoteRequestInput } from '@/lib/validation/schemas'
import { applyServerErrors, buildFormData, DistrictSelect, Field, FilePicker, Input, Select, SpamFields, SuccessPanel, Textarea, Turnstile } from './kit'
import { clearQuoteList, readQuoteList, type QuoteListItem, writeQuoteList } from './quote-list'

const STEPS = ['About you', 'Services', 'Project', 'References', 'Contact', 'Review'] as const

const CUSTOMER_TYPES = [
  { value: 'homeowner', label: 'Homeowner' },
  { value: 'business', label: 'Business owner' },
  { value: 'architect', label: 'Architect / designer' },
  { value: 'contractor', label: 'Contractor' },
  { value: 'developer', label: 'Property developer' },
  { value: 'other', label: 'Other' },
] as const

const PROPERTY = [
  ['house', 'House'],
  ['apartment', 'Apartment'],
  ['office', 'Office'],
  ['retail', 'Retail shop'],
  ['restaurant', 'Restaurant / café'],
  ['hotel', 'Hotel'],
  ['industrial', 'Warehouse / industrial'],
  ['other', 'Other'],
] as const

const BUDGET_LABEL: Record<(typeof BUDGET_VALUES)[number], string> = {
  'lt-250k': 'Under Rs. 250,000',
  '250k-500k': 'Rs. 250,000 – 500,000',
  '500k-1m': 'Rs. 500,000 – 1,000,000',
  '1m-5m': 'Rs. 1,000,000 – 5,000,000',
  'gt-5m': 'Over Rs. 5,000,000',
  unknown: 'Not sure yet',
}

const SCOPE = [
  ['supply-install', 'Supply and installation'],
  ['supply', 'Supply only'],
  ['install', 'Installation only'],
] as const

/** Fields validated before moving past each step. */
const STEP_FIELDS: FieldPath<QuoteRequestInput>[][] = [
  ['customerType'],
  ['services', 'otherServices'],
  ['project.propertyType', 'project.district', 'project.city', 'project.scope', 'project.budget', 'project.dimensions', 'project.details'],
  [],
  ['contact.name', 'contact.email', 'contact.phone', 'contact.preferredContact'],
  [],
]

export function QuoteWizard({ services, defaultServiceId, defaultDetails, freeQuotes }: { services: { id: number; title: string }[]; defaultServiceId?: number; defaultDetails?: string; freeQuotes?: boolean }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [step, setStep] = useState(0)
  const [files, setFiles] = useState<File[]>([])
  const [items, setItems] = useState<QuoteListItem[]>([])
  const [pending, start] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState<string | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    setError: setFieldError,
    formState: { errors },
  } = useForm<QuoteRequestInput>({
    resolver: zodResolver(quoteRequestSchema),
    mode: 'onTouched',
    defaultValues: {
      services: defaultServiceId ? [defaultServiceId] : [],
      items: [],
      project: { scope: 'supply-install', details: defaultDetails?.slice(0, 4000) },
      contact: { preferredContact: 'phone' },
    },
  })

  useEffect(() => setItems(readQuoteList()), [])
  useEffect(() => {
    headingRef.current?.focus()
  }, [step])

  const values = watch()
  const selectedServices = (values.services ?? []).map(Number)

  const next = async () => {
    const ok = await trigger(STEP_FIELDS[step], { shouldFocus: true })
    if (step === 1 && !selectedServices.length && !values.otherServices && !items.length) {
      setFieldError('services', { message: 'Choose at least one service, or describe what you need' })
      return
    }
    if (ok) setStep((s) => Math.min(s + 1, STEPS.length - 1))
  }

  const onSubmit = handleSubmit(
    (v) => {
      setError(null)
      start(async () => {
        const payload = { ...v, items: items.map((i) => ({ productId: i.productId, variantId: i.variantId, quantity: i.quantity })) }
        const result = await submitQuoteRequest(buildFormData(formRef.current, payload, files))
        if (result.ok) {
          clearQuoteList()
          setDone(result.data.reference)
          window.scrollTo({ top: 0, behavior: 'smooth' })
        } else {
          setError(result.error)
          applyServerErrors(result, setFieldError)
        }
      })
    },
    () => setError('Some details are missing – please check each step.'),
  )

  if (done !== null) {
    return (
      <SuccessPanel reference={done || undefined} title="Your request has been received">
        <p>We have emailed a confirmation. A member of our team will review your requirements and contact you to discuss the next steps, which may include a site inspection.</p>
        <p className="mt-4">
          <Link className="link-underline text-charcoal" href={`/book-site-inspection${done ? `?ref=${done}` : ''}`}>
            Book a site inspection now
          </Link>
        </p>
      </SuccessPanel>
    )
  }

  return (
    <form className="relative" noValidate onSubmit={onSubmit} ref={formRef}>
      <SpamFields />
      <ol aria-label="Progress" className="mb-10 grid grid-cols-6 gap-1.5">
        {STEPS.map((label, i) => (
          <li aria-current={i === step ? 'step' : undefined} className="min-w-0" key={label}>
            <div className={cn('h-1', i <= step ? 'bg-charcoal' : 'bg-sand')} />
            <span className={cn('mt-2 hidden truncate text-xs md:block', i === step ? 'font-medium text-charcoal' : 'text-muted')}>
              {i + 1}. {label}
            </span>
          </li>
        ))}
      </ol>
      <p className="mb-2 text-sm text-muted md:hidden">
        Step {step + 1} of {STEPS.length}
      </p>
      <h2 className="mb-8 text-3xl focus:outline-none" ref={headingRef} tabIndex={-1}>
        {['Who are you?', 'What do you need?', 'Tell us about the project', 'Upload references', 'How can we reach you?', 'Review and submit'][step]}
      </h2>

      {/* Step 1 */}
      <fieldset className={step === 0 ? 'block' : 'hidden'}>
        <legend className="sr-only">Customer type</legend>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CUSTOMER_TYPES.map((t) => (
            <label className={cn('flex cursor-pointer items-center gap-3 border bg-white px-5 py-4 transition-colors', values.customerType === t.value ? 'border-charcoal' : 'border-sand hover:border-charcoal/50')} key={t.value}>
              <input className="accent-charcoal" type="radio" value={t.value} {...register('customerType')} />
              {t.label}
            </label>
          ))}
        </div>
        {errors.customerType ? <p className="mt-3 text-sm text-error" role="alert">{errors.customerType.message}</p> : null}
      </fieldset>

      {/* Step 2 */}
      <fieldset className={step === 1 ? 'block space-y-6' : 'hidden'}>
        <legend className="sr-only">Services required</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {services.map((s) => {
            const checked = selectedServices.includes(s.id)
            return (
              <label className={cn('flex cursor-pointer items-center gap-3 border bg-white px-5 py-4', checked ? 'border-charcoal' : 'border-sand hover:border-charcoal/50')} key={s.id}>
                <input
                  checked={checked}
                  className="size-4 accent-charcoal"
                  onChange={(e) => setValue('services', e.target.checked ? [...selectedServices, s.id] : selectedServices.filter((x) => x !== s.id), { shouldValidate: true })}
                  type="checkbox"
                />
                {s.title}
              </label>
            )
          })}
        </div>
        {errors.services ? <p className="text-sm text-error" role="alert">{errors.services.message}</p> : null}
        <Field error={errors.otherServices?.message} id="q-other" label="Anything else?">
          <Input placeholder="e.g. acoustic treatment for a meeting room" {...register('otherServices')} />
        </Field>
        {items.length ? (
          <div>
            <p className="mb-2 text-sm font-medium">Products added to your quotation</p>
            <ul className="divide-y divide-sand border border-sand bg-white">
              {items.map((it, i) => (
                <li className="flex flex-wrap items-center gap-3 px-4 py-3" key={`${it.productId}-${it.variantId ?? 0}`}>
                  <span className="min-w-0 flex-1 text-sm">
                    {it.title}
                    {it.variantTitle ? <span className="text-muted"> – {it.variantTitle}</span> : null}
                  </span>
                  <Input
                    aria-label={`Quantity for ${it.title}`}
                    className="h-10 w-40"
                    onChange={(e) => {
                      const next = items.map((x, n) => (n === i ? { ...x, quantity: e.target.value } : x))
                      setItems(next)
                      writeQuoteList(next)
                    }}
                    placeholder="Qty / area"
                    value={it.quantity ?? ''}
                  />
                  <button
                    aria-label={`Remove ${it.title}`}
                    className="inline-flex size-10 items-center justify-center hover:bg-sand-200"
                    onClick={() => {
                      const next = items.filter((_, n) => n !== i)
                      setItems(next)
                      writeQuoteList(next)
                    }}
                    type="button"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </fieldset>

      {/* Step 3 */}
      <fieldset className={step === 2 ? 'grid gap-5 md:grid-cols-2' : 'hidden'}>
        <legend className="sr-only">Project details</legend>
        <Field error={errors.project?.propertyType?.message} id="q-property" label="Property type" required>
          <Select {...register('project.propertyType')}>
            <option value="">Select</option>
            {PROPERTY.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </Select>
        </Field>
        <Field error={errors.project?.scope?.message} id="q-scope" label="What do you need?" required>
          <Select {...register('project.scope')}>
            {SCOPE.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </Select>
        </Field>
        <Field error={errors.project?.district?.message} id="q-district" label="District" required>
          <DistrictSelect {...register('project.district')} />
        </Field>
        <Field error={errors.project?.city?.message} id="q-city" label="City / town" required>
          <Input autoComplete="address-level2" {...register('project.city')} />
        </Field>
        <Field className="md:col-span-2" error={errors.project?.dimensions?.message} hint="e.g. Living room ceiling 16 × 12 ft; office partition 8 m long × 2.7 m high" id="q-dim" label="Approximate dimensions">
          <Textarea rows={3} {...register('project.dimensions')} />
        </Field>
        <Field error={errors.project?.budget?.message} id="q-budget" label="Estimated budget">
          <Select {...register('project.budget')}>
            <option value="">Prefer not to say</option>
            {BUDGET_VALUES.map((b) => (
              <option key={b} value={b}>
                {BUDGET_LABEL[b]}
              </option>
            ))}
          </Select>
        </Field>
        <Field error={errors.project?.expectedCompletion?.message} id="q-date" label="Expected completion">
          <Input type="date" {...register('project.expectedCompletion')} />
        </Field>
        <Field className="md:col-span-2" id="q-materials" label="Material preferences">
          <Input placeholder="e.g. white UPVC, wood-look finish, 10 mm clear tempered glass" {...register('project.materialPreferences')} />
        </Field>
        <Field className="md:col-span-2" error={errors.project?.details?.message} id="q-details" label="Anything else we should know?">
          <Textarea rows={4} {...register('project.details')} />
        </Field>
      </fieldset>

      {/* Step 4 */}
      <div className={step === 3 ? 'block' : 'hidden'}>
        <FilePicker files={files} id="q-files" label="Site photos, drawings, floor plans, requirement documents or BOQ (optional)" onChange={setFiles} />
        <p className="mt-4 text-sm text-muted">Files are stored privately and are only visible to our team.</p>
      </div>

      {/* Step 5 */}
      <fieldset className={step === 4 ? 'grid gap-5 md:grid-cols-2' : 'hidden'}>
        <legend className="sr-only">Contact information</legend>
        <Field error={errors.contact?.name?.message} id="q-name" label="Full name" required>
          <Input autoComplete="name" {...register('contact.name')} />
        </Field>
        <Field error={errors.contact?.companyName?.message} id="q-company" label="Company (if applicable)">
          <Input autoComplete="organization" {...register('contact.companyName')} />
        </Field>
        <Field error={errors.contact?.email?.message} id="q-email" label="Email" required>
          <Input autoComplete="email" inputMode="email" type="email" {...register('contact.email')} />
        </Field>
        <Field error={errors.contact?.phone?.message} hint="e.g. 077 123 4567" id="q-phone" label="Phone" required>
          <Input autoComplete="tel" inputMode="tel" type="tel" {...register('contact.phone')} />
        </Field>
        <Field id="q-pref" label="Preferred contact method">
          <Select {...register('contact.preferredContact')}>
            <option value="phone">Phone call</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="email">Email</option>
          </Select>
        </Field>
      </fieldset>

      {/* Step 6 */}
      <div className={step === 5 ? 'block' : 'hidden'}>
        <dl className="divide-y divide-sand border border-sand bg-white">
          {[
            ['You are', CUSTOMER_TYPES.find((t) => t.value === values.customerType)?.label],
            ['Services', [...services.filter((s) => selectedServices.includes(s.id)).map((s) => s.title), values.otherServices].filter(Boolean).join(', ')],
            ['Products', items.map((i) => `${i.title}${i.quantity ? ` (${i.quantity})` : ''}`).join(', ')],
            ['Property', PROPERTY.find(([v]) => v === values.project?.propertyType)?.[1]],
            ['Location', [values.project?.city, districtLabel(values.project?.district)].filter(Boolean).join(', ')],
            ['Scope', SCOPE.find(([v]) => v === values.project?.scope)?.[1]],
            ['Dimensions', values.project?.dimensions],
            ['Budget', values.project?.budget ? BUDGET_LABEL[values.project.budget as keyof typeof BUDGET_LABEL] : ''],
            ['Files', files.length ? `${files.length} file(s)` : 'None'],
            ['Contact', [values.contact?.name, values.contact?.email, values.contact?.phone].filter(Boolean).join(' · ')],
          ]
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <div className="grid gap-1 px-5 py-3 md:grid-cols-3" key={k as string}>
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="md:col-span-2">{v}</dd>
              </div>
            ))}
        </dl>
        <p className="mt-4 text-sm text-muted">
          {freeQuotes ? 'Quotations are free of charge. ' : ''}Prices are confirmed only in a written quotation after we have reviewed your requirements{' '}
          and, where needed, inspected the site.
        </p>
        <Checkbox className="mt-6" label="I agree to be contacted about this request." required />
        <div className="mt-6">
          <Turnstile />
        </div>
      </div>

      {error ? (
        <Notice className="mt-8" tone="error">
          {error}
        </Notice>
      ) : null}

      <div className="mt-10 flex items-center justify-between gap-4 border-t border-sand pt-6">
        <Button disabled={step === 0 || pending} onClick={() => setStep((s) => Math.max(0, s - 1))} variant="ghost">
          Back
        </Button>
        {step < STEPS.length - 1 ? (
          <Button onClick={next} size="lg">
            Continue
          </Button>
        ) : (
          <Button disabled={pending} size="lg" type="submit">
            {pending ? 'Submitting…' : (
              <>
                <Check /> Submit request
              </>
            )}
          </Button>
        )}
      </div>
    </form>
  )
}
