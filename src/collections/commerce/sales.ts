import type { CollectionConfig } from 'payload'

import { anyone, fieldRoles, INVENTORY, nobody, roles, SALES, staffOrOwner } from '@/access'
import { demoField, moneyField, systemField } from '@/fields'
import { auditFields } from '@/hooks/audit'
import {
  canTransition,
  FULFILMENT_STATUSES,
  ORDER_STATUSES,
  PAYMENT_METHODS,
  PAYMENT_STATUSES,
  type OrderStatus,
} from '@/lib/commerce/order-status'
import { districtOptions } from '@/lib/localisation/sri-lanka'
import { PRICING_UNITS, SALE_UNITS } from '@/lib/pricing/units'
import { generateReference } from '@/lib/utils/reference'
import { addressFields } from '../shared/address'
import { onOrderStatusChange } from './order-hooks'

const SALES_AND_STOCK = [...SALES, ...INVENTORY]

export const PricingTiers: CollectionConfig = {
  slug: 'pricing-tiers',
  admin: { group: 'Sales and orders', useAsTitle: 'name' },
  access: { read: roles(...SALES_AND_STOCK), create: roles(...SALES), update: roles(...SALES), delete: roles(...SALES) },
  hooks: { afterChange: [auditFields('pricing-tiers', ['defaultDiscountBps', 'categoryDiscounts'])] },
  fields: [
    { name: 'name', type: 'text', required: true, unique: true },
    { name: 'description', type: 'textarea' },
    {
      name: 'defaultDiscountBps',
      type: 'number',
      min: 0,
      max: 5000,
      defaultValue: 0,
      label: 'Default discount (basis points)',
      admin: { description: '100 = 1 %. Applied to retail prices unless a product has an explicit trade price.' },
      validate: (v: number | null | undefined) => (v == null || Number.isInteger(v) ? true : 'Whole basis points only'),
    },
    {
      name: 'categoryDiscounts',
      type: 'array',
      fields: [
        { name: 'category', type: 'relationship', relationTo: 'categories', required: true },
        { name: 'discountBps', type: 'number', min: 0, max: 5000, required: true },
      ],
    },
  ],
}

export const Discounts: CollectionConfig = {
  slug: 'discounts',
  admin: { group: 'Sales and orders', useAsTitle: 'code', defaultColumns: ['code', 'type', 'active', 'usageCount', 'endsAt'] },
  access: { read: roles(...SALES), create: roles(...SALES), update: roles(...SALES), delete: roles(...SALES) },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data?.code) data.code = String(data.code).trim().toUpperCase()
        return data
      },
    ],
    afterChange: [auditFields('discounts', ['active', 'percentageBps', 'amountMinor'])],
  },
  fields: [
    { name: 'code', type: 'text', required: true, unique: true, index: true },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'percentage',
      options: [
        { label: 'Percentage', value: 'percentage' },
        { label: 'Fixed amount', value: 'fixed' },
      ],
    },
    { name: 'percentageBps', type: 'number', min: 1, max: 10000, admin: { condition: (_, s) => s?.type === 'percentage', description: '1000 = 10 %' } },
    moneyField('amountMinor', { label: 'Amount', admin: { condition: (_, s) => s?.type === 'fixed' } }),
    moneyField('minimumSubtotalMinor', { label: 'Minimum subtotal' }),
    moneyField('maximumDiscountMinor', { label: 'Maximum discount' }),
    { name: 'appliesToCategories', type: 'relationship', relationTo: 'categories', hasMany: true },
    { name: 'tradeOnly', type: 'checkbox', defaultValue: false },
    { name: 'active', type: 'checkbox', defaultValue: true, index: true },
    { name: 'startsAt', type: 'date' },
    { name: 'endsAt', type: 'date' },
    { name: 'usageLimit', type: 'number', min: 1 },
    systemField({ name: 'usageCount', type: 'number', defaultValue: 0 }),
  ],
}

