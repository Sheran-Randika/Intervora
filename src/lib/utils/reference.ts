import { randomInt } from 'node:crypto'

import { colomboToday } from './time'

// Unambiguous alphabet: no 0/O, 1/I/L.
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'

/**
 * Human-friendly, non-sequential reference, e.g. ORD-261212-7KQ4M9.
 * The random part is cryptographically generated, so references are not guessable,
 * but they are NOT treated as secrets – access always requires auth or a signed token.
 */
export function generateReference(prefix: 'ORD' | 'QR' | 'QT' | 'SI' | 'CT' | 'CA' | 'SUB' | 'TA' | 'INQ' | 'PAY', now = new Date()) {
  const date = colomboToday(now).replace(/-/g, '').slice(2)
  let rand = ''
  for (let i = 0; i < 6; i++) rand += ALPHABET[randomInt(ALPHABET.length)]
  return `${prefix}-${date}-${rand}`
}
