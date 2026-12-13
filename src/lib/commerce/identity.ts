import 'server-only'

import { cookies } from 'next/headers'

import { getCustomer } from '@/lib/data/payload'
import { CART_COOKIE, CART_COUNT_COOKIE, newGuestToken, type CartIdentity } from './server'

const secure = process.env.NODE_ENV === 'production'
const SIXTY_DAYS = 60 * 60 * 24 * 60

/**
 * Who owns the cart for this request: the signed-in customer, otherwise an
 * opaque random guest token held in an httpOnly cookie (only its SHA-256 hash
 * is stored in the database).
 */
export async function cartIdentity(opts: { create?: boolean } = {}): Promise<CartIdentity> {
  const customer = await getCustomer()
  if (customer) return { customerId: customer.id }
  const jar = await cookies()
  let token = jar.get(CART_COOKIE)?.value ?? null
  if (!token && opts.create) {
    token = newGuestToken()
    jar.set(CART_COOKIE, token, { httpOnly: true, sameSite: 'lax', secure, path: '/', maxAge: SIXTY_DAYS })
  }
  return { guestToken: token }
}

export async function guestCartToken(): Promise<string | null> {
  return (await cookies()).get(CART_COOKIE)?.value ?? null
}

export async function clearGuestCartCookie() {
  ;(await cookies()).delete(CART_COOKIE)
}

/** Non-sensitive line count for the header badge (readable by client JS). */
export async function setCartCountCookie(count: number) {
  ;(await cookies()).set(CART_COUNT_COOKIE, String(Math.max(0, Math.min(count, 999))), { httpOnly: false, sameSite: 'lax', secure, path: '/', maxAge: SIXTY_DAYS })
}
