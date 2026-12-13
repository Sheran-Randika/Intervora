'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { useRef, useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'

import { applyAsContractor, applyForTradeAccount, bookSiteInspection, submitSubcontractOpportunity } from '@/app/(frontend)/actions/leads'
import { Button, Checkbox, Notice } from '@/components/ui'
import { DISTRICTS } from '@/lib/localisation/sri-lanka'
import { colomboToday } from '@/lib/utils/time'
import {
  contractorApplicationSchema,
  inspectionSchema,
  SPECIALISATION_VALUES,
  subcontractSchema,
  tradeApplicationSchema,
  type ContractorApplicationInput,
  type InspectionInput,
  type SubcontractInput,
  type TradeApplicationInput,
} from '@/lib/validation/schemas'
import { applyServerErrors, buildFormData, DistrictSelect, Field, FilePicker, Input, Select, SpamFields, SuccessPanel, Textarea, Turnstile, type ActionResult } from './kit'

type Option = { id: number; title: string }

function useSubmit<T>(action: (fd: FormData) => Promise<ActionResult<{ reference: string }>>) {
  const formRef = useRef<HTMLFormElement>(null)
  const [pending, start] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState<string | null>(null)
  const submit = (values: T, files: File[], onFieldErrors: (r: ActionResult) => void) => {
    setError(null)
    start(async () => {
      const result = await action(buildFormData(formRef.current, values, files))
      if (result.ok) {
        setDone(result.data.reference)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        setError(result.error)
        onFieldErrors(result)
      }
    })
  }
  return { formRef, pending, error, done, submit }
}

function ServiceChecklist({ options, value, onChange, legend }: { options: Option[]; value: number[]; onChange: (v: number[]) => void; legend: string }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">{legend}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((o) => (
          <Checkbox
            checked={value.includes(o.id)}
            className="border border-sand bg-white px-4 py-3"
            key={o.id}
            label={o.title}
            onChange={(e) => onChange(e.target.checked ? [...value, o.id] : value.filter((v) => v !== o.id))}
          />
        ))}
      </div>
    </fieldset>
  )
}

// ---------------------------------------------------------------------------

export function InspectionForm({ services, quoteReference }: { services: Option[]; quoteReference?: string }) {
  const { formRef, pending, error, done, submit } = useSubmit<InspectionInput>(bookSiteInspection)
  const [files, setFiles] = useState<File[]>([])
  const { register, handleSubmit, watch, setValue, setError, formState: { errors } } = useForm<InspectionInput>({
    resolver: zodResolver(inspectionSchema),
    defaultValues: { services: [], preferredTime: 'morning', contact: { preferredContact: 'phone' }, quoteRequestReference: quoteReference },
  })
  if (done !== null)
    return (
      <SuccessPanel reference={done || undefined} title="Inspection request received">
        This is a request, not a confirmed appointment. Our team will contact you to confirm a time that suits both of us.
      </SuccessPanel>
    )
  return (
    <form className="relative space-y-8" noValidate onSubmit={handleSubmit((v) => submit(v, files, (r) => applyServerErrors(r, setError)))} ref={formRef}>
      <SpamFields />
      <div className="grid gap-5 md:grid-cols-2">
        <Field error={errors.contact?.name?.message} id="si-name" label="Full name" required><Input autoComplete="name" {...register('contact.name')} /></Field>
        <Field error={errors.contact?.email?.message} id="si-email" label="Email" required><Input autoComplete="email" type="email" {...register('contact.email')} /></Field>
        <Field error={errors.contact?.phone?.message} id="si-phone" label="Phone" required><Input autoComplete="tel" type="tel" {...register('contact.phone')} /></Field>
        <Field id="si-pref" label="Preferred contact method">
          <Select {...register('contact.preferredContact')}><option value="phone">Phone call</option><option value="whatsapp">WhatsApp</option><option value="email">Email</option></Select>
        </Field>
        <Field error={errors.district?.message} id="si-district" label="District" required><DistrictSelect {...register('district')} /></Field>
        <Field error={errors.city?.message} id="si-city" label="City / town" required><Input {...register('city')} /></Field>
        <Field className="md:col-span-2" error={errors.address?.message} hint="Kept private and shared only with the inspection team." id="si-address" label="Site address" required>
          <Textarea rows={2} {...register('address')} />
        </Field>
        <Field error={errors.preferredDate?.message} id="si-date" label="Preferred date" required>
          <Input min={colomboToday()} type="date" {...register('preferredDate')} />
        </Field>
        <Field error={errors.preferredTime?.message} id="si-time" label="Preferred time" required>
          <Select {...register('preferredTime')}><option value="morning">Morning (8 am – 12 pm)</option><option value="afternoon">Afternoon (12 – 4 pm)</option><option value="evening">Evening (4 – 6 pm)</option></Select>
        </Field>
      </div>
      <ServiceChecklist legend="What should we look at?" onChange={(v) => setValue('services', v)} options={services} value={(watch('services') ?? []).map(Number)} />
      <Field error={errors.requirements?.message} id="si-req" label="Notes"><Textarea rows={4} {...register('requirements')} /></Field>
      <Field id="si-ref" hint="If you have already submitted a quote request" label="Quote request reference (optional)"><Input {...register('quoteRequestReference')} /></Field>
      <FilePicker accept=".jpg,.jpeg,.png,.webp,.heic,.pdf" files={files} id="si-files" label="Site photos (optional)" onChange={setFiles} />
      <Turnstile />
      {error ? <Notice tone="error">{error}</Notice> : null}
      <Button disabled={pending} size="lg" type="submit">{pending ? 'Sending…' : 'Request inspection'}</Button>
    </form>
  )
}

