'use client'

import { LogOut, Pencil, Trash2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { toast } from 'sonner'

import { changePasswordAction, deleteAddressAction, logoutAction, respondToQuotationAction, saveAddressAction, updateProfileAction } from '@/app/(frontend)/actions/account'
import { DistrictSelect } from '@/components/forms/kit'
import { notifyCartUpdated } from '@/components/layout/CartCount'
import { Button, Checkbox, Field, Input, Notice, Textarea } from '@/components/ui'
import { districtLabel } from '@/lib/localisation/sri-lanka'

type Errors = Record<string, string>
const values = (form: HTMLFormElement) => Object.fromEntries(new FormData(form).entries()) as Record<string, string>

export function LogoutButton() {
  const router = useRouter()
  const [pending, start] = useTransition()
  return (
    <button
      className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm text-muted hover:text-charcoal"
      disabled={pending}
      onClick={() =>
        start(async () => {
          await logoutAction()
          notifyCartUpdated()
          router.push('/')
          router.refresh()
        })
      }
      type="button"
    >
      <LogOut aria-hidden className="size-4" /> Sign out
    </button>
  )
}

export function ProfileForm({ initial }: { initial: { name: string; email: string; phone?: string | null; companyName?: string | null; marketingConsent?: boolean | null } }) {
  const router = useRouter()
  const [pending, start] = useTransition()
  const [errors, setErrors] = useState<Errors>({})
  return (
    <form
      className="space-y-5"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const v = values(e.currentTarget)
        start(async () => {
          const res = await updateProfileAction({ name: v.name, phone: v.phone, companyName: v.companyName, marketingConsent: v.marketingConsent === 'on' })
          setErrors(res.ok ? {} : (res.fieldErrors ?? {}))
          if (res.ok) {
            toast.success(res.message ?? 'Saved')
            router.refresh()
          } else toast.error(res.error)
        })
      }}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field error={errors.name} id="p-name" label="Full name" required><Input autoComplete="name" defaultValue={initial.name} name="name" /></Field>
        <Field hint="Contact us to change your sign-in email." id="p-email" label="Email"><Input defaultValue={initial.email} disabled readOnly /></Field>
        <Field error={errors.phone} id="p-phone" label="Mobile number"><Input autoComplete="tel" defaultValue={initial.phone ?? ''} name="phone" type="tel" /></Field>
        <Field id="p-company" label="Company"><Input autoComplete="organization" defaultValue={initial.companyName ?? ''} name="companyName" /></Field>
      </div>
      <Checkbox defaultChecked={Boolean(initial.marketingConsent)} label="Send me product news and offers" name="marketingConsent" />
      <Button disabled={pending} type="submit">Save changes</Button>
    </form>
  )
}

export function PasswordForm() {
  const [pending, start] = useTransition()
  const [errors, setErrors] = useState<Errors>({})
  const [error, setError] = useState<string | null>(null)
  return (
    <form
      className="max-w-md space-y-5"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const form = e.currentTarget
        const v = values(form)
        if (v.password !== v.confirm) return setErrors({ confirm: 'Passwords do not match' })
        start(async () => {
          const res = await changePasswordAction({ currentPassword: v.currentPassword, password: v.password })
          if (res.ok) {
            toast.success('Password changed')
            form.reset()
            setErrors({})
            setError(null)
          } else {
            setErrors(res.fieldErrors ?? {})
            setError(res.error)
          }
        })
      }}
    >
      <Field error={errors.currentPassword} id="pw-current" label="Current password" required><Input autoComplete="current-password" name="currentPassword" type="password" /></Field>
      <Field error={errors.password} hint="At least 10 characters, with letters and a number." id="pw-new" label="New password" required><Input autoComplete="new-password" name="password" type="password" /></Field>
      <Field error={errors.confirm} id="pw-confirm" label="Confirm new password" required><Input autoComplete="new-password" name="confirm" type="password" /></Field>
      {error ? <Notice tone="error">{error}</Notice> : null}
      <Button disabled={pending} type="submit" variant="secondary">Change password</Button>
    </form>
  )
}

export type AddressDTO = { label?: string | null; fullName?: string | null; phone?: string | null; line1?: string | null; line2?: string | null; city?: string | null; district?: string | null; postalCode?: string | null; isDefaultShipping?: boolean | null; isDefaultBilling?: boolean | null }

