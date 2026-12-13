import { slugField, type CollectionBeforeChangeHook, type CollectionBeforeReadHook, type CollectionConfig, type Field } from 'payload'

import { CATALOGUE, fieldRoles, INVENTORY, publishedOr, roles, SALES, whereOr } from '@/access'
import { demoField, featuredField, milliField, moneyField, systemField } from '@/fields'
import { auditFields } from '@/hooks/audit'
import { revalidateCollection } from '@/hooks/revalidate'
import { PRICING_UNITS, SALE_UNITS, SELLING_MODES } from '@/lib/pricing/units'

export const MATERIAL_OPTIONS = [
  { label: 'UPVC', value: 'upvc' },
  { label: 'PVC', value: 'pvc' },
  { label: 'WPC', value: 'wpc' },
  { label: 'Gypsum', value: 'gypsum' },
  { label: 'Mineral fibre', value: 'mineral-fibre' },
  { label: 'Calcium silicate', value: 'calcium-silicate' },
  { label: 'Glass', value: 'glass' },
  { label: 'Aluminium', value: 'aluminium' },
  { label: 'Steel', value: 'steel' },
  { label: 'Stainless steel', value: 'stainless-steel' },
  { label: 'Brass', value: 'brass' },
  { label: 'Wood / MDF', value: 'wood' },
  { label: 'Acoustic felt / PET', value: 'acoustic' },
  { label: 'Rubber / EPDM', value: 'rubber' },
  { label: 'Other', value: 'other' },
]

export const FINISH_OPTIONS = [
  { label: 'Matte', value: 'matte' },
  { label: 'Gloss', value: 'gloss' },
  { label: 'Satin', value: 'satin' },
  { label: 'Textured', value: 'textured' },
  { label: 'Wood grain', value: 'wood-grain' },
  { label: 'Marble effect', value: 'marble' },
  { label: 'Metallic', value: 'metallic' },
  { label: 'Brushed', value: 'brushed' },
  { label: 'Polished', value: 'polished' },
  { label: 'Clear', value: 'clear' },
  { label: 'Frosted', value: 'frosted' },
  { label: 'Tinted', value: 'tinted' },
]

export const COLOUR_FAMILY_OPTIONS = [
  { label: 'White', value: 'white' },
  { label: 'Off-white / cream', value: 'cream' },
  { label: 'Grey', value: 'grey' },
  { label: 'Black', value: 'black' },
  { label: 'Beige / sand', value: 'beige' },
  { label: 'Brown', value: 'brown' },
  { label: 'Wood tones', value: 'wood' },
  { label: 'Marble', value: 'marble' },
  { label: 'Gold / bronze', value: 'gold' },
  { label: 'Silver / chrome', value: 'silver' },
  { label: 'Clear / transparent', value: 'clear' },
  { label: 'Colour', value: 'colour' },
]

export const APPLICATION_OPTIONS = [
  { label: 'Ceilings', value: 'ceiling' },
  { label: 'Walls', value: 'wall' },
  { label: 'Bathrooms / wet areas', value: 'wet-area' },
  { label: 'Kitchens', value: 'kitchen' },
  { label: 'Bedrooms & living', value: 'living' },
  { label: 'Offices', value: 'office' },
  { label: 'Retail & hospitality', value: 'commercial' },
  { label: 'Partitions', value: 'partition' },
  { label: 'Doors & shopfronts', value: 'doors' },
  { label: 'Semi-outdoor', value: 'semi-outdoor' },
]

export type Availability = 'in-stock' | 'low-stock' | 'out-of-stock' | 'made-to-order' | 'on-request'

export function computeAvailability(doc: Record<string, any>, parent?: Record<string, any>): Availability {
  const mode = parent?.sellingMode ?? doc.sellingMode
  if (mode && mode !== 'retail') return 'on-request'
  if (!doc.trackInventory) return 'in-stock'
  const available = (doc.stockQuantity ?? 0) - (doc.reservedQuantity ?? 0)
  if (available <= 0) return doc.leadTime || parent?.leadTime ? 'made-to-order' : 'out-of-stock'
  if (available <= (doc.lowStockThreshold ?? 0)) return 'low-stock'
  return 'in-stock'
}

/**
 * Exact stock figures are staff-only (field access strips them), so the public
 * availability label is computed in `beforeRead`, which sees the raw row.
 */