export const DeliveryZones: CollectionConfig = {
  slug: 'delivery-zones',
  admin: { group: 'Sales and orders', useAsTitle: 'name', defaultColumns: ['name', 'feeMinor', 'codAvailable', 'active'] },
  access: { read: anyone, create: roles(...SALES), update: roles(...SALES), delete: roles(...SALES) },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'districts', type: 'select', hasMany: true, required: true, options: districtOptions },
    moneyField('feeMinor', { label: 'Delivery fee', required: true }),
    moneyField('freeAboveMinor', { label: 'Free delivery above (subtotal)' }),
    { name: 'estimatedDays', type: 'text', admin: { description: 'e.g. "2–4 working days"' } },
    { name: 'codAvailable', type: 'checkbox', defaultValue: false, label: 'Cash on delivery available' },
    moneyField('codMaxOrderMinor', { label: 'COD maximum order total', admin: { condition: (_, s) => Boolean(s?.codAvailable) } }),
    { name: 'active', type: 'checkbox', defaultValue: true },
    demoField,
  ],
}

export const Carts: CollectionConfig = {
  slug: 'carts',
  admin: { group: 'Sales and orders', defaultColumns: ['id', 'customer', 'updatedAt'] },
  // Carts are only manipulated through server actions; staff can inspect them.
  access: { read: roles(...SALES), create: nobody, update: nobody, delete: roles(...SALES) },
  fields: [
    { name: 'customer', type: 'relationship', relationTo: 'customers', unique: true, index: true },
    { name: 'guestTokenHash', type: 'text', unique: true, index: true, admin: { readOnly: true } },
    {
      name: 'items',
      type: 'array',
      maxRows: 100,
      fields: [
        { name: 'product', type: 'relationship', relationTo: 'products', required: true },
        { name: 'variant', type: 'relationship', relationTo: 'product-variants' },
        { name: 'quantity', type: 'number', required: true, min: 1, max: 100000 },
      ],
    },
    { name: 'discountCode', type: 'text' },
    { name: 'lastActiveAt', type: 'date', index: true },
  ],
}