// ---------------------------------------------------------------------------

const SPEC_LABEL: Record<(typeof SPECIALISATION_VALUES)[number], string> = {
  'ceiling-panels': 'Ceiling (UPVC / PVC / i-Panel)',
  'grid-ceilings': 'Suspended / grid ceilings',
  gypsum: 'Gypsum ceilings & partitions',
  'wall-panels': 'Wall panels & cladding',
  glass: 'Glass doors & partitions',
  aluminium: 'Aluminium fabrication',
  'office-fitout': 'Office fit-out',
  electrical: 'Electrical (lighting integration)',
  finishing: 'Painting & finishing',
}

export function ContractorApplicationForm() {
  const { formRef, pending, error, done, submit } = useSubmit<ContractorApplicationInput>(applyAsContractor)
  const [files, setFiles] = useState<File[]>([])
  const { register, handleSubmit, watch, setValue, setError, formState: { errors } } = useForm<ContractorApplicationInput>({
    resolver: zodResolver(contractorApplicationSchema),
    defaultValues: { applicantType: 'individual', serviceAreas: [], specialisations: [] },
  })
  const areas = watch('serviceAreas') ?? []
  const specs = watch('specialisations') ?? []
  if (done !== null)
    return (
      <SuccessPanel reference={done || undefined} title="Application received">
        Every application is reviewed individually by our projects team. We will contact you if your experience matches upcoming work.
      </SuccessPanel>
    )
  return (
    <form className="relative space-y-8" noValidate onSubmit={handleSubmit((v) => submit(v, files, (r) => applyServerErrors(r, setError)))} ref={formRef}>
      <SpamFields />
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="ca-type" label="You are applying as" required>
          <Select {...register('applicantType')}><option value="individual">An individual installer</option><option value="company">An installation company / team</option></Select>
        </Field>
        <Field error={errors.name?.message} id="ca-name" label="Name / company name" required><Input {...register('name')} /></Field>
        <Field id="ca-contact" label="Contact person"><Input {...register('contactPerson')} /></Field>
        <Field error={errors.email?.message} id="ca-email" label="Email" required><Input type="email" {...register('email')} /></Field>
        <Field error={errors.phone?.message} id="ca-phone" label="Phone" required><Input type="tel" {...register('phone')} /></Field>
        <Field error={errors.district?.message} id="ca-district" label="Based in" required><DistrictSelect {...register('district')} /></Field>
        <Field error={errors.yearsExperience?.message} id="ca-years" label="Years of experience" required><Input inputMode="numeric" min={0} type="number" {...register('yearsExperience')} /></Field>
        <Field error={errors.teamSize?.message} id="ca-team" label="Team size" required><Input inputMode="numeric" min={1} type="number" {...register('teamSize')} /></Field>
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Specialisations *</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {SPECIALISATION_VALUES.map((s) => (
            <Checkbox checked={specs.includes(s)} className="border border-sand bg-white px-4 py-3" key={s} label={SPEC_LABEL[s]} onChange={(e) => setValue('specialisations', e.target.checked ? [...specs, s] : specs.filter((x) => x !== s), { shouldValidate: true })} />
          ))}
        </div>
        {errors.specialisations ? <p className="mt-2 text-sm text-error" role="alert">{errors.specialisations.message}</p> : null}
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Districts you can work in *</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {DISTRICTS.map((d) => (
            <Checkbox checked={areas.includes(d.value as never)} key={d.value} label={d.label} onChange={(e) => setValue('serviceAreas', (e.target.checked ? [...areas, d.value] : areas.filter((x) => x !== d.value)) as never, { shouldValidate: true })} />
          ))}
        </div>
        {errors.serviceAreas ? <p className="mt-2 text-sm text-error" role="alert">{errors.serviceAreas.message}</p> : null}
      </fieldset>
      <Field error={errors.pastProjects?.message} hint="Type of work, location, approximate size, year." id="ca-projects" label="Recent projects" required><Textarea rows={5} {...register('pastProjects')} /></Field>
      <Field id="ca-quals" label="Qualifications, training or certifications"><Textarea rows={3} {...register('qualifications')} /></Field>
      <FilePicker accept=".pdf,.jpg,.jpeg,.png,.webp,.docx" files={files} hint="Business registration, certificates, work photos. PDF, Word or images. Stored privately." id="ca-files" label="Supporting documents (optional)" maxFiles={6} onChange={setFiles} />
      <Checkbox label="I confirm the information above is accurate. I understand applications are reviewed and not approved automatically." {...register('consent')} />
      {errors.consent ? <p className="text-sm text-error" role="alert">{errors.consent.message}</p> : null}
      <Turnstile />
      {error ? <Notice tone="error">{error}</Notice> : null}
      <Button disabled={pending} size="lg" type="submit">{pending ? 'Submitting…' : 'Submit application'}</Button>
    </form>
  )
}