const availabilityBeforeRead: CollectionBeforeReadHook = ({ doc }) => {
  doc.availability = computeAvailability(doc)
  return doc
}

/**
 * Stock is changed only by inventory movements and orders (atomic SQL). When an
 * editor saves a product/draft, re-read live stock so a stale form value can
 * never overwrite it.
 */
const preserveLiveStock = (isVariant: boolean): CollectionBeforeChangeHook =>
  async ({ data, operation, originalDoc, req }) => {
    if (operation !== 'update' || !originalDoc?.id) {
      if (operation === 'create') {
        data.stockQuantity = 0
        data.reservedQuantity = 0
      }
      return data
    }
    const { readStock } = await import('@/lib/inventory/server')
    const live = await readStock(req, isVariant ? { productId: 0, variantId: originalDoc.id } : { productId: originalDoc.id })
    if (live) {
      data.stockQuantity = live.stockQuantity
      data.reservedQuantity = live.reservedQuantity
    }
    return data
  }

const staffRead = fieldRoles(...CATALOGUE)

export const inventoryFields: Field[] = [
  { name: 'trackInventory', type: 'checkbox', defaultValue: true },
  systemField({
    name: 'stockQuantity',
    type: 'number',
    defaultValue: 0,
    access: { read: staffRead },
    admin: { description: 'On-hand quantity in sale units. Change it by adding an Inventory movement (received / adjustment).' },
  }),
  systemField({
    name: 'reservedQuantity',
    type: 'number',
    defaultValue: 0,
    min: 0,
    access: { read: staffRead },
    admin: { description: 'Reserved by unfulfilled orders. Managed automatically.' },
  }),
  { name: 'lowStockThreshold', type: 'number', defaultValue: 5, min: 0, access: { read: staffRead } },
  {
    name: 'availability',
    type: 'select',
    virtual: true,
    options: ['in-stock', 'low-stock', 'out-of-stock', 'made-to-order', 'on-request'],
    admin: { hidden: true },
  },
]

