'use server'

import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

import { cartIdentity, clearGuestCartCookie, guestCartToken, setCartCountCookie } from '@/lib/commerce/identity'
import { cartCount, mergeGuestCart } from '@/lib/commerce/server'
import { getCustomer, getPayloadClient } from '@/lib/data/payload'
import { guardSubmission, HONEYPOT_FIELD, type ActionResult } from '@/lib/forms/guard'
import { provinceForDistrict } from '@/lib/localisation/sri-lanka'
import { addressSchema, emailSchema, fieldErrors, loginSchema, nameSchema, passwordSchema, phoneSchema, registerSchema } from '@/lib/validation/schemas'

/**
 * Customer authentication and self-service. Payload issues the JWT; we store it
 * in the same httpOnly `payload-token` cookie Payload itself uses, so
 * `payload.auth()` recognises the session everywhere.
 */

const TOKEN_COOKIE = 'payload-token'
const secure = process.env.NODE_ENV === 'production'

async function setSession(token: string, exp?: number) {
  ;(await cookies()).set(TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure,
    path: '/',
    expires: exp ? new Date(exp * 1000) : undefined,
  })
}

/** Only allow same-site relative redirects after sign-in. */
function safeNext(next: unknown): string {
  return typeof next === 'string' && /^\/(?!\/)[^\s\\]*$/.test(next) && !next.startsWith('/admin') ? next : '/account'
}

async function afterSignIn(customerId: number) {
  const payload = await getPayloadClient()
  await mergeGuestCart(payload, customerId, await guestCartToken()).catch((err) => payload.logger.error({ err, msg: 'Cart merge failed' }))
  await clearGuestCartCookie()
  await setCartCountCookie(await cartCount(payload, { customerId }))
}

export async function loginAction(raw: unknown, next?: string): Promise<ActionResult<{ redirectTo: string }>> {
  const payload = await getPayloadClient()
  const g = await guardSubmission(payload, {}, { action: 'login', limit: 10, windowSeconds: 900 })
  if (!g.ok) return { ok: false, error: g.error }
  const parsed = loginSchema.safeParse(raw)
  if (!parsed.success) return { ok: false, error: 'Please check the highlighted fields.', fieldErrors: fieldErrors(parsed.error) }
  try {
    const result = await payload.login({ collection: 'customers', data: parsed.data })
    if (!result.token || !result.user) throw new Error('No token')
    await setSession(result.token, result.exp)
    await afterSignIn(result.user.id)
    return { ok: true, data: { redirectTo: safeNext(next) } }
  } catch (err) {
    const message = err instanceof Error ? err.message : ''
    if (/verify/i.test(message)) return { ok: false, error: 'Please verify your email address first – check your inbox for the link we sent.' }
    if (/locked/i.test(message)) return { ok: false, error: 'This account is temporarily locked after several failed attempts. Try again in 15 minutes or reset your password.' }
    return { ok: false, error: 'The email or password is incorrect.' }
  }
}

export async function registerAction(raw: unknown): Promise<ActionResult<{ email: string }>> {
  const payload = await getPayloadClient()
  const r = raw as Record<string, unknown>
  const g = await guardSubmission(payload, { honeypot: r?.[HONEYPOT_FIELD], startedAt: r?._started }, { action: 'register', limit: 5, windowSeconds: 3600 })
  if (!g.ok) return g.silent ? { ok: true, data: { email: '' } } : { ok: false, error: g.error }
  const parsed = registerSchema.safeParse(raw)
  if (!parsed.success) return { ok: false, error: 'Please check the highlighted fields.', fieldErrors: fieldErrors(parsed.error) }
  const existing = await payload.count({ collection: 'customers', where: { email: { equals: parsed.data.email } }, overrideAccess: true })
  if (existing.totalDocs > 0) {
    // Do not reveal whether an address is registered; tell them to sign in or reset instead.
    return { ok: true, data: { email: parsed.data.email } }
  }
  try {
    // overrideAccess: false so field-level access (roles, trade account) applies to this public request.
    await payload.create({
      collection: 'customers',
      data: { name: parsed.data.name, email: parsed.data.email, phone: parsed.data.phone, password: parsed.data.password, marketingConsent: parsed.data.marketingConsent },
      overrideAccess: false,
    })
    return { ok: true, data: { email: parsed.data.email } }
  } catch (err) {
    payload.logger.error({ err, msg: 'Registration failed' })
    return { ok: false, error: 'We could not create your account. Please try again.' }
  }
}

export async function logoutAction(): Promise<void> {
  const jar = await cookies()
  jar.delete(TOKEN_COOKIE)
  jar.delete('cart-count')
}

export async function forgotPasswordAction(raw: unknown): Promise<ActionResult<null>> {
  const payload = await getPayloadClient()
  const g = await guardSubmission(payload, {}, { action: 'forgot', limit: 5, windowSeconds: 3600 })
  if (!g.ok) return { ok: false, error: g.error }
  const parsed = z.object({ email: emailSchema }).safeParse(raw)
  if (!parsed.success) return { ok: false, error: 'Enter a valid email address.', fieldErrors: fieldErrors(parsed.error) }
  await payload.forgotPassword({ collection: 'customers', data: { email: parsed.data.email } }).catch(() => undefined)
  // Same response whether or not the account exists.
  return { ok: true, data: null }
}