export const Orders: CollectionConfig = {
  slug: 'orders',
  admin: {
    group: 'Sales and orders',
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'contact.name', 'status', 'paymentStatus', 'totalMinor', 'createdAt'],
    listSearchableFields: ['reference', 'contact.email', 'contact.phone'],
  },
  access: {
    read: staffOrOwner('customer', ...SALES_AND_STOCK, 'project-manager'),
    create: nobody, // created only by the checkout service inside a DB transaction
    update: roles(...SALES),
    delete: roles('super-admin'),
  },
  hooks: {
    beforeChange: [
      ({ data, originalDoc, operation, req }) => {
        if (operation === 'create' && !data.reference) data.reference = generateReference('ORD')
        if (operation === 'update' && originalDoc && data.status && data.status !== originalDoc.status) {
          const from = originalDoc.status as OrderStatus
          const to = data.status as OrderStatus
          if (!canTransition(from, to)) throw new Error(`Order status cannot change from "${from}" to "${to}".`)
          data.statusHistory = [
            ...(originalDoc.statusHistory ?? []),
            { status: to, at: new Date().toISOString(), by: req.user ? (req.user as { email?: string }).email : 'system' },
          ]
        }
        return data
      },
    ],
    afterChange: [onOrderStatusChange, auditFields('orders', ['status', 'paymentStatus', 'fulfilmentStatus', 'totalMinor'])],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Summary',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'status', type: 'select', required: true, defaultValue: 'pending-payment', options: [...ORDER_STATUSES], index: true },
                { name: 'paymentStatus', type: 'select', required: true, defaultValue: 'unpaid', options: [...PAYMENT_STATUSES], index: true },
                { name: 'fulfilmentStatus', type: 'select', required: true, defaultValue: 'unfulfilled', options: [...FULFILMENT_STATUSES], index: true },
              ],
            },
            {
              name: 'items',
              type: 'join',
              collection: 'order-items',
              on: 'order',
              admin: { defaultColumns: ['title', 'sku', 'quantity', 'unitPriceMinor', 'lineTotalMinor'] },
            },
            {
              type: 'row',
              fields: [
                systemField(moneyField('subtotalMinor', { label: 'Subtotal', required: true })),
                systemField(moneyField('discountMinor', { label: 'Discount', defaultValue: 0 })),
                systemField(moneyField('deliveryMinor', { label: 'Delivery', defaultValue: 0 })),
                systemField(moneyField('taxMinor', { label: 'Tax', defaultValue: 0 })),
                systemField(moneyField('totalMinor', { label: 'Total', required: true, index: true })),
              ],
            },
            systemField({ name: 'discountCode', type: 'text' }),
            systemField({ name: 'currency', type: 'text', defaultValue: 'LKR' }),
            { name: 'trackingInfo', type: 'text', admin: { description: 'Courier and tracking number, shown to the customer.' } },
            { name: 'customerNotes', type: 'textarea', admin: { readOnly: true } },
            { name: 'staffNotes', type: 'textarea', access: { read: fieldRoles(...SALES_AND_STOCK) } },
          ],
        },
        {
          label: 'Customer & delivery',
          fields: [
            systemField({ name: 'customer', type: 'relationship', relationTo: 'customers', index: true }),
            systemField({ name: 'isTrade', type: 'checkbox', defaultValue: false }),
            {
              name: 'contact',
              type: 'group',
              fields: [
                { name: 'name', type: 'text', required: true },
                { name: 'email', type: 'email', required: true, index: true },
                { name: 'phone', type: 'text', required: true },
                { name: 'companyName', type: 'text' },
              ],
            },
            systemField({
              name: 'fulfilmentMethod',
              type: 'select',
              required: true,
              defaultValue: 'delivery',
              options: [
                { label: 'Delivery', value: 'delivery' },
                { label: 'Store pickup', value: 'pickup' },
              ],
            }),
            systemField({ name: 'deliveryZone', type: 'relationship', relationTo: 'delivery-zones' }),
            { name: 'shippingAddress', type: 'group', fields: addressFields.map((f) => ({ ...f, required: false }) as typeof f) },
            { name: 'billingAddress', type: 'group', fields: addressFields.map((f) => ({ ...f, required: false }) as typeof f) },
          ],
        },
        {
          label: 'Payment',
          fields: [
            systemField({ name: 'paymentMethod', type: 'select', required: true, options: [...PAYMENT_METHODS], index: true }),
            { name: 'payments', type: 'join', collection: 'payments', on: 'order' },
            systemField({ name: 'paidAt', type: 'date' }),
          ],
        },
        {
          label: 'History',
          fields: [
            systemField({
              name: 'statusHistory',
              type: 'array',
              fields: [
                { name: 'status', type: 'text' },
                { name: 'at', type: 'date' },
                { name: 'by', type: 'text' },
              ],
            }),
            systemField({ name: 'stockCommittedAt', type: 'date' }),
            systemField({ name: 'stockReleasedAt', type: 'date' }),
          ],
        },
      ],
    },
    systemField({ name: 'reference', type: 'text', unique: true, index: true, admin: { position: 'sidebar' } }),
    demoField,
  ],
}

export const OrderItems: CollectionConfig = {
  slug: 'order-items',
  admin: { group: 'Sales and orders', useAsTitle: 'title', defaultColumns: ['title', 'order', 'quantity', 'lineTotalMinor'] },
  access: {
    read: staffOrOwner('customer', ...SALES_AND_STOCK, 'project-manager'),
    create: nobody,
    update: nobody, // immutable price snapshots
    delete: nobody,
  },
  fields: [
    { name: 'order', type: 'relationship', relationTo: 'orders', required: true, index: true },
    { name: 'customer', type: 'relationship', relationTo: 'customers', index: true },
    { name: 'product', type: 'relationship', relationTo: 'products', index: true },
    { name: 'variant', type: 'relationship', relationTo: 'product-variants' },
    { name: 'title', type: 'text', required: true },
    { name: 'variantTitle', type: 'text' },
    { name: 'sku', type: 'text', required: true, index: true },
    { name: 'pricingUnit', type: 'select', options: PRICING_UNITS.map(({ label, value }) => ({ label, value })) },
    { name: 'saleUnit', type: 'select', options: [...SALE_UNITS] },
    { name: 'quantity', type: 'number', required: true, min: 1 },
    moneyField('listUnitPriceMinor', { label: 'List unit price', required: true }),
    moneyField('unitPriceMinor', { label: 'Unit price charged', required: true }),
    moneyField('discountMinor', { label: 'Discount allocated', defaultValue: 0 }),
    moneyField('lineTotalMinor', { label: 'Line total', required: true }),
  ],
}