const productRevalidation = revalidateCollection('products', (doc) => `/products/${doc.slug}`)

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    group: 'Products and inventory',
    useAsTitle: 'title',
    defaultColumns: ['title', 'sku', 'sellingMode', 'priceMinor', 'stockQuantity', '_status'],
    listSearchableFields: ['title', 'sku'],
    preview: (doc) => `${process.env.NEXT_PUBLIC_SERVER_URL}/api/preview?collection=products&slug=${doc?.slug ?? ''}`,
  },
  access: {
    read: publishedOr(...CATALOGUE),
    create: roles(...INVENTORY, 'content-manager'),
    update: roles(...CATALOGUE),
    delete: roles(...INVENTORY),
  },
  versions: { drafts: { schedulePublish: true }, maxPerDoc: 30 },
  hooks: {
    beforeRead: [availabilityBeforeRead],
    beforeChange: [preserveLiveStock(false)],
    afterDelete: productRevalidation.afterDelete,
    afterChange: [
      ...productRevalidation.afterChange,
      auditFields('products', ['priceMinor', 'salePriceMinor', 'tradePrices', 'stockQuantity', 'sellingMode']),
    ],
    beforeValidate: [
      ({ data }) => {
        if (data?.sku) data.sku = String(data.sku).trim().toUpperCase()
        return data
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            { name: 'title', type: 'text', required: true, localized: true },
            { name: 'shortDescription', type: 'textarea', localized: true, maxLength: 320 },
            { name: 'description', type: 'richText', localized: true },
            { name: 'images', type: 'upload', relationTo: 'media', hasMany: true, minRows: 1, required: true },
            { name: 'videos', type: 'upload', relationTo: 'media', hasMany: true, label: 'Demonstration videos' },
            { name: 'documents', type: 'upload', relationTo: 'media', hasMany: true, label: 'Technical documents (PDF)' },
          ],
        },
        {
          label: 'Specifications',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'material', type: 'select', options: MATERIAL_OPTIONS, index: true },
                { name: 'finish', type: 'select', options: FINISH_OPTIONS, index: true },
                { name: 'colourFamily', type: 'select', options: COLOUR_FAMILY_OPTIONS, index: true },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'colour', type: 'text', localized: true, admin: { description: 'e.g. Teak walnut' } },
                { name: 'texture', type: 'text', localized: true },
              ],
            },
            {
              name: 'dimensions',
              type: 'group',
              admin: { description: 'Actual manufactured dimensions in millimetres.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'lengthMm', type: 'number', min: 0 },
                    { name: 'widthMm', type: 'number', min: 0 },
                    { name: 'thicknessMm', type: 'number', min: 0, index: true },
                  ],
                },
                { name: 'effectiveWidthMm', type: 'number', min: 0, admin: { description: 'Installed coverage width (panels with tongue-and-groove).' } },
                { name: 'nominalSize', type: 'text', admin: { description: 'Trade name, e.g. "2 × 2 ft" or "10 ft × 8 in"' } },
              ],
            },
            { name: 'applicationAreas', type: 'select', hasMany: true, options: APPLICATION_OPTIONS, index: true },
            { name: 'coverage', type: 'text', localized: true, admin: { description: 'e.g. "6.67 ft² per panel; 10 panels per box"' } },
            { name: 'installationMethod', type: 'textarea', localized: true },
            {
              name: 'specifications',
              type: 'array',
              label: 'Technical specifications',
              fields: [
                { name: 'label', type: 'text', required: true, localized: true },
                { name: 'value', type: 'text', required: true, localized: true },
              ],
            },
            {
              name: 'warranty',
              type: 'group',
              fields: [
                { name: 'verified', type: 'checkbox', defaultValue: false, label: 'Warranty terms verified by the business owner' },
                { name: 'details', type: 'textarea', localized: true, admin: { condition: (_, s) => Boolean(s?.verified) } },
              ],
            },
          ],
        },
        {
          label: 'Pricing',
          fields: [
            {
              name: 'sellingMode',
              type: 'select',
              required: true,
              defaultValue: 'retail',
              options: [...SELLING_MODES],
              index: true,
            },
            {
              type: 'row',
              fields: [
                { name: 'pricingUnit', type: 'select', required: true, defaultValue: 'piece', options: PRICING_UNITS.map(({ label, value }) => ({ label, value })) },
                { name: 'saleUnit', type: 'select', required: true, defaultValue: 'piece', options: [...SALE_UNITS] },
              ],
            },
            milliField('measurePerSaleUnitMilli', {
              label: 'Measure per sale unit',
              admin: {
                description: 'For area/length pricing: how many ft²/m²/ft/m one sale unit contains (e.g. 6.667 ft² per panel).',
                condition: (_, s) => ['sqft', 'sqm', 'running-ft', 'metre'].includes(s?.pricingUnit),
              },
            }),
            { name: 'piecesPerPack', type: 'number', min: 1, admin: { description: 'Pieces in one box/pack/bundle (calculators use this).' } },
            moneyField('priceMinor', {
              label: 'Price',
              index: true,
              admin: { description: 'Leave empty for request-price products.', condition: (_, s) => s?.sellingMode !== 'request-price' },
            }),
            moneyField('salePriceMinor', { label: 'Promotional price' }),
            { name: 'saleEndsAt', type: 'date', admin: { condition: (_, s) => Boolean(s?.salePriceMinor) } },
            {
              name: 'tradePrices',
              type: 'array',
              label: 'Trade prices',
              access: { read: fieldRoles(...SALES, ...INVENTORY), update: fieldRoles(...SALES), create: fieldRoles(...SALES) },
              admin: { description: 'Overrides the tier discount for this product. Never shown to the public.' },
              fields: [
                { name: 'tier', type: 'relationship', relationTo: 'pricing-tiers', required: true },
                moneyField('priceMinor', { label: 'Trade price', required: true }),
              ],
            },
          ],
        },
        {
          label: 'Inventory & delivery',
          fields: [
            ...inventoryFields,
            { name: 'minOrderQuantity', type: 'number', defaultValue: 1, min: 1 },
            { name: 'leadTime', type: 'text', localized: true, admin: { description: 'e.g. "3–5 working days" when made to order.' } },
            {
              name: 'deliveryRestriction',
              type: 'select',
              defaultValue: 'none',
              options: [
                { label: 'No restriction', value: 'none' },
                { label: 'Store pickup only', value: 'pickup-only' },
                { label: 'Delivery by arrangement (quoted)', value: 'arranged' },
              ],
            },
            { name: 'shippingNotes', type: 'textarea', localized: true },
          ],
        },
        {
          label: 'Calculator',
          description: 'Enables the material calculator on the product page.',
          fields: [
            {
              name: 'calculator',
              type: 'select',
              defaultValue: 'none',
              options: [
                { label: 'None', value: 'none' },
                { label: 'Ceiling panels', value: 'ceiling' },
                { label: 'Ceiling tiles (grid)', value: 'ceiling-tiles' },
                { label: 'Wall panels', value: 'wall-panels' },
              ],
            },
            {
              name: 'availableLengthsMm',
              type: 'number',
              hasMany: true,
              admin: { description: 'Panel lengths sold, in mm (10 ft = 3048).', condition: (_, s) => s?.calculator === 'ceiling' },
            },
            { name: 'suggestedAccessories', type: 'relationship', relationTo: 'products', hasMany: true },
          ],
        },
        {
          label: 'Relationships',
          fields: [
            { name: 'relatedProducts', type: 'relationship', relationTo: 'products', hasMany: true },
            { name: 'compatibleAccessories', type: 'relationship', relationTo: 'products', hasMany: true },
            { name: 'relatedServices', type: 'relationship', relationTo: 'services', hasMany: true },
            { name: 'relatedProjects', type: 'relationship', relationTo: 'projects', hasMany: true },
            {
              name: 'variants',
              type: 'join',
              collection: 'product-variants',
              on: 'product',
              admin: { defaultColumns: ['title', 'sku', 'priceMinor', 'stockQuantity'] },
            },
          ],
        },
      ],
    },
    slugField({ useAsSlug: 'title' }),
    { name: 'sku', type: 'text', required: true, unique: true, index: true, admin: { position: 'sidebar' } },
    { name: 'brand', type: 'relationship', relationTo: 'brands', index: true, admin: { position: 'sidebar' } },
    { name: 'categories', type: 'relationship', relationTo: 'categories', hasMany: true, required: true, index: true, admin: { position: 'sidebar' } },
    { name: 'hasVariants', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    featuredField,
    demoField,
  ],
}