export function AddressBook({ addresses }: { addresses: AddressDTO[] }) {
  const router = useRouter()
  const [editing, setEditing] = useState<number | 'new' | null>(addresses.length ? null : 'new')
  const [pending, start] = useTransition()
  const [errors, setErrors] = useState<Errors>({})
  const current = typeof editing === 'number' ? addresses[editing] : undefined

  return (
    <div className="space-y-8">
      {addresses.length ? (
        <ul className="grid gap-4 md:grid-cols-2">
          {addresses.map((a, i) => (
            <li className="border border-sand bg-white p-5" key={i}>
              <p className="font-medium">{a.label || a.fullName}</p>
              <address className="mt-1 text-sm not-italic text-muted">
                {a.fullName}<br />{a.line1}{a.line2 ? `, ${a.line2}` : ''}<br />{a.city}, {districtLabel(a.district)}{a.postalCode ? ` ${a.postalCode}` : ''}<br />{a.phone}
              </address>
              {a.isDefaultShipping ? <p className="mt-2 text-xs uppercase tracking-wider text-bronze-700">Default delivery address</p> : null}
              <div className="mt-4 flex gap-4 text-sm">
                <button className="inline-flex items-center gap-1 underline-offset-4 hover:underline" onClick={() => setEditing(i)} type="button"><Pencil aria-hidden className="size-3.5" /> Edit</button>
                <button
                  className="inline-flex items-center gap-1 text-muted hover:text-error"
                  disabled={pending}
                  onClick={() =>
                    start(async () => {
                      const res = await deleteAddressAction(i)
                      if (!res.ok) toast.error(res.error)
                      router.refresh()
                    })
                  }
                  type="button"
                >
                  <Trash2 aria-hidden className="size-3.5" /> Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}

      {editing === null ? (
        addresses.length < 10 ? <Button onClick={() => setEditing('new')} variant="secondary">Add an address</Button> : null
      ) : (
        <form
          className="space-y-5 border border-sand bg-white p-6"
          key={String(editing)}
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            const v = values(e.currentTarget)
            start(async () => {
              const res = await saveAddressAction(
                { label: v.label, fullName: v.fullName, phone: v.phone, line1: v.line1, line2: v.line2, city: v.city, district: v.district, postalCode: v.postalCode, isDefaultShipping: v.isDefaultShipping === 'on', isDefaultBilling: v.isDefaultBilling === 'on' },
                typeof editing === 'number' ? editing : undefined,
              )
              if (res.ok) {
                setEditing(null)
                setErrors({})
                router.refresh()
              } else {
                setErrors(res.fieldErrors ?? {})
                toast.error(res.error)
              }
            })
          }}
        >
          <h2 className="font-heading text-xl">{editing === 'new' ? 'New address' : 'Edit address'}</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <Field id="a-label" label="Label (e.g. Home, Site office)"><Input defaultValue={current?.label ?? ''} name="label" /></Field>
            <Field error={errors.fullName} id="a-name" label="Recipient name" required><Input autoComplete="name" defaultValue={current?.fullName ?? ''} name="fullName" /></Field>
            <Field error={errors.phone} id="a-phone" label="Phone" required><Input autoComplete="tel" defaultValue={current?.phone ?? ''} name="phone" type="tel" /></Field>
            <Field className="md:col-span-2" error={errors.line1} id="a-line1" label="Street address" required><Input autoComplete="address-line1" defaultValue={current?.line1 ?? ''} name="line1" /></Field>
            <Field className="md:col-span-2" id="a-line2" label="Apartment, floor, landmark"><Input autoComplete="address-line2" defaultValue={current?.line2 ?? ''} name="line2" /></Field>
            <Field error={errors.city} id="a-city" label="City / town" required><Input autoComplete="address-level2" defaultValue={current?.city ?? ''} name="city" /></Field>
            <Field error={errors.district} id="a-district" label="District" required><DistrictSelect defaultValue={current?.district ?? ''} name="district" /></Field>
            <Field id="a-postal" label="Postal code"><Input autoComplete="postal-code" defaultValue={current?.postalCode ?? ''} inputMode="numeric" name="postalCode" /></Field>
          </div>
          <Checkbox defaultChecked={Boolean(current?.isDefaultShipping)} label="Use as my default delivery address" name="isDefaultShipping" />
          <div className="flex gap-3">
            <Button disabled={pending} type="submit">Save address</Button>
            {addresses.length ? <Button onClick={() => setEditing(null)} variant="ghost">Cancel</Button> : null}
          </div>
        </form>
      )}
    </div>
  )
}

export function QuotationResponse({ quotationId }: { quotationId: number }) {
  const router = useRouter()
  const [mode, setMode] = useState<null | 'revision-requested' | 'rejected'>(null)
  const [pending, start] = useTransition()
  const [done, setDone] = useState<string | null>(null)
  const respond = (action: 'accepted' | 'revision-requested' | 'rejected', message?: string) =>
    start(async () => {
      const res = await respondToQuotationAction({ quotationId, action, message })
      if (res.ok) {
        setDone(res.message ?? 'Thank you.')
        router.refresh()
      } else toast.error(res.error)
    })
  if (done) return <Notice tone="success">{done}</Notice>
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <Button disabled={pending} onClick={() => respond('accepted')} size="lg">Accept quotation</Button>
        <Button disabled={pending} onClick={() => setMode('revision-requested')} variant="secondary">Request changes</Button>
        <Button disabled={pending} onClick={() => setMode('rejected')} variant="ghost">Decline</Button>
      </div>
      {mode ? (
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault()
            respond(mode, String(new FormData(e.currentTarget).get('message') ?? ''))
          }}
        >
          <Field id="qr-message" label={mode === 'rejected' ? 'Could you tell us why? (helps us improve)' : 'What would you like changed?'} required>
            <Textarea maxLength={2000} name="message" required rows={4} />
          </Field>
          <Button disabled={pending} type="submit" variant="secondary">Send</Button>
        </form>
      ) : null}
    </div>
  )
}