export const Payments: CollectionConfig = {
  slug: 'payments',
  admin: { group: 'Sales and orders', useAsTitle: 'providerReference', defaultColumns: ['order', 'provider', 'status', 'amountMinor', 'createdAt'] },
  access: { read: roles(...SALES), create: roles(...SALES), update: roles(...SALES), delete: nobody },
  indexes: [{ fields: ['provider', 'providerReference'], unique: true }],
  hooks: { afterChange: [auditFields('payments', ['status', 'amountMinor'])] },
  fields: [
    { name: 'order', type: 'relationship', relationTo: 'orders', required: true, index: true },
    { name: 'provider', type: 'select', required: true, options: [...PAYMENT_METHODS] },
    {
      name: 'providerReference',
      type: 'text',
      required: true,
      admin: { description: 'Gateway payment ID, bank transfer reference or receipt number.' },
    },
    moneyField('amountMinor', { label: 'Amount', required: true }),
    { name: 'currency', type: 'text', defaultValue: 'LKR', required: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      index: true,
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Succeeded', value: 'succeeded' },
        { label: 'Failed', value: 'failed' },
        { label: 'Cancelled', value: 'cancelled' },
        { label: 'Refunded', value: 'refunded' },
        { label: 'Charged back', value: 'chargedback' },
      ],
    },
    { name: 'method', type: 'text', admin: { description: 'Card brand / wallet reported by the gateway.' } },
    systemField({ name: 'verifiedAt', type: 'date' }),
    systemField({
      name: 'gatewayPayload',
      type: 'json',
      admin: { description: 'Verified notification fields (masked card data only, never full card numbers).' },
    }),
    { name: 'notes', type: 'textarea' },
  ],
}

export const InventoryMovements: CollectionConfig = {
  slug: 'inventory-movements',
  admin: { group: 'Products and inventory', defaultColumns: ['product', 'variant', 'quantityChange', 'reason', 'createdAt'] },
  access: { read: roles(...SALES_AND_STOCK), create: roles(...INVENTORY), update: nobody, delete: nobody },
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        // Manual adjustments entered by staff are applied to stock here.
        if (operation !== 'create' || req.context?.systemMovement) return doc
        const { applyManualAdjustment } = await import('@/lib/inventory/server')
        await applyManualAdjustment(req, doc)
        return doc
      },
    ],
  },
  fields: [
    { name: 'product', type: 'relationship', relationTo: 'products', required: true, index: true },
    { name: 'variant', type: 'relationship', relationTo: 'product-variants' },
    {
      name: 'quantityChange',
      type: 'number',
      required: true,
      admin: { description: 'Positive to add stock, negative to remove.' },
      validate: (v: number | null | undefined) => (v && Number.isInteger(v) ? true : 'Non-zero whole number required'),
    },
    {
      name: 'reason',
      type: 'select',
      required: true,
      index: true,
      options: [
        { label: 'Stock received', value: 'received' },
        { label: 'Manual adjustment', value: 'adjustment' },
        { label: 'Damaged / written off', value: 'damage' },
        { label: 'Customer return', value: 'return' },
        { label: 'Sale (fulfilled order)', value: 'sale' },
        { label: 'Reservation', value: 'reservation' },
        { label: 'Reservation released', value: 'release' },
      ],
    },
    { name: 'order', type: 'relationship', relationTo: 'orders', index: true },
    { name: 'note', type: 'text' },
    systemField({ name: 'stockAfter', type: 'number' }),
    systemField({ name: 'actorEmail', type: 'text' }),
  ],
}