export const ProductVariants: CollectionConfig = {
  slug: 'product-variants',
  admin: {
    group: 'Products and inventory',
    useAsTitle: 'title',
    defaultColumns: ['title', 'product', 'sku', 'priceMinor', 'stockQuantity', 'active'],
  },
  access: {
    read: whereOr({ active: { equals: true } }, ...CATALOGUE),
    create: roles(...INVENTORY, 'content-manager'),
    update: roles(...CATALOGUE),
    delete: roles(...INVENTORY),
  },
  hooks: {
    beforeRead: [availabilityBeforeRead],
    beforeChange: [preserveLiveStock(true)],
    afterChange: [
      ...revalidateCollection('products').afterChange,
      auditFields('product-variants', ['priceMinor', 'salePriceMinor', 'stockQuantity']),
    ],
    beforeValidate: [
      ({ data }) => {
        if (data?.sku) data.sku = String(data.sku).trim().toUpperCase()
        return data
      },
    ],
  },
  fields: [
    { name: 'product', type: 'relationship', relationTo: 'products', required: true, index: true },
    { name: 'title', type: 'text', required: true, localized: true, admin: { description: 'e.g. "Walnut / 10 ft"' } },
    { name: 'sku', type: 'text', required: true, unique: true, index: true },
    {
      name: 'options',
      type: 'array',
      minRows: 1,
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'name',
              type: 'select',
              required: true,
              options: [
                { label: 'Colour', value: 'colour' },
                { label: 'Finish', value: 'finish' },
                { label: 'Length', value: 'length' },
                { label: 'Size', value: 'size' },
                { label: 'Thickness', value: 'thickness' },
                { label: 'Pack', value: 'pack' },
              ],
            },
            { name: 'value', type: 'text', required: true, localized: true },
          ],
        },
      ],
    },
    { name: 'swatchColour', type: 'text', admin: { description: 'Hex colour for the swatch, e.g. #6B4F3A' } },
    { name: 'swatchImage', type: 'upload', relationTo: 'media' },
    { name: 'images', type: 'upload', relationTo: 'media', hasMany: true },
    moneyField('priceMinor', { label: 'Price (leave empty to use product price)' }),
    moneyField('salePriceMinor', { label: 'Promotional price' }),
    milliField('measurePerSaleUnitMilli', { label: 'Measure per sale unit (override)' }),
    { name: 'lengthMm', type: 'number', min: 0, admin: { description: 'Used by calculators for length variants.' } },
    ...inventoryFields,
    { name: 'active', type: 'checkbox', defaultValue: true, index: true },
  ],
}