// ---------------------------------------------------------------------------

export function SubcontractForm({ services }: { services: Option[] }) {
  const { formRef, pending, error, done, submit } = useSubmit<SubcontractInput>(submitSubcontractOpportunity)
  const [files, setFiles] = useState<File[]>([])
  const { register, handleSubmit, watch, setValue, setError, formState: { errors } } = useForm<SubcontractInput>({
    resolver: zodResolver(subcontractSchema),
    defaultValues: { requiredServices: [], contact: { preferredContact: 'email' } },
  })
  if (done !== null)
    return (
      <SuccessPanel reference={done || undefined} title="Thank you for the opportunity">
        Our projects team will review the scope and documents and respond before your deadline where possible.
      </SuccessPanel>
    )
  return (
    <form className="relative space-y-8" noValidate onSubmit={handleSubmit((v) => submit(v, files, (r) => applyServerErrors(r, setError)))} ref={formRef}>
      <SpamFields />
      <div className="grid gap-5 md:grid-cols-2">
        <Field error={errors.companyName?.message} id="sc-company" label="Company name" required><Input autoComplete="organization" {...register('companyName')} /></Field>
        <Field id="sc-reg" label="Company registration no."><Input {...register('companyRegistration')} /></Field>
        <Field className="md:col-span-2" error={errors.projectTitle?.message} id="sc-title" label="Project title" required><Input {...register('projectTitle')} /></Field>
        <Field className="md:col-span-2" error={errors.projectDescription?.message} id="sc-desc" label="Scope of interior work" required><Textarea rows={6} {...register('projectDescription')} /></Field>
        <Field error={errors.district?.message} id="sc-district" label="Project district" required><DistrictSelect {...register('district')} /></Field>
        <Field id="sc-city" label="City / town"><Input {...register('city')} /></Field>
        <Field className="md:col-span-2" id="sc-qty" hint="e.g. 4,500 ft² grid ceiling; 120 m glass partition" label="Expected quantities"><Textarea rows={3} {...register('expectedQuantities')} /></Field>
        <Field id="sc-deadline" label="Tender / response deadline"><Input min={colomboToday()} type="date" {...register('deadline')} /></Field>
      </div>
      <ServiceChecklist legend="Services required" onChange={(v) => setValue('requiredServices', v)} options={services} value={(watch('requiredServices') ?? []).map(Number)} />
      <FilePicker files={files} hint="Tender documents, drawings, BOQ (PDF, Excel, DWG, Word). Stored privately." id="sc-files" label="Tender documents & BOQ" onChange={setFiles} />
      <div className="grid gap-5 md:grid-cols-2">
        <Field error={errors.contact?.name?.message} id="sc-name" label="Contact name" required><Input autoComplete="name" {...register('contact.name')} /></Field>
        <Field error={errors.contact?.email?.message} id="sc-email" label="Email" required><Input type="email" {...register('contact.email')} /></Field>
        <Field error={errors.contact?.phone?.message} id="sc-phone" label="Phone" required><Input type="tel" {...register('contact.phone')} /></Field>
      </div>
      <Turnstile />
      {error ? <Notice tone="error">{error}</Notice> : null}
      <Button disabled={pending} size="lg" type="submit">{pending ? 'Sending…' : 'Send opportunity'}</Button>
    </form>
  )
}

