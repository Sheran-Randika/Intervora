'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState, useTransition } from 'react'

import { forgotPasswordAction, loginAction, registerAction, resetPasswordAction, verifyEmailAction } from '@/app/(frontend)/actions/account'
import { notifyCartUpdated } from '@/components/layout/CartCount'
import { Button, Checkbox, Field, Input, Notice } from '@/components/ui'

type Errors = Record<string, string>

function useAction() {
  const [pending, start] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Errors>({})
  return { pending, start, error, setError, fieldErrors, setFieldErrors }
}

const values = (form: HTMLFormElement) => Object.fromEntries(new FormData(form).entries()) as Record<string, string>

export function LoginForm({ next }: { next?: string }) {
  const router = useRouter()
  const a = useAction()
  return (
    <form
      className="space-y-5"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const v = values(e.currentTarget)
        a.setError(null)
        a.start(async () => {
          const res = await loginAction({ email: v.email, password: v.password }, next)
          if (res.ok) {
            notifyCartUpdated()
            router.push(res.data.redirectTo)
            router.refresh()
          } else {
            a.setError(res.error)
            a.setFieldErrors(res.fieldErrors ?? {})
          }
        })
      }}
    >
      <Field error={a.fieldErrors.email} id="l-email" label="Email" required><Input autoComplete="email" name="email" type="email" /></Field>
      <Field error={a.fieldErrors.password} id="l-password" label="Password" required><Input autoComplete="current-password" name="password" type="password" /></Field>
      {a.error ? <Notice tone="error">{a.error}</Notice> : null}
      <Button className="w-full" disabled={a.pending} size="lg" type="submit">{a.pending ? 'Signing in…' : 'Sign in'}</Button>
      <p className="flex flex-wrap justify-between gap-2 text-sm">
        <Link className="link-underline" href="/forgot-password">Forgot your password?</Link>
        <Link className="link-underline" href={`/register${next ? `?next=${encodeURIComponent(next)}` : ''}`}>Create an account</Link>
      </p>
    </form>
  )
}

export function RegisterForm() {
  const a = useAction()
  const [done, setDone] = useState<string | null>(null)
  const [started] = useState(() => Date.now())
  if (done !== null) {
    return (
      <Notice title="Check your email" tone="success">
        If {done || 'this address'} can be registered, we have sent a link to verify it. Follow the link to activate your account, then sign in. Already have an account? <Link className="underline" href="/login">Sign in</Link> or <Link className="underline" href="/forgot-password">reset your password</Link>.
      </Notice>
    )
  }
  return (
    <form
      className="relative space-y-5"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const v = values(e.currentTarget)
        a.setError(null)
        a.start(async () => {
          const res = await registerAction({ name: v.name, email: v.email, phone: v.phone, password: v.password, marketingConsent: v.marketingConsent === 'on', website_url: v.website_url, _started: started })
          if (res.ok) setDone(res.data.email)
          else {
            a.setError(res.error)
            a.setFieldErrors(res.fieldErrors ?? {})
          }
        })
      }}
    >
      <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="r-website">Website</label>
        <input autoComplete="off" id="r-website" name="website_url" tabIndex={-1} />
      </div>
      <Field error={a.fieldErrors.name} id="r-name" label="Full name" required><Input autoComplete="name" name="name" /></Field>
      <Field error={a.fieldErrors.email} id="r-email" label="Email" required><Input autoComplete="email" name="email" type="email" /></Field>
      <Field error={a.fieldErrors.phone} id="r-phone" label="Mobile number (optional)"><Input autoComplete="tel" name="phone" type="tel" /></Field>
      <Field error={a.fieldErrors.password} hint="At least 10 characters, with letters and a number." id="r-password" label="Password" required><Input autoComplete="new-password" name="password" type="password" /></Field>
      <Checkbox label="Send me occasional product news and offers (you can unsubscribe at any time)." name="marketingConsent" />
      {a.error ? <Notice tone="error">{a.error}</Notice> : null}
      <Button className="w-full" disabled={a.pending} size="lg" type="submit">{a.pending ? 'Creating account…' : 'Create account'}</Button>
      <p className="text-sm text-muted">By creating an account you agree to our <Link className="underline" href="/terms">terms</Link> and <Link className="underline" href="/privacy-policy">privacy policy</Link>.</p>
    </form>
  )
}

export function ForgotPasswordForm() {
  const a = useAction()
  const [sent, setSent] = useState(false)
  if (sent) return <Notice title="Check your email" tone="success">If an account exists for that address, we have sent a link to reset the password. The link is valid for one hour.</Notice>
  return (
    <form
      className="space-y-5"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const v = values(e.currentTarget)
        a.start(async () => {
          const res = await forgotPasswordAction({ email: v.email })
          if (res.ok) setSent(true)
          else {
            a.setError(res.error)
            a.setFieldErrors(res.fieldErrors ?? {})
          }
        })
      }}
    >
      <Field error={a.fieldErrors.email} id="f-email" label="Email" required><Input autoComplete="email" name="email" type="email" /></Field>
      {a.error ? <Notice tone="error">{a.error}</Notice> : null}
      <Button className="w-full" disabled={a.pending} size="lg" type="submit">Send reset link</Button>
    </form>
  )
}

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter()
  const a = useAction()
  return (
    <form
      className="space-y-5"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const v = values(e.currentTarget)
        if (v.password !== v.confirm) {
          a.setFieldErrors({ confirm: 'Passwords do not match' })
          return
        }
        a.start(async () => {
          const res = await resetPasswordAction({ token, password: v.password })
          if (res.ok) {
            router.push(res.data.redirectTo)
            router.refresh()
          } else {
            a.setError(res.error)
            a.setFieldErrors(res.fieldErrors ?? {})
          }
        })
      }}
    >
      <Field error={a.fieldErrors.password} hint="At least 10 characters, with letters and a number." id="rp-password" label="New password" required><Input autoComplete="new-password" name="password" type="password" /></Field>
      <Field error={a.fieldErrors.confirm} id="rp-confirm" label="Confirm new password" required><Input autoComplete="new-password" name="confirm" type="password" /></Field>
      {a.error ? <Notice tone="error">{a.error}</Notice> : null}
      <Button className="w-full" disabled={a.pending} size="lg" type="submit">Set new password</Button>
    </form>
  )
}

export function VerifyEmail({ token }: { token: string }) {
  const [state, setState] = useState<'pending' | 'ok' | 'error'>('pending')
  const [message, setMessage] = useState('')
  useEffect(() => {
    verifyEmailAction(token).then((res) => {
      setState(res.ok ? 'ok' : 'error')
      if (!res.ok) setMessage(res.error)
    })
  }, [token])
  if (state === 'pending') return <p aria-live="polite" className="text-muted">Verifying your email address…</p>
  if (state === 'error') return <Notice tone="error">{message} <Link className="underline" href="/login">Sign in</Link></Notice>
  return (
    <Notice title="Email verified" tone="success">
      Your account is active. <Link className="underline" href="/login">Sign in</Link>
    </Notice>
  )
}
