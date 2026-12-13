/**
 * Integration tests against a real PostgreSQL database.
 *
 * They run against `<DATABASE_URL database>_test` (or DATABASE_URL_TEST), never
 * the development database, and reset the schema on every run.
 * Create it once:  createdb intervora_test
 */
import { createHash } from 'node:crypto'
import type { Payload, PayloadRequest } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

const baseUrl = process.env.DATABASE_URL ?? ''
const testUrl = process.env.DATABASE_URL_TEST ?? baseUrl.replace(/\/([^/?]+)(\?.*)?$/, (_m, name: string, q = '') => `/${name}_test${q}`)
const hasDb = Boolean(baseUrl) && !baseUrl.includes('CHANGE_ME')

process.env.DATABASE_URL = testUrl
process.env.PAYHERE_MERCHANT_ID = 'TEST-MERCHANT'
process.env.PAYHERE_MERCHANT_SECRET = 'test-secret'
process.env.PAYHERE_SANDBOX = 'true'

type Ids = Record<string, number>

describe.skipIf(!hasDb)('backend integration', () => {
  let payload: Payload
  let commerce: typeof import('@/lib/commerce/server')
  let inventory: typeof import('@/lib/inventory/server')
  const ids: Ids = {}

  const asCustomer = (id: number, roles: string[] = ['customer']) => ({ id, collection: 'customers', roles, email: `c${id}@example.test` }) as never
  const asUser = (id: number, roles: string[]) => ({ id, collection: 'users', roles, email: `u${id}@example.test` }) as never

  beforeAll(async () => {
    if (!testUrl.includes('_test') && !process.env.DATABASE_URL_TEST) throw new Error('Refusing to run integration tests outside a *_test database')
    const { getPayload } = await import('payload')
    const config = (await import('@payload-config')).default
    payload = await getPayload({ config })
    await payload.db.dropDatabase?.({ adapter: payload.db as never }).catch(() => undefined)
    const { migrations } = await import('@/migrations')
    await payload.db.migrate({ migrations: migrations as never })
    commerce = await import('@/lib/commerce/server')
    inventory = await import('@/lib/inventory/server')

    // Fixtures --------------------------------------------------------------
    const sharp = (await import('sharp')).default
    const png = await sharp({ create: { width: 8, height: 8, channels: 3, background: '#A78660' } }).png().toBuffer()
    const media = await payload.create({
      collection: 'media',
      data: { alt: 'Test swatch' },
      file: { data: png, mimetype: 'image/png', name: 'swatch.png', size: png.length },
      overrideAccess: true,
    })
    ids.media = media.id
    const category = await payload.create({ collection: 'categories', data: { title: 'Ceilings', slug: 'ceilings' }, overrideAccess: true })
    ids.category = category.id

    const product = async (sku: string, extra: Record<string, unknown> = {}) =>
      (
        await payload.create({
          collection: 'products',
          data: {
            title: `Panel ${sku}`,
            slug: sku.toLowerCase(),
            sku,
            images: [ids.media],
            categories: [ids.category],
            sellingMode: 'retail',
            pricingUnit: 'piece',
            saleUnit: 'piece',
            priceMinor: 250_000,
            trackInventory: true,
            _status: 'published',
            ...extra,
          } as never,
          overrideAccess: true,
        })
      ).id
    ids.tracked = await product('TRK-1')
    ids.untracked = await product('UNT-1', { trackInventory: false })
    ids.quoteOnly = await product('QTE-1', { sellingMode: 'request-price', priceMinor: null })

    // Stock is a system field: it can only be set through an inventory movement.
    await payload.create({ collection: 'inventory-movements', data: { product: ids.tracked, quantityChange: 5, reason: 'received' }, overrideAccess: true })

    await payload.create({ collection: 'delivery-zones', data: { name: 'Colombo', districts: ['colombo'], feeMinor: 150_000, codAvailable: true, active: true }, overrideAccess: true })

    for (const n of [1, 2]) {
      const c = await payload.create({
        collection: 'customers',
        data: { email: `buyer${n}@example.test`, password: 'Sup3rSecretPass', name: `Buyer ${n}`, _verified: true } as never,
        overrideAccess: true,
      })
      ids[`customer${n}`] = c.id
    }
  }, 180_000)

  afterAll(async () => {
    await payload?.destroy?.()
  })

  // -------------------------------------------------------------------------
  describe('access control', () => {
    it('public registration cannot assign roles or a trade account', async () => {
      const created = await payload.create({
        collection: 'customers',
        data: { email: 'escalate@example.test', password: 'Sup3rSecretPass', name: 'Escalator', roles: ['trade-customer'], tradeAccount: 999 } as never,
        overrideAccess: false,
      })
      const fresh = await payload.findByID({ collection: 'customers', id: created.id, overrideAccess: true, depth: 0 })
      expect(fresh.roles).toEqual(['customer'])
      expect(fresh.tradeAccount ?? null).toBeNull()
    })

    it('a customer cannot change their own roles', async () => {
      await payload
        .update({ collection: 'customers', id: ids.customer1, data: { roles: ['trade-customer'] } as never, overrideAccess: false, user: asCustomer(ids.customer1) })
        .catch(() => undefined)
      const fresh = await payload.findByID({ collection: 'customers', id: ids.customer1, overrideAccess: true, depth: 0 })
      expect(fresh.roles).toEqual(['customer'])
    })

    it('a customer cannot read another customer', async () => {
      await expect(
        payload.findByID({ collection: 'customers', id: ids.customer2, overrideAccess: false, user: asCustomer(ids.customer1) }),
      ).rejects.toThrow()
    })

    it('a staff id never grants access to the customer with the same id', async () => {
      const result = await payload
        .find({ collection: 'customers', overrideAccess: false, user: asUser(ids.customer1, ['contractor']) })
        .then((r) => r.docs)
        .catch(() => [])
      expect(result).toHaveLength(0)
    })

    it('the public cannot create orders directly', async () => {
      await expect(
        payload.create({ collection: 'orders', data: { totalMinor: 1, subtotalMinor: 1, paymentMethod: 'cod', contact: { name: 'x', email: 'x@x.lk', phone: '+94771234567' } } as never, overrideAccess: false }),
      ).rejects.toThrow()
    })

    it('stock cannot be edited through the products API', async () => {
      await payload.update({ collection: 'products', id: ids.tracked, data: { stockQuantity: 9999 } as never, overrideAccess: false, user: asUser(9999, ['inventory-manager']) }).catch(() => undefined)
      const stock = await inventory.readStock({ payload } as PayloadRequest, { productId: ids.tracked })
      expect(stock?.stockQuantity).toBe(5)
    })

    it('private documents are hidden from content managers and the public', async () => {
      const pdf = Buffer.from(
        '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 10 10]>>endobj\nxref\n0 1\n0000000000 65535 f \ntrailer<</Size 4/Root 1 0 R>>\nstartxref\n0\n%%EOF\n',
      )
      const doc = await payload.create({
        collection: 'private-documents',
        data: { category: 'contractor-document', title: 'NIC copy' } as never,
        file: { data: pdf, mimetype: 'application/pdf', name: 'nic.pdf', size: pdf.length },
        overrideAccess: true,
      })
      await expect(payload.findByID({ collection: 'private-documents', id: doc.id, overrideAccess: false })).rejects.toThrow()
      await expect(payload.findByID({ collection: 'private-documents', id: doc.id, overrideAccess: false, user: asUser(9998, ['content-manager']) })).rejects.toThrow()
      const ok = await payload.findByID({ collection: 'private-documents', id: doc.id, overrideAccess: false, user: asUser(9997, ['project-manager']) })
      expect(ok.id).toBe(doc.id)
    })
  })

  // -------------------------------------------------------------------------
  describe('inventory', () => {
    it('never reserves more than is in stock under concurrency', async () => {
      const { createLocalReq, initTransaction, commitTransaction, killTransaction } = await import('payload')
      const attempts = await Promise.allSettled(
        Array.from({ length: 12 }, async () => {
          const req = await createLocalReq({}, payload)
          await initTransaction(req)
          try {
            await inventory.reserveLine(req, { productId: ids.tracked, quantity: 1 })
            await commitTransaction(req)
          } catch (e) {
            await killTransaction(req)
            throw e
          }
        }),
      )
      expect(attempts.filter((a) => a.status === 'fulfilled')).toHaveLength(5)
      const stock = await inventory.readStock({ payload } as PayloadRequest, { productId: ids.tracked })
      expect(stock).toEqual({ stockQuantity: 5, reservedQuantity: 5 })

      // Release so later tests start from a clean slate.
      for (let i = 0; i < 5; i++) await inventory.releaseLine({ payload } as PayloadRequest, { productId: ids.tracked, quantity: 1 })
    })
  })

  // -------------------------------------------------------------------------
  describe('checkout', () => {
    const contact = { name: 'Buyer One', email: 'buyer1@example.test', phone: '+94771234567' }
    const address = { fullName: 'Buyer One', phone: '+94771234567', line1: '12 Flower Road', city: 'Colombo 7', district: 'colombo' as const }

    it('refuses quotation-only products in the cart', async () => {
      await expect(commerce.addToCart(payload, { guestToken: 'guest-x' }, { productId: ids.quoteOnly, quantity: 1 })).rejects.toThrow(commerce.CartError)
    })

    it('prices server-side and reserves stock when an order is placed', async () => {
      const identity = { customerId: ids.customer1 }
      await commerce.addToCart(payload, identity, { productId: ids.tracked, quantity: 2 })
      await commerce.addToCart(payload, identity, { productId: ids.untracked, quantity: 3 })

      const order = await commerce.placeOrder(payload, identity, {
        contact,
        fulfilmentMethod: 'delivery',
        shippingAddress: address,
        billingSameAsShipping: true,
        paymentMethod: 'bank-transfer',
      })
      // 5 × Rs 2,500 + Rs 1,500 delivery
      expect(order.totalMinor).toBe(5 * 250_000 + 150_000)
      expect(order.reference).toMatch(/^ORD-\d{6}-[A-Z0-9]{6}$/)

      const stock = await inventory.readStock({ payload } as PayloadRequest, { productId: ids.tracked })
      expect(stock).toEqual({ stockQuantity: 5, reservedQuantity: 2 })
      const { docs: items } = await payload.find({ collection: 'order-items', where: { order: { equals: order.id } }, overrideAccess: true })
      expect(items).toHaveLength(2)
      expect(await commerce.cartCount(payload, identity)).toBe(0)
      ids.order1 = order.id
    })

    it('rolls back completely when stock runs out', async () => {
      const identity = { customerId: ids.customer2 }
      await commerce.addToCart(payload, identity, { productId: ids.tracked, quantity: 4 }) // only 3 available
      const before = (await payload.count({ collection: 'orders', overrideAccess: true })).totalDocs
      await expect(
        commerce.placeOrder(payload, identity, { contact: { ...contact, email: 'buyer2@example.test' }, fulfilmentMethod: 'pickup', billingSameAsShipping: true, paymentMethod: 'pay-at-pickup' }),
      ).rejects.toThrow(commerce.CheckoutError)
      expect((await payload.count({ collection: 'orders', overrideAccess: true })).totalDocs).toBe(before)
      const stock = await inventory.readStock({ payload } as PayloadRequest, { productId: ids.tracked })
      expect(stock?.reservedQuantity).toBe(2)
    })

    it('customers only see their own orders', async () => {
      const own = await payload.find({ collection: 'orders', overrideAccess: false, user: asCustomer(ids.customer1) })
      expect(own.docs.map((d) => d.id)).toEqual([ids.order1])
      const other = await payload.find({ collection: 'orders', overrideAccess: false, user: asCustomer(ids.customer2) })
      expect(other.docs).toHaveLength(0)
    })

    it('cancelling an order releases its reservation exactly once', async () => {
      await payload.update({ collection: 'orders', id: ids.order1, data: { status: 'cancelled' }, overrideAccess: true, context: { skipNotifications: true } })
      await payload.update({ collection: 'orders', id: ids.order1, data: { staffNotes: 'touch' }, overrideAccess: true, context: { skipNotifications: true } })
      const stock = await inventory.readStock({ payload } as PayloadRequest, { productId: ids.tracked })
      expect(stock).toEqual({ stockQuantity: 5, reservedQuantity: 0 })
    })
  })

  // -------------------------------------------------------------------------
  describe('PayHere notifications', () => {
    const md5 = (s: string) => createHash('md5').update(s).digest('hex').toUpperCase()

    async function notify(fields: Record<string, string>) {
      const { payhereNotify } = await import('@/endpoints/payhere')
      const body = new URLSearchParams(fields).toString()
      return payhereNotify({ payload, text: async () => body } as unknown as PayloadRequest)
    }

    function signed(reference: string, amount: string, status = '2', paymentId = '320025071278') {
      const sig = md5(`TEST-MERCHANT${reference}${amount}LKR${status}${md5('test-secret')}`)
      return { merchant_id: 'TEST-MERCHANT', order_id: reference, payment_id: paymentId, payhere_amount: amount, payhere_currency: 'LKR', status_code: status, md5sig: sig, method: 'VISA' }
    }

    let reference = ''
    let orderId = 0

    beforeAll(async () => {
      await payload.updateGlobal({ slug: 'payment-settings', data: { payhereEnabled: true } as never, overrideAccess: true })
      const identity = { guestToken: 'guest-payhere' }
      await commerce.addToCart(payload, identity, { productId: ids.untracked, quantity: 1 })
      const order = await commerce.placeOrder(payload, identity, {
        contact: { name: 'Guest', email: 'guest@example.test', phone: '+94771234567' },
        fulfilmentMethod: 'pickup',
        billingSameAsShipping: true,
        paymentMethod: 'payhere',
      })
      reference = order.reference
      orderId = order.id
    })

    it('rejects a forged signature', async () => {
      const res = await notify({ ...signed(reference, '2500.00'), md5sig: 'F'.repeat(32) })
      expect(res.status).toBe(401)
      const order = await payload.findByID({ collection: 'orders', id: orderId, overrideAccess: true })
      expect(order.paymentStatus).toBe('unpaid')
    })

    it('does not mark paid when the amount does not match', async () => {
      await notify(signed(reference, '1.00', '2', 'mismatch-1'))
      const order = await payload.findByID({ collection: 'orders', id: orderId, overrideAccess: true })
      expect(order.paymentStatus).not.toBe('paid')
    })

    it('marks paid once, even when the notification is replayed', async () => {
      const first = await notify(signed(reference, '2500.00'))
      const second = await notify(signed(reference, '2500.00'))
      expect(first.status).toBe(200)
      expect(second.status).toBe(200)
      const order = await payload.findByID({ collection: 'orders', id: orderId, overrideAccess: true })
      expect(order.paymentStatus).toBe('paid')
      const { totalDocs } = await payload.count({ collection: 'payments', where: { providerReference: { equals: '320025071278' } }, overrideAccess: true })
      expect(totalDocs).toBe(1)
    })
  })
})
