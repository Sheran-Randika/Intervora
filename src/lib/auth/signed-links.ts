import { createHmac, timingSafeEqual } from 'node:crypto'

/**
 * Expiring HMAC-signed tokens for guest access to a single record
 * (e.g. "view my order" links in confirmation emails).
 *
 * token = base64url(payload) + "." + base64url(HMAC-SHA256(secret, payload))
 * payload = `${scope}:${id}:${expiresAtEpochSeconds}`
 */

const b64 = (buf: Buffer | string) => Buffer.from(buf).toString('base64url')

export function signAccessToken(args: { scope: string; id: string | number; ttlSeconds: number; secret: string; now?: number }) {
  const exp = Math.floor((args.now ?? Date.now()) / 1000) + args.ttlSeconds
  const payload = `${args.scope}:${args.id}:${exp}`
  const sig = createHmac('sha256', args.secret).update(payload).digest()
  return `${b64(payload)}.${b64(sig)}`
}

export function verifyAccessToken(
  token: string,
  args: { scope: string; secret: string; now?: number },
): { id: string } | null {
  if (typeof token !== 'string' || token.length > 512) return null
  const [p, s] = token.split('.')
  if (!p || !s) return null
  let payload: string
  try {
    payload = Buffer.from(p, 'base64url').toString('utf8')
  } catch {
    return null
  }
  const expected = createHmac('sha256', args.secret).update(payload).digest()
  const received = Buffer.from(s, 'base64url')
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null
  const [scope, id, exp] = payload.split(':')
  if (scope !== args.scope || !id || !exp) return null
  if (Number(exp) < Math.floor((args.now ?? Date.now()) / 1000)) return null
  return { id }
}
