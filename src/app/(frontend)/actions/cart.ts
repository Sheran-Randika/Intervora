'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'

import { cartIdentity, setCartCountCookie } from '@/lib/commerce/identity'
import { addToCart, CartError, cartCount, deliveryOptionFor, paymentOptions, pickupOption, priceCart, setCartQuantity, setDiscountCode } from '@/lib/commerce/server'
import { getPayloadClient } from '@/lib/data/payload'
import type { ActionResult } from '@/lib/forms/guard'
import { clientIp } from '@/lib/forms/guard'
import { DISTRICT_VALUES } from '@/lib/localisation/sri-lanka'
import { rateLimit } from '@/lib/security/rate-limit'

const id = z.coerce.number().int().positive()
const qty = z.coerce.number().int().min(0).max(100_000)

async function fail(err: unknown): Promise<ActionResult<never>> {
  if (err instanceof CartError) return { ok: false, error: err.message }
  ;(await getPayloadClient()).logger.error({ err, msg: 'Cart action failed' })
  return { ok: false, error: 'Something went wrong. Please try again.' }
}

async function throttle(action: string) {
  const payload = await getPayloadClient()
  const r = await rateLimit(payload, { key: `${action}:${await clientIp()}`, limit: 120, windowSeconds: 600 })
  return r.ok
}

export async function addToCartAction(input: { productId: number; variantId?: number | null; quantity: number }): Promise<ActionResult<{ count: number }>> {
  const parsed = z.object({ productId: id, variantId: id.nullish(), quantity: qty.min(1) }).safeParse(input)
  if (!parsed.success) return { ok: false, error: 'Enter a valid quantity.' }
  if (!(await throttle('cart'))) return { ok: false, error: 'Too many requests. Please wait a moment.' }
  try {
    const payload = await getPayloadClient()
    const identity = await cartIdentity({ create: true })
    const cart = await addToCart(payload, identity, parsed.data)
    const count = cart.items?.length ?? 0
    await setCartCountCookie(count)
    revalidatePath('/cart')
    return { ok: true, data: { count } }
  } catch (err) {
    return fail(err)
  }
}

export async function updateCartLineAction(input: { index: number; quantity: number }): Promise<ActionResult<{ count: number }>> {
  const parsed = z.object({ index: z.number().int().min(0).max(100), quantity: qty }).safeParse(input)
  if (!parsed.success) return { ok: false, error: 'Enter a valid quantity.' }
  try {
    const payload = await getPayloadClient()
    const identity = await cartIdentity()
    const cart = await setCartQuantity(payload, identity, parsed.data)
    const count = cart.items?.length ?? 0
    await setCartCountCookie(count)
    revalidatePath('/cart')
    revalidatePath('/checkout')
    return { ok: true, data: { count } }
  } catch (err) {
    return fail(err)
  }
}

export async function applyDiscountAction(code: string): Promise<ActionResult<{ message: string }>> {
  const clean = z.string().trim().max(40).safeParse(code)
  if (!clean.success) return { ok: false, error: 'Enter a valid code.' }
  // Discount codes are guessable; limit attempts per IP.
  const payload = await getPayloadClient()
  const r = await rateLimit(payload, { key: `discount:${await clientIp()}`, limit: 15, windowSeconds: 900 })
  if (!r.ok) return { ok: false, error: 'Too many attempts. Please try again later.' }
  try {
    const identity = await cartIdentity({ create: true })
    await setDiscountCode(payload, identity, clean.data || null)
    const priced = await priceCart(payload, identity)
    revalidatePath('/cart')
    revalidatePath('/checkout')
    if (clean.data && priced.totals.discountError) {
      await setDiscountCode(payload, identity, null)
      return { ok: false, error: priced.totals.discountError }
    }
    return { ok: true, data: { message: clean.data ? 'Discount applied.' : 'Discount removed.' } }
  } catch (err) {
    return fail(err)
  }
}

export async function refreshCartCount(): Promise<number> {
  const payload = await getPayloadClient()
  const count = await cartCount(payload, await cartIdentity())
  await setCartCountCookie(count)
  return count
}

export type CheckoutQuote = {
  subtotalMinor: number
  discountMinor: number
  deliveryMinor: number
  taxMinor: number
  totalMinor: number
  delivery: { available: boolean; label: string; reason?: string; estimatedDays?: string | null }
  payments: { method: string; label: string; description: string; available: boolean; reason?: string }[]
  issues: string[]
}

/** Live totals for the checkout summary as the customer changes district or fulfilment. */
export async function quoteCheckoutAction(input: { method: 'delivery' | 'pickup'; district?: string | null }): Promise<ActionResult<CheckoutQuote>> {
  const parsed = z
    .object({ method: z.enum(['delivery', 'pickup']), district: z.enum(DISTRICT_VALUES).nullish() })
    .safeParse(input)
  if (!parsed.success) return { ok: false, error: 'Invalid selection.' }
  try {
    const payload = await getPayloadClient()
    const identity = await cartIdentity()
    const base = await priceCart(payload, identity)
    const fulfilment =
      parsed.data.method === 'pickup'
        ? await pickupOption(payload)
        : await deliveryOptionFor(payload, parsed.data.district, base.totals.subtotalMinor - base.totals.discountMinor)
    const priced = fulfilment.available ? await priceCart(payload, identity, { delivery: fulfilment }) : base
    const payments = await paymentOptions(payload, { fulfilment, totalMinor: priced.totals.totalMinor })
    return {
      ok: true,
      data: {
        subtotalMinor: priced.totals.subtotalMinor,
        discountMinor: priced.totals.discountMinor,
        deliveryMinor: fulfilment.available ? priced.totals.deliveryMinor : 0,
        taxMinor: priced.totals.taxMinor,
        totalMinor: priced.totals.totalMinor,
        delivery: { available: fulfilment.available, label: fulfilment.label, reason: fulfilment.reason, estimatedDays: fulfilment.estimatedDays },
        payments: payments.map(({ method, label, description, available, reason }) => ({ method, label, description, available, reason })),
        issues: priced.totals.issues.map((i) => i.message),
      },
    }
  } catch (err) {
    return fail(err)
  }
}
