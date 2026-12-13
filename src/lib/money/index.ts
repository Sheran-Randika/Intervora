/**
 * Exact money arithmetic.
 *
 * - Amounts are integers in minor units (LKR cents). 1 LKR = 100 minor units.
 * - Measures (area / length) are integers in milli-units (1 ft² = 1000).
 * - Multiplication/division use BigInt and round half-up once per operation.
 *
 * Never pass floats derived from user input to these functions without
 * converting them with `parseMajorToMinor` / `toMilli` first.
 */

export const CURRENCY = 'LKR' as const
export const MINOR_PER_MAJOR = 100
export const MILLI = 1000

export type Minor = number

export class MoneyError extends Error {}

export function assertMinor(value: number, label = 'amount'): asserts value is Minor {
  if (!Number.isSafeInteger(value)) {
    throw new MoneyError(`${label} must be a safe integer in minor units, received ${value}`)
  }
}

/** Integer division of BigInts with round-half-up (away from zero for .5). */
export function divRoundHalfUp(numerator: bigint, denominator: bigint): bigint {
  if (denominator === 0n) throw new MoneyError('Division by zero')
  const negative = numerator < 0n !== denominator < 0n
  const n = numerator < 0n ? -numerator : numerator
  const d = denominator < 0n ? -denominator : denominator
  const q = n / d
  const r = n % d
  const rounded = r * 2n >= d ? q + 1n : q
  return negative ? -rounded : rounded
}

function toSafeNumber(value: bigint): number {
  if (value > BigInt(Number.MAX_SAFE_INTEGER) || value < BigInt(Number.MIN_SAFE_INTEGER)) {
    throw new MoneyError('Amount exceeds safe integer range')
  }
  return Number(value)
}

/** amount × quantity (integer quantity). */
export function multiply(amount: Minor, quantity: number): Minor {
  assertMinor(amount)
  if (!Number.isSafeInteger(quantity)) throw new MoneyError('Quantity must be an integer')
  return toSafeNumber(BigInt(amount) * BigInt(quantity))
}

/** amount × (milli / 1000), rounded half-up. Used for per-ft² / per-metre prices. */
export function multiplyMilli(amount: Minor, milli: number): Minor {
  assertMinor(amount)
  if (!Number.isSafeInteger(milli)) throw new MoneyError('Measure must be integer milli-units')
  return toSafeNumber(divRoundHalfUp(BigInt(amount) * BigInt(milli), BigInt(MILLI)))
}

/** amount × basisPoints / 10_000, rounded half-up. 1800 bps = 18 %. */
export function percentageOf(amount: Minor, basisPoints: number): Minor {
  assertMinor(amount)
  if (!Number.isSafeInteger(basisPoints)) throw new MoneyError('Basis points must be an integer')
  return toSafeNumber(divRoundHalfUp(BigInt(amount) * BigInt(basisPoints), 10_000n))
}

export function sum(values: Minor[]): Minor {
  let total = 0n
  for (const v of values) {
    assertMinor(v)
    total += BigInt(v)
  }
  return toSafeNumber(total)
}

/**
 * Parse a user/admin entered major-unit string ("1,250.5", "1250") into minor units
 * without floating point. Accepts at most 2 decimal places.
 */
export function parseMajorToMinor(input: string | number): Minor {
  const raw = String(input).trim().replace(/,/g, '')
  if (!/^-?\d+(\.\d{1,2})?$/.test(raw)) throw new MoneyError(`Invalid amount "${input}"`)
  const negative = raw.startsWith('-')
  const [whole, fraction = ''] = raw.replace('-', '').split('.')
  const minor = BigInt(whole) * 100n + BigInt(fraction.padEnd(2, '0'))
  return toSafeNumber(negative ? -minor : minor)
}

/** Minor units → "1250.50" (no grouping). Used for payment gateways. */
export function formatMinorPlain(amount: Minor): string {
  assertMinor(amount)
  const negative = amount < 0
  const abs = Math.abs(amount)
  const whole = Math.floor(abs / 100)
  const fraction = String(abs % 100).padStart(2, '0')
  return `${negative ? '-' : ''}${whole}.${fraction}`
}

/** Minor units → "Rs. 1,250.50" for display. */
export function formatLKR(amount: Minor, opts: { showCents?: boolean } = {}): string {
  assertMinor(amount)
  const showCents = opts.showCents ?? amount % 100 !== 0
  const negative = amount < 0
  const abs = Math.abs(amount)
  const whole = Math.floor(abs / 100).toLocaleString('en-LK')
  const cents = String(abs % 100).padStart(2, '0')
  return `${negative ? '-' : ''}Rs. ${whole}${showCents ? `.${cents}` : ''}`
}

/** Decimal number/string → integer milli-units, max 3 decimals, no float maths. */
export function toMilli(input: string | number): number {
  const raw = typeof input === 'number' ? input.toFixed(3) : input.trim()
  if (!/^\d+(\.\d{1,3})?$/.test(raw)) throw new MoneyError(`Invalid measure "${input}"`)
  const [whole, fraction = ''] = raw.split('.')
  return toSafeNumber(BigInt(whole) * 1000n + BigInt(fraction.padEnd(3, '0')))
}

export function fromMilli(milli: number): number {
  return milli / MILLI
}