// ---------------------------------------------------------------------------

export function TradeApplicationForm({ categories, signedIn }: { categories: Option[]; signedIn: boolean }) {
  const { formRef, pending, error, done, submit } = useSubmit<TradeApplicationInput>(applyForTradeAccount)
  const [files, setFiles] = useState<File[]>([])
  const { register, handleSubmit, watch, setValue, setError, formState: { errors } } = useForm<TradeApplicationInput>({
    resolver: zodResolver(tradeApplicationSchema),
    defaultValues: { preferredCategories: [], businessType: 'contractor', expectedMonthlyVolume: 'lt-250k' },
  })
  if (!signedIn) {
    return (
      <Notice title="Sign in to apply">
        Trade accounts are linked to a customer account so that approved pricing and order history stay with your business.{' '}
        <Link className="link-underline" href="/login?next=/trade/apply">Sign in</Link> or <Link className="link-underline" href="/register?next=/trade/apply">create an account</Link>.
      </Notice>
    )
  }
  if (done !== null)
    return (
      <SuccessPanel reference={done || undefined} title="Application received">
        Our sales team will review your application. You can follow its status in <Link className="link-underline" href="/account/trade">your account</Link>.
      </SuccessPanel>
    )
  return (
    <form className="relative space-y-8" noValidate onSubmit={handleSubmit((v) => submit(v, files, (r) => applyServerErrors(r, setError)))} ref={formRef}>
      <SpamFields />
      <div className="grid gap-5 md:grid-cols-2">
        <Field error={errors.companyName?.message} id="ta-company" label="Company name" required><Input {...register('companyName')} /></Field>
        <Field id="ta-reg" label="Business registration no."><Input {...register('registrationNumber')} /></Field>
        <Field id="ta-type" label="Business type" required>
          <Select {...register('businessType')}>
            <option value="contractor">Building contractor</option><option value="architect">Architect / designer</option><option value="interior-designer">Interior designer</option>
            <option value="developer">Property developer</option><option value="retailer">Retailer / hardware store</option><option value="installer">Installer</option><option value="other">Other</option>
          </Select>
        </Field>
        <Field id="ta-volume" label="Expected monthly purchases" required>
          <Select {...register('expectedMonthlyVolume')}>
            <option value="lt-250k">Under Rs. 250,000</option><option value="250k-1m">Rs. 250,000 – 1,000,000</option><option value="1m-5m">Rs. 1,000,000 – 5,000,000</option><option value="gt-5m">Over Rs. 5,000,000</option>
          </Select>
        </Field>
        <Field id="ta-web" label="Website"><Input type="url" {...register('website')} /></Field>
        <Field error={errors.district?.message} id="ta-district" label="District" required><DistrictSelect {...register('district')} /></Field>
        <Field className="md:col-span-2" error={errors.address?.message} id="ta-address" label="Business address" required><Textarea rows={2} {...register('address')} /></Field>
        <Field error={errors.contactPerson?.name?.message} id="ta-cname" label="Contact person" required><Input {...register('contactPerson.name')} /></Field>
        <Field id="ta-cpos" label="Position"><Input {...register('contactPerson.position')} /></Field>
        <Field error={errors.contactPerson?.phone?.message} id="ta-cphone" label="Phone" required><Input type="tel" {...register('contactPerson.phone')} /></Field>
        <Field error={errors.contactPerson?.email?.message} id="ta-cemail" label="Email" required><Input type="email" {...register('contactPerson.email')} /></Field>
      </div>
      <ServiceChecklist legend="Product categories you buy" onChange={(v) => setValue('preferredCategories', v)} options={categories} value={(watch('preferredCategories') ?? []).map(Number)} />
      <FilePicker accept=".pdf,.jpg,.jpeg,.png,.webp" files={files} hint="e.g. business registration certificate. Stored privately." id="ta-files" label="Supporting documents (optional)" maxFiles={4} onChange={setFiles} />
      <Turnstile />
      {error ? <Notice tone="error">{error}</Notice> : null}
      <Button disabled={pending} size="lg" type="submit">{pending ? 'Submitting…' : 'Apply for a trade account'}</Button>
    </form>
  )
}