export const InventoryReservations: CollectionConfig = {
  slug: 'inventory-reservations',
  admin: { group: 'Products and inventory', defaultColumns: ['order', 'product', 'quantity', 'status', 'expiresAt'] },
  access: { read: roles(...SALES_AND_STOCK), create: nobody, update: nobody, delete: nobody },
  fields: [
    { name: 'order', type: 'relationship', relationTo: 'orders', required: true, index: true },
    { name: 'product', type: 'relationship', relationTo: 'products', required: true, index: true },
    { name: 'variant', type: 'relationship', relationTo: 'product-variants' },
    { name: 'quantity', type: 'number', required: true, min: 1 },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'active',
      index: true,
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Committed (stock deducted)', value: 'committed' },
        { label: 'Released', value: 'released' },
      ],
    },
    { name: 'expiresAt', type: 'date', index: true },
  ],
}

export const TradeAccounts: CollectionConfig = {
  slug: 'trade-accounts',
  admin: {
    group: 'Contractors and trade',
    useAsTitle: 'companyName',
    defaultColumns: ['reference', 'companyName', 'businessType', 'status', 'pricingTier', 'createdAt'],
  },
  access: {
    read: staffOrOwner('customer', ...SALES),
    create: nobody, // via the /trade/apply server action
    update: roles(...SALES),
    delete: roles('super-admin'),
  },
  hooks: {
    afterChange: [
      async ({ doc, previousDoc, req, operation }) => {
        if (operation === 'update' && doc.status !== previousDoc?.status) {
          const { syncTradeRole } = await import('@/lib/trade/server')
          await syncTradeRole(req, doc)
        }
        return doc
      },
      auditFields('trade-accounts', ['status', 'pricingTier']),
    ],
  },
  fields: [
    systemField({ name: 'reference', type: 'text', unique: true, index: true, admin: { position: 'sidebar' } }),
    { name: 'customer', type: 'relationship', relationTo: 'customers', required: true, index: true, unique: true },
    { name: 'companyName', type: 'text', required: true },
    { name: 'registrationNumber', type: 'text', label: 'Business registration number' },
    {
      name: 'businessType',
      type: 'select',
      required: true,
      options: [
        { label: 'Building contractor', value: 'contractor' },
        { label: 'Architect / designer', value: 'architect' },
        { label: 'Interior designer', value: 'interior-designer' },
        { label: 'Property developer', value: 'developer' },
        { label: 'Retailer / hardware store', value: 'retailer' },
        { label: 'Installer', value: 'installer' },
        { label: 'Other', value: 'other' },
      ],
    },
    { name: 'website', type: 'text' },
    { name: 'address', type: 'textarea' },
    { name: 'district', type: 'select', options: districtOptions },
    {
      name: 'contactPerson',
      type: 'group',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'position', type: 'text' },
        { name: 'phone', type: 'text', required: true },
        { name: 'email', type: 'email', required: true },
      ],
    },
    {
      name: 'expectedMonthlyVolume',
      type: 'select',
      options: [
        { label: 'Under Rs. 250,000', value: 'lt-250k' },
        { label: 'Rs. 250,000 – 1,000,000', value: '250k-1m' },
        { label: 'Rs. 1,000,000 – 5,000,000', value: '1m-5m' },
        { label: 'Over Rs. 5,000,000', value: 'gt-5m' },
      ],
    },
    { name: 'preferredCategories', type: 'relationship', relationTo: 'categories', hasMany: true },
    { name: 'documents', type: 'relationship', relationTo: 'private-documents', hasMany: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      index: true,
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Under review', value: 'under-review' },
        { label: 'Approved', value: 'approved' },
        { label: 'Rejected', value: 'rejected' },
        { label: 'Suspended', value: 'suspended' },
      ],
      access: { update: fieldRoles(...SALES) },
      admin: { position: 'sidebar' },
    },
    { name: 'pricingTier', type: 'relationship', relationTo: 'pricing-tiers', access: { read: fieldRoles(...SALES) }, admin: { position: 'sidebar' } },
    { name: 'staffNotes', type: 'textarea', access: { read: fieldRoles(...SALES) } },
    systemField({ name: 'reviewedAt', type: 'date' }),
  ],
}
