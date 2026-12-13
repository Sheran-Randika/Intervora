import { createHash, timingSafeEqual } from 'node:crypto'

import { formatMinorPlain, type Minor } from '@/lib/money'

/**
 * PayHere Checkout API signatures (https://support.payhere.lk/api-&-mobile-sdk/checkout-api).
 *
 * hash   = UPPER(md5(merchant_id + order_id + amount(2dp, no separators) + currency + UPPER(md5(merchant_secret))))
 * md5sig = UPPER(md5(merchant_id + order_id + payhere_amount + payhere_currency + status_code + UPPER(md5(merchant_secret))))
 *
 * Must only ever run on the server – the merchant secret never reaches the browser.
 */

const md5Upper = (value: string) => createHash('md5').update(value, 'utf8').digest('hex').toUpperCase()

export const PAYHERE_STATUS = {
  SUCCESS: '2',
  PENDING: '0',
  CANCELED: '-1',
  FAILED: '-2',
  CHARGEDBACK: '-3',
} as const

export const PAYHERE_URLS = {
  sandbox: 'https://sandbox.payhere.lk/pay/checkout',
  live: 'https://www.payhere.lk/pay/checkout',
} as const

export function payhereCheckoutHash(args: {
  merchantId: string
  merchantSecret: string
  orderId: string
  amountMinor: Minor
  currency: string
}): string {
  return md5Upper(
    args.merchantId + args.orderId + formatMinorPlain(args.amountMinor) + args.currency + md5Upper(args.merchantSecret),
  )
}

export type PayHereNotification = {
  merchant_id: string
  order_id: string
  payment_id: string
  payhere_amount: string
  payhere_currency: string
  status_code: string
  md5sig: string
  method?: string
  status_message?: string
  custom_1?: string
  custom_2?: string
}

export function expectedNotificationSignature(n: Omit<PayHereNotification, 'md5sig'>, merchantSecret: string) {
  return md5Upper(n.merchant_id + n.order_id + n.payhere_amount + n.payhere_currency + n.status_code + md5Upper(merchantSecret))
}

/** Constant-time comparison of the received md5sig. */
export function verifyNotificationSignature(n: PayHereNotification, merchantSecret: string): boolean {
  if (!n.md5sig || typeof n.md5sig !== 'string') return false
  const expected = Buffer.from(expectedNotificationSignature(n, merchantSecret))
  const received = Buffer.from(n.md5sig.toUpperCase())
  return expected.length === received.length && timingSafeEqual(expected, received)
}

/** PayHere sends "1250.00"; convert exactly to minor units. */
export function payhereAmountToMinor(amount: string): Minor {
  if (!/^\d+(\.\d{1,2})?$/.test(amount)) throw new Error('Invalid PayHere amount')
  const [whole, fraction = ''] = amount.split('.')
  return Number(BigInt(whole) * 100n + BigInt(fraction.padEnd(2, '0')))
}

export function parseNotification(form: URLSearchParams | FormData): PayHereNotification | null {
  const get = (k: string) => {
    const v = form.get(k)
    return typeof v === 'string' ? v : undefined
  }
  const required = ['merchant_id', 'order_id', 'payment_id', 'payhere_amount', 'payhere_currency', 'status_code', 'md5sig'] as const
  const out: Record<string, string | undefined> = {}
  for (const key of required) {
    const v = get(key)
    if (!v) return null
    out[key] = v
  }
  for (const key of ['method', 'status_message', 'custom_1', 'custom_2']) out[key] = get(key)
  return out as PayHereNotification
}