export async function resetPasswordAction(raw: unknown): Promise<ActionResult<{ redirectTo: string }>> {
  const payload = await getPayloadClient()
  const g = await guardSubmission(payload, {}, { action: 'reset', limit: 10, windowSeconds: 3600 })
  if (!g.ok) return { ok: false, error: g.error }
  const parsed = z.object({ token: z.string().min(10).max(400), password: passwordSchema }).safeParse(raw)
  if (!parsed.success) return { ok: false, error: 'Please check the highlighted fields.', fieldErrors: fieldErrors(parsed.error) }
  try {
    const result = await payload.resetPassword({ collection: 'customers', data: parsed.data, overrideAccess: true })
    if (result.token && result.user) {
      await setSession(result.token)
      await afterSignIn(Number(result.user.id))
    }
    return { ok: true, data: { redirectTo: '/account' } }
  } catch {
    return { ok: false, error: 'This reset link is invalid or has expired. Please request a new one.' }
  }
}

export async function verifyEmailAction(token: string): Promise<ActionResult<null>> {
  const payload = await getPayloadClient()
  if (typeof token !== 'string' || token.length < 10 || token.length > 400) return { ok: false, error: 'Invalid verification link.' }
  try {
    await payload.verifyEmail({ collection: 'customers', token })
    return { ok: true, data: null }
  } catch {
    return { ok: false, error: 'This verification link is invalid or has already been used.' }
  }
}

// ---------------------------------------------------------------------------
// Self-service (signed-in customers). Every write runs with overrideAccess: false
// as the customer, so Payload's collection/field rules apply.
// ---------------------------------------------------------------------------

async function requireCustomer() {
  const customer = await getCustomer()
  if (!customer) throw new Error('UNAUTHENTICATED')
  return { payload: await getPayloadClient(), customer, user: { ...customer, collection: 'customers' as const } }
}

const profileSchema = z.object({
  name: nameSchema,
  phone: phoneSchema.optional().or(z.literal('').transform(() => undefined)),
  companyName: z.string().trim().max(160).optional(),
  marketingConsent: z.boolean().default(false),
})

export async function updateProfileAction(raw: unknown): Promise<ActionResult<null>> {
  try {
    const { payload, customer, user } = await requireCustomer()
    const parsed = profileSchema.safeParse(raw)
    if (!parsed.success) return { ok: false, error: 'Please check the highlighted fields.', fieldErrors: fieldErrors(parsed.error) }
    await payload.update({ collection: 'customers', id: customer.id, data: { ...parsed.data, phone: parsed.data.phone ?? '' }, overrideAccess: false, user })
    revalidatePath('/account', 'layout')
    return { ok: true, data: null, message: 'Profile updated.' }
  } catch {
    return { ok: false, error: 'Please sign in again.' }
  }
}

export async function changePasswordAction(raw: unknown): Promise<ActionResult<null>> {
  try {
    const { payload, customer, user } = await requireCustomer()
    const parsed = z.object({ currentPassword: z.string().min(1, 'Enter your current password'), password: passwordSchema }).safeParse(raw)
    if (!parsed.success) return { ok: false, error: 'Please check the highlighted fields.', fieldErrors: fieldErrors(parsed.error) }
    const g = await guardSubmission(payload, {}, { action: `password:${customer.id}`, limit: 5, windowSeconds: 900 })
    if (!g.ok) return { ok: false, error: g.error }
    try {
      await payload.login({ collection: 'customers', data: { email: customer.email, password: parsed.data.currentPassword } })
    } catch {
      return { ok: false, error: 'Your current password is incorrect.', fieldErrors: { currentPassword: 'Incorrect password' } }
    }
    await payload.update({ collection: 'customers', id: customer.id, data: { password: parsed.data.password }, overrideAccess: false, user })
    const fresh = await payload.login({ collection: 'customers', data: { email: customer.email, password: parsed.data.password } })
    if (fresh.token) await setSession(fresh.token, fresh.exp)
    return { ok: true, data: null, message: 'Password changed.' }
  } catch {
    return { ok: false, error: 'Please sign in again.' }
  }
}

const savedAddressSchema = addressSchema.extend({
  label: z.string().trim().max(60).optional(),
  isDefaultShipping: z.boolean().default(false),
  isDefaultBilling: z.boolean().default(false),
})

