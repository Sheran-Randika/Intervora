import { createHmac, timingSafeEqual } from 'node:crypto'

/**
 * Token for the cache-flush route, derived from PAYLOAD_SECRET so scripts that
 * already hold the server secret (seed, deploy hooks) can call it without
 * another env var. Never sent to the browser.
 */
export function revalidateToken(): string | null {
  const secret = process.env.PAYLOAD_SECRET
  return secret ? createHmac('sha256', secret).update('revalidate-all:v2').digest('hex') : null
}

export function isValidRevalidateToken(header: string | null): boolean {
  const expected = revalidateToken()
  if (!expected || !header?.startsWith('Bearer ')) return false
  const a = Buffer.from(header.slice(7))
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}
