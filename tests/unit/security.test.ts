import { createHash } from 'node:crypto'
import { describe, expect, it } from 'vitest'

import { signAccessToken, verifyAccessToken } from '@/lib/auth/signed-links'
import { generateReference } from '@/lib/utils/reference'
import {
  expectedNotificationSignature,
  parseNotification,
  payhereAmountToMinor,
  payhereCheckoutHash,
  verifyNotificationSignature,
} from '@/lib/payments/payhere-signature'
import { normaliseSriLankanPhone, formatSriLankanPhone, whatsappLink, provinceForDistrict, DISTRICTS } from '@/lib/localisation/sri-lanka'
import { sanitiseFilename, sniffFile } from '@/lib/validation/files'
import { csvCell } from '@/endpoints/export'

const md5U = (s: string) => createHash('md5').update(s).digest('hex').toUpperCase()

describe('PayHere signatures', () => {
  const merchantId = '1211149'
  const secret = 'TEST_SECRET'

  it('builds the checkout hash per the documented formula', () => {
    const hash = payhereCheckoutHash({ merchantId, merchantSecret: secret, orderId: 'ORD-1', amountMinor: 125050, currency: 'LKR' })
    expect(hash).toBe(md5U(merchantId + 'ORD-1' + '1250.50' + 'LKR' + md5U(secret)))
  })

  it('verifies a genuine notification and rejects tampering', () => {
    const base = { merchant_id: merchantId, order_id: 'ORD-1', payment_id: '320025', payhere_amount: '1250.50', payhere_currency: 'LKR', status_code: '2' }
    const md5sig = expectedNotificationSignature(base, secret)
    expect(verifyNotificationSignature({ ...base, md5sig }, secret)).toBe(true)
    expect(verifyNotificationSignature({ ...base, md5sig: md5sig.toLowerCase() }, secret)).toBe(true)
    expect(verifyNotificationSignature({ ...base, payhere_amount: '1.00', md5sig }, secret)).toBe(false)
    expect(verifyNotificationSignature({ ...base, status_code: '2', md5sig: 'X' }, secret)).toBe(false)
    expect(verifyNotificationSignature({ ...base, md5sig }, 'WRONG')).toBe(false)
  })

  it('parses notifications and amounts', () => {
    const p = new URLSearchParams({ merchant_id: '1', order_id: 'o', payment_id: 'p', payhere_amount: '10.00', payhere_currency: 'LKR', status_code: '2', md5sig: 'x' })
    expect(parseNotification(p)?.order_id).toBe('o')
    p.delete('md5sig')
    expect(parseNotification(p)).toBeNull()
    expect(payhereAmountToMinor('1250.5')).toBe(125050)
    expect(() => payhereAmountToMinor('1,250.50')).toThrow()
  })
})

describe('signed access links', () => {
  const secret = 'x'.repeat(40)
  it('round-trips and enforces scope and expiry', () => {
    const now = Date.now()
    const t = signAccessToken({ scope: 'order', id: 42, ttlSeconds: 60, secret, now })
    expect(verifyAccessToken(t, { scope: 'order', secret, now })).toEqual({ id: '42' })
    expect(verifyAccessToken(t, { scope: 'quote', secret, now })).toBeNull()
    expect(verifyAccessToken(t, { scope: 'order', secret: 'y'.repeat(40), now })).toBeNull()
    expect(verifyAccessToken(t, { scope: 'order', secret, now: now + 61_000 })).toBeNull()
  })
  it('rejects tampered payloads', () => {
    const t = signAccessToken({ scope: 'order', id: 1, ttlSeconds: 60, secret })
    const [, sig] = t.split('.')
    const forged = `${Buffer.from('order:2:9999999999').toString('base64url')}.${sig}`
    expect(verifyAccessToken(forged, { scope: 'order', secret })).toBeNull()
    expect(verifyAccessToken('garbage', { scope: 'order', secret })).toBeNull()
  })
})

describe('references', () => {
  it('are prefixed, dated and unguessable', () => {
    const a = generateReference('ORD', new Date('2026-12-12T10:00:00Z'))
    expect(a).toMatch(/^ORD-261212-[2-9A-HJKMNP-Z]{6}$/)
    const many = new Set(Array.from({ length: 500 }, () => generateReference('QR')))
    expect(many.size).toBe(500)
  })
})

describe('Sri Lanka localisation', () => {
  it('has 25 districts across 9 provinces', () => {
    expect(DISTRICTS).toHaveLength(25)
    expect(provinceForDistrict('kandy')).toBe('central')
  })
  it('normalises phone numbers', () => {
    expect(normaliseSriLankanPhone('077 123 4567')).toBe('+94771234567')
    expect(normaliseSriLankanPhone('+94 77-123-4567')).toBe('+94771234567')
    expect(normaliseSriLankanPhone('0094112345678')).toBe('+94112345678')
    expect(normaliseSriLankanPhone('12345')).toBeNull()
    expect(formatSriLankanPhone('0771234567')).toBe('+94 77 123 4567')
    expect(whatsappLink('0771234567', 'Hi & hello')).toBe('https://wa.me/94771234567?text=Hi%20%26%20hello')
  })
})

describe('upload validation', () => {
  it('sniffs real file signatures', () => {
    expect(sniffFile(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]), 'a.jpg')?.kind).toBe('jpeg')
    expect(sniffFile(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d]), 'a.pdf')?.kind).toBe('pdf')
    expect(sniffFile(new Uint8Array([0x50, 0x4b, 0x03, 0x04]), 'boq.xlsx')?.kind).toBe('xlsx')
    expect(sniffFile(new Uint8Array([0x50, 0x4b, 0x03, 0x04]), 'evil.zip')).toBeNull()
    // An executable renamed to .jpg is rejected
    expect(sniffFile(new Uint8Array([0x4d, 0x5a, 0x90, 0x00]), 'photo.jpg')).toBeNull()
  })
  it('sanitises filenames', () => {
    expect(sanitiseFilename('../../etc/passwd')).toBe('passwd')
    expect(sanitiseFilename('my plan (final).pdf')).toBe('my-plan-_final_.pdf')
  })
})

describe('CSV export', () => {
  it('escapes and neutralises formulas', () => {
    expect(csvCell('a,b')).toBe('"a,b"')
    expect(csvCell('=HYPERLINK("x")')).toBe(`"'=HYPERLINK(""x"")"`)
    expect(csvCell(null)).toBe('')
  })
})