export async function saveAddressAction(raw: unknown, index?: number): Promise<ActionResult<null>> {
  try {
    const { payload, customer, user } = await requireCustomer()
    const parsed = savedAddressSchema.safeParse(raw)
    if (!parsed.success) return { ok: false, error: 'Please check the highlighted fields.', fieldErrors: fieldErrors(parsed.error) }
    const entry = { ...parsed.data, province: provinceForDistrict(parsed.data.district) }
    let list = [...(customer.addresses ?? [])].map(({ id: _id, ...rest }) => rest)
    if (index != null && list[index]) list[index] = entry as never
    else {
      if (list.length >= 10) return { ok: false, error: 'You can save up to 10 addresses.' }
      list.push(entry as never)
    }
    if (entry.isDefaultShipping) list = list.map((a) => (a === (entry as never) ? a : { ...a, isDefaultShipping: false }))
    if (entry.isDefaultBilling) list = list.map((a) => (a === (entry as never) ? a : { ...a, isDefaultBilling: false }))
    await payload.update({ collection: 'customers', id: customer.id, data: { addresses: list }, overrideAccess: false, user })
    revalidatePath('/account/addresses')
    return { ok: true, data: null, message: 'Address saved.' }
  } catch {
    return { ok: false, error: 'Please sign in again.' }
  }
}

export async function deleteAddressAction(index: number): Promise<ActionResult<null>> {
  try {
    const { payload, customer, user } = await requireCustomer()
    const list = (customer.addresses ?? []).filter((_, i) => i !== index).map(({ id: _id, ...rest }) => rest)
    await payload.update({ collection: 'customers', id: customer.id, data: { addresses: list }, overrideAccess: false, user })
    revalidatePath('/account/addresses')
    return { ok: true, data: null }
  } catch {
    return { ok: false, error: 'Please sign in again.' }
  }
}

export async function toggleSavedProductAction(productId: number): Promise<ActionResult<{ saved: boolean }>> {
  const customer = await getCustomer()
  if (!customer) return { ok: false, error: 'Sign in to save products.' }
  const parsed = z.number().int().positive().safeParse(productId)
  if (!parsed.success) return { ok: false, error: 'Invalid product.' }
  const payload = await getPayloadClient()
  const current = (customer.savedProducts ?? []).map((p) => (typeof p === 'object' ? p.id : p))
  const saved = !current.includes(parsed.data)
  const next = saved ? [...current, parsed.data].slice(-200) : current.filter((id) => id !== parsed.data)
  await payload.update({ collection: 'customers', id: customer.id, data: { savedProducts: next }, overrideAccess: false, user: { ...customer, collection: 'customers' } })
  revalidatePath('/account/saved-products')
  return { ok: true, data: { saved } }
}

/** Used by the header to keep the cart badge honest after sign-in/out. */
export async function currentCartCount(): Promise<number> {
  const payload = await getPayloadClient()
  return cartCount(payload, await cartIdentity())
}

const responseSchema = z.object({
  quotationId: z.number().int().positive(),
  action: z.enum(['accepted', 'revision-requested', 'rejected']),
  message: z.string().trim().max(2000).optional(),
})

/**
 * Customer response to a sent quotation. Ownership is checked by reading the
 * quotation as the customer (collection access); the status change itself is
 * a system write limited to these three outcomes on a currently-sent version.
 */
export async function respondToQuotationAction(raw: unknown): Promise<ActionResult<null>> {
  try {
    const { payload, user } = await requireCustomer()
    const parsed = responseSchema.safeParse(raw)
    if (!parsed.success) return { ok: false, error: 'Invalid response.' }
    const { quotationId, action, message } = parsed.data
    const { docs } = await payload.find({ collection: 'quotations', where: { id: { equals: quotationId } }, limit: 1, depth: 0, overrideAccess: false, user })
    const q = docs[0]
    if (!q) return { ok: false, error: 'Quotation not found.' }
    if (q.status !== 'sent') return { ok: false, error: 'This quotation is no longer awaiting a response.' }
    if (q.validUntil && new Date(q.validUntil) < new Date()) return { ok: false, error: 'This quotation has expired. Please request an updated quotation.' }
    if (action !== 'accepted' && !message) return { ok: false, error: 'Please tell us what you would like changed.', fieldErrors: { message: 'Required' } }

    await payload.update({
      collection: 'quotations',
      id: q.id,
      data: {
        status: action,
        customerResponses: [...(q.customerResponses ?? []), { action, message, version: q.currentVersion ?? 0, at: new Date().toISOString() }],
      },
      overrideAccess: true,
      context: { allowLockedEdit: true },
    })
    const { createLocalReq } = await import('payload')
    const { notifyStaff } = await import('@/lib/notifications/server')
    const req = await createLocalReq({}, payload)
    await notifyStaff(req, 'sales', {
      template: 'quotation-response',
      subject: `Quotation ${q.reference}: customer ${action.replace('-', ' ')}`,
      heading: `Customer response to ${q.reference}`,
      paragraphs: [`The customer has ${action === 'accepted' ? 'accepted' : action === 'rejected' ? 'declined' : 'requested a revision of'} version ${q.currentVersion}.`, ...(message ? [`Message: ${message}`] : [])],
      cta: { label: 'Open quotation', href: `/admin/collections/quotations/${q.id}` },
      relatedCollection: 'quotations',
      relatedId: q.id,
    }).catch((err) => payload.logger.error({ err, msg: 'Quotation response email failed' }))
    revalidatePath(`/account/quotations/${q.id}`)
    return { ok: true, data: null, message: action === 'accepted' ? 'Thank you – our team will contact you to confirm the next steps.' : 'Thank you – our team will be in touch.' }
  } catch {
    return { ok: false, error: 'Please sign in again.' }
  }
}
