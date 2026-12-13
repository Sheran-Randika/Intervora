import type { CollectionConfig, Where } from 'payload'

import { fieldRoles, hasRole, isCustomer, nobody, OPERATIONS, PROJECTS, roles, SALES, staffOrOwner } from '@/access'
import { demoField, districtField } from '@/fields'
import { auditFields } from '@/hooks/audit'
import { contactGroup } from '../shared/address'

export const QUOTE_REQUEST_STATUSES = [
  { label: 'New inquiry', value: 'new' },
  { label: 'Under review', value: 'under-review' },
  { label: 'Customer contacted', value: 'contacted' },
  { label: 'Site inspection required', value: 'inspection-required' },
  { label: 'Site inspection scheduled', value: 'inspection-scheduled' },
  { label: 'Estimate prepared', value: 'estimate-prepared' },
  { label: 'Quotation sent', value: 'quotation-sent' },
  { label: 'Revision requested', value: 'revision-requested' },
  { label: 'Accepted', value: 'accepted' },
  { label: 'Rejected', value: 'rejected' },
  { label: 'Converted to contract', value: 'converted' },
  { label: 'Closed', value: 'closed' },
]

export const CUSTOMER_TYPES = [
  { label: 'Homeowner', value: 'homeowner' },
  { label: 'Business owner', value: 'business' },
  { label: 'Architect / designer', value: 'architect' },
  { label: 'Contractor', value: 'contractor' },
  { label: 'Property developer', value: 'developer' },
  { label: 'Other', value: 'other' },
]

export const PROPERTY_TYPES = [
  { label: 'House', value: 'house' },
  { label: 'Apartment', value: 'apartment' },
  { label: 'Office', value: 'office' },
  { label: 'Retail shop', value: 'retail' },
  { label: 'Restaurant / café', value: 'restaurant' },
  { label: 'Hotel', value: 'hotel' },
  { label: 'Warehouse / industrial', value: 'industrial' },
  { label: 'Other', value: 'other' },
]

export const BUDGET_RANGES = [
  { label: 'Under Rs. 250,000', value: 'lt-250k' },
  { label: 'Rs. 250,000 – 500,000', value: '250k-500k' },
  { label: 'Rs. 500,000 – 1,000,000', value: '500k-1m' },
  { label: 'Rs. 1,000,000 – 5,000,000', value: '1m-5m' },
  { label: 'Over Rs. 5,000,000', value: 'gt-5m' },
  { label: 'Not sure yet', value: 'unknown' },
]

export const SCOPE_TYPES = [
  { label: 'Supply only', value: 'supply' },
  { label: 'Installation only', value: 'install' },
  { label: 'Supply and installation', value: 'supply-install' },
]

const SALES_OPS = [...SALES, ...PROJECTS]

export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  admin: {
    group: 'Quotations and contracts',
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'type', 'name', 'status', 'createdAt'],
    listSearchableFields: ['reference', 'email', 'name', 'phone'],
  },
  access: { read: roles(...SALES_OPS, 'content-manager'), create: nobody, update: roles(...SALES_OPS), delete: roles('super-admin') },
  fields: [
    { name: 'reference', type: 'text', unique: true, index: true, admin: { readOnly: true } },
    {
      name: 'type',
      type: 'select',
      required: true,
      index: true,
      options: [
        { label: 'General', value: 'general' },
        { label: 'Product', value: 'product' },
        { label: 'Service', value: 'service' },
        { label: 'Bulk pricing', value: 'bulk-pricing' },
        { label: 'Installation request', value: 'installation' },
        { label: 'Price request', value: 'price-request' },
      ],
    },
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'companyName', type: 'text' },
    { name: 'message', type: 'textarea', required: true },
    { name: 'product', type: 'relationship', relationTo: 'products' },
    { name: 'variant', type: 'relationship', relationTo: 'product-variants' },
    { name: 'quantity', type: 'text' },
    { name: 'service', type: 'relationship', relationTo: 'services' },
    districtField(),
    { name: 'customer', type: 'relationship', relationTo: 'customers' },
    { name: 'sourcePath', type: 'text', admin: { readOnly: true } },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      index: true,
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Converted to quote request', value: 'converted' },
        { label: 'Closed', value: 'closed' },
        { label: 'Spam', value: 'spam' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'assignedTo', type: 'relationship', relationTo: 'users', admin: { position: 'sidebar' } },
    { name: 'staffNotes', type: 'textarea' },
  ],
}

export const QuoteRequests: CollectionConfig = {
  slug: 'quote-requests',
  admin: {
    group: 'Quotations and contracts',
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'contact.name', 'customerType', 'status', 'district', 'createdAt'],
    listSearchableFields: ['reference', 'contact.email', 'contact.phone', 'contact.name'],
  },
  access: {
    read: staffOrOwner('customer', ...SALES_OPS),
    create: nobody, // via the quote wizard server action
    update: roles(...SALES_OPS),
    delete: roles('super-admin'),
  },
  hooks: { afterChange: [auditFields('quote-requests', ['status', 'assignedTo'])] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Request',
          fields: [
            { name: 'customerType', type: 'select', required: true, options: CUSTOMER_TYPES },
            { name: 'services', type: 'relationship', relationTo: 'services', hasMany: true },
            { name: 'otherServices', type: 'text' },
            {
              name: 'items',
              type: 'array',
              label: 'Products added to quotation',
              fields: [
                { name: 'product', type: 'relationship', relationTo: 'products', required: true },
                { name: 'variant', type: 'relationship', relationTo: 'product-variants' },
                { name: 'quantity', type: 'text' },
                { name: 'notes', type: 'text' },
              ],
            },
            {
              name: 'project',
              type: 'group',
              fields: [
                { name: 'propertyType', type: 'select', options: PROPERTY_TYPES },
                { name: 'city', type: 'text' },
                { name: 'dimensions', type: 'textarea', admin: { description: 'Approximate dimensions as entered by the customer.' } },
                { name: 'budget', type: 'select', options: BUDGET_RANGES },
                { name: 'expectedCompletion', type: 'date' },
                { name: 'materialPreferences', type: 'textarea' },
                { name: 'scope', type: 'select', options: SCOPE_TYPES },
                { name: 'details', type: 'textarea' },
              ],
            },
            districtField('district', { index: true }),
            { name: 'attachments', type: 'relationship', relationTo: 'private-documents', hasMany: true },
            contactGroup('contact'),
          ],
        },
        {
          label: 'Workflow',
          fields: [
            { name: 'siteInspections', type: 'join', collection: 'site-inspections', on: 'quoteRequest' },
            { name: 'quotations', type: 'join', collection: 'quotations', on: 'quoteRequest' },
            { name: 'staffNotes', type: 'textarea', access: { read: fieldRoles(...SALES_OPS) } },
          ],
        },
      ],
    },
    { name: 'reference', type: 'text', unique: true, index: true, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'status', type: 'select', required: true, defaultValue: 'new', options: QUOTE_REQUEST_STATUSES, index: true, admin: { position: 'sidebar' } },
    { name: 'customer', type: 'relationship', relationTo: 'customers', index: true, admin: { position: 'sidebar' } },
    { name: 'assignedTo', type: 'relationship', relationTo: 'users', admin: { position: 'sidebar' } },
    { name: 'source', type: 'text', admin: { position: 'sidebar', readOnly: true } },
    demoField,
  ],
}

export const SiteInspections: CollectionConfig = {
  slug: 'site-inspections',
  admin: {
    group: 'Quotations and contracts',
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'contact.name', 'status', 'preferredDate', 'scheduledAt', 'assignedStaff'],
  },
  access: {
    read: staffOrOwner('customer', ...SALES_OPS),
    create: nobody, // via the booking server action or staff "Create inspection" endpoint
    update: roles(...SALES_OPS),
    delete: roles('super-admin'),
  },
  hooks: {
    afterChange: [
      auditFields('site-inspections', ['status', 'scheduledAt', 'assignedStaff']),
      async ({ doc, previousDoc, operation, req }) => {
        if (operation === 'update' && doc.status !== previousDoc?.status && ['confirmed', 'rescheduled', 'cancelled'].includes(doc.status)) {
          const { notifyInspectionStatus } = await import('@/lib/inspections/server')
          await notifyInspectionStatus(req, doc).catch((err) => req.payload.logger.error({ err, msg: 'Inspection email failed' }))
        }
        return doc
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Request',
          fields: [
            contactGroup('contact'),
            {
              name: 'location',
              type: 'group',
              fields: [
                districtField('district', { required: true }),
                { name: 'city', type: 'text', required: true },
                { name: 'address', type: 'textarea', access: { read: fieldRoles(...SALES_OPS) }, admin: { description: 'Private – staff only.' } },
              ],
            },
            { name: 'services', type: 'relationship', relationTo: 'services', hasMany: true },
            { name: 'requirements', type: 'textarea' },
            {
              type: 'row',
              fields: [
                { name: 'preferredDate', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayOnly' } } },
                {
                  name: 'preferredTime',
                  type: 'select',
                  options: [
                    { label: 'Morning (8 am – 12 pm)', value: 'morning' },
                    { label: 'Afternoon (12 – 4 pm)', value: 'afternoon' },
                    { label: 'Evening (4 – 6 pm)', value: 'evening' },
                  ],
                },
              ],
            },
            { name: 'photos', type: 'relationship', relationTo: 'private-documents', hasMany: true },
          ],
        },
        {
          label: 'Inspection',
          fields: [
            { name: 'scheduledAt', type: 'date', admin: { date: { pickerAppearance: 'dayAndTime', timeFormat: 'HH:mm' }, description: 'Asia/Colombo time.' } },
            { name: 'assignedStaff', type: 'relationship', relationTo: 'users', hasMany: true },
            {
              name: 'measurements',
              type: 'array',
              fields: [
                { name: 'area', type: 'text', required: true, admin: { description: 'e.g. Living room ceiling' } },
                {
                  type: 'row',
                  fields: [
                    { name: 'lengthMm', type: 'number', min: 0 },
                    { name: 'widthMm', type: 'number', min: 0 },
                    { name: 'heightMm', type: 'number', min: 0 },
                  ],
                },
                { name: 'notes', type: 'text' },
              ],
            },
            { name: 'siteNotes', type: 'textarea', access: { read: fieldRoles(...SALES_OPS) } },
            { name: 'inspectionPhotos', type: 'relationship', relationTo: 'private-documents', hasMany: true, access: { read: fieldRoles(...SALES_OPS) } },
            { name: 'quotations', type: 'join', collection: 'quotations', on: 'siteInspection' },
          ],
        },
      ],
    },
    { name: 'reference', type: 'text', unique: true, index: true, admin: { readOnly: true, position: 'sidebar' } },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'requested',
      index: true,
      options: [
        { label: 'Requested (pending confirmation)', value: 'requested' },
        { label: 'Confirmed', value: 'confirmed' },
        { label: 'Rescheduled', value: 'rescheduled' },
        { label: 'Completed', value: 'completed' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'customer', type: 'relationship', relationTo: 'customers', index: true, admin: { position: 'sidebar' } },
    { name: 'quoteRequest', type: 'relationship', relationTo: 'quote-requests', index: true, admin: { position: 'sidebar' } },
    demoField,
  ],
}

/** Customers see a quotation only once it has been sent to them. */
const quotationRead = ({ req: { user } }: { req: { user: unknown } }) => {
  if (hasRole(user, ...SALES_OPS)) return true
  if (isCustomer(user)) {
    return {
      and: [{ customer: { equals: user.id } }, { status: { in: ['sent', 'revision-requested', 'accepted', 'rejected', 'expired'] } }],
    } as Where
  }
  return false
}

export const Quotations: CollectionConfig = {
  slug: 'quotations',
  admin: {
    group: 'Quotations and contracts',
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'title', 'status', 'totalMinor', 'currentVersion', 'validUntil'],
    components: {
      edit: { beforeDocumentControls: ['@/components/admin/QuotationActions#QuotationActions'] },
    },
  },
  access: { read: quotationRead, create: roles(...SALES_OPS), update: roles(...SALES_OPS), delete: roles('super-admin') },
  hooks: {
    beforeChange: [
      async (args) => {
        const { quotationBeforeChange } = await import('@/lib/quotations/hooks')
        return quotationBeforeChange(args)
      },
    ],
    afterChange: [auditFields('quotations', ['status', 'totalMinor', 'currentVersion'])],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Quotation',
          fields: [
            { name: 'title', type: 'text', required: true },
            {
              name: 'items',
              type: 'array',
              label: 'Line items',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'kind',
                      type: 'select',
                      required: true,
                      defaultValue: 'material',
                      options: [
                        { label: 'Material', value: 'material' },
                        { label: 'Labour', value: 'labour' },
                        { label: 'Transport', value: 'transport' },
                        { label: 'Other', value: 'other' },
                      ],
                    },
                    { name: 'product', type: 'relationship', relationTo: 'products' },
                  ],
                },
                { name: 'description', type: 'text', required: true },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'quantityMilli',
                      type: 'number',
                      required: true,
                      label: 'Quantity',
                      admin: {
                        components: {
                          Field: { path: '@/components/admin/MinorUnitField#MinorUnitField', clientProps: { scale: 1000, decimals: 3 } },
                        },
                      },
                    },
                    { name: 'unit', type: 'text', admin: { description: 'ft², m, pcs, days…' } },
                    {
                      name: 'unitPriceMinor',
                      type: 'number',
                      required: true,
                      label: 'Unit price',
                      admin: {
                        components: {
                          Field: { path: '@/components/admin/MinorUnitField#MinorUnitField', clientProps: { scale: 100, decimals: 2, prefix: 'Rs.' } },
                        },
                      },
                    },
                  ],
                },
                { name: 'lineTotalMinor', type: 'number', admin: { readOnly: true, description: 'Calculated on save (cents).' } },
              ],
            },
            {
              name: 'additionalCharges',
              type: 'array',
              fields: [
                { name: 'label', type: 'text', required: true },
                {
                  name: 'amountMinor',
                  type: 'number',
                  required: true,
                  admin: { components: { Field: { path: '@/components/admin/MinorUnitField#MinorUnitField', clientProps: { scale: 100, decimals: 2, prefix: 'Rs.' } } } },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'discountMinor',
                  type: 'number',
                  defaultValue: 0,
                  admin: { components: { Field: { path: '@/components/admin/MinorUnitField#MinorUnitField', clientProps: { scale: 100, decimals: 2, prefix: 'Rs.' } } } },
                },
                { name: 'taxRateBps', type: 'number', min: 0, max: 5000, defaultValue: 0, label: 'Tax rate (basis points)', admin: { description: '1800 = 18 %' } },
              ],
            },
            {
              name: 'totals',
              type: 'group',
              admin: { readOnly: true, description: 'Calculated on save.' },
              fields: [
                { name: 'materialsMinor', type: 'number' },
                { name: 'labourMinor', type: 'number' },
                { name: 'transportMinor', type: 'number' },
                { name: 'subtotalMinor', type: 'number' },
                { name: 'taxMinor', type: 'number' },
              ],
            },
            { name: 'totalMinor', type: 'number', index: true, admin: { readOnly: true } },
          ],
        },
        {
          label: 'Terms',
          fields: [
            { name: 'validUntil', type: 'date', required: true },
            { name: 'estimatedTimeline', type: 'text', admin: { description: 'e.g. "5–7 working days after confirmation"' } },
            { name: 'terms', type: 'textarea', admin: { description: 'Defaults from Business settings when empty.' } },
            { name: 'customerMessage', type: 'textarea' },
            { name: 'staffNotes', type: 'textarea', access: { read: fieldRoles(...SALES_OPS) } },
          ],
        },
        {
          label: 'Versions',
          fields: [
            { name: 'versionsList', type: 'join', collection: 'quotation-versions', on: 'quotation', label: 'Sent versions' },
            {
              name: 'customerResponses',
              type: 'array',
              admin: { readOnly: true },
              fields: [
                { name: 'action', type: 'text' },
                { name: 'message', type: 'textarea' },
                { name: 'version', type: 'number' },
                { name: 'at', type: 'date' },
              ],
            },
          ],
        },
      ],
    },
    { name: 'reference', type: 'text', unique: true, index: true, admin: { readOnly: true, position: 'sidebar' } },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      index: true,
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Sent', value: 'sent' },
        { label: 'Revision requested', value: 'revision-requested' },
        { label: 'Accepted', value: 'accepted' },
        { label: 'Rejected', value: 'rejected' },
        { label: 'Expired', value: 'expired' },
        { label: 'Converted to contract', value: 'converted' },
      ],
      admin: { position: 'sidebar', description: 'Use the "Send to customer" button to send – it snapshots a new version.' },
    },
    { name: 'currentVersion', type: 'number', defaultValue: 0, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'customer', type: 'relationship', relationTo: 'customers', index: true, admin: { position: 'sidebar' } },
    { name: 'quoteRequest', type: 'relationship', relationTo: 'quote-requests', index: true, admin: { position: 'sidebar' } },
    { name: 'siteInspection', type: 'relationship', relationTo: 'site-inspections', admin: { position: 'sidebar' } },
    contactGroup('contact'),
    demoField,
  ],
}

export const QuotationVersions: CollectionConfig = {
  slug: 'quotation-versions',
  admin: { group: 'Quotations and contracts', useAsTitle: 'label', defaultColumns: ['label', 'quotation', 'totalMinor', 'createdAt'] },
  access: {
    read: ({ req: { user } }) => {
      if (hasRole(user, ...SALES_OPS)) return true
      if (isCustomer(user)) return { customer: { equals: user.id } } as Where
      return false
    },
    create: nobody, // snapshot created by the "send" endpoint
    update: nobody, // immutable history
    delete: nobody,
  },
  fields: [
    { name: 'quotation', type: 'relationship', relationTo: 'quotations', required: true, index: true },
    { name: 'customer', type: 'relationship', relationTo: 'customers', index: true },
    { name: 'version', type: 'number', required: true },
    { name: 'label', type: 'text', required: true },
    { name: 'totalMinor', type: 'number', required: true },
    { name: 'snapshot', type: 'json', required: true },
    { name: 'sentBy', type: 'text' },
  ],
}

export const SubcontractOpportunities: CollectionConfig = {
  slug: 'subcontract-opportunities',
  admin: {
    group: 'Contractors and trade',
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'companyName', 'district', 'deadline', 'status'],
  },
  access: { read: roles(...OPERATIONS), create: nobody, update: roles(...OPERATIONS), delete: roles('super-admin') },
  fields: [
    { name: 'reference', type: 'text', unique: true, index: true, admin: { readOnly: true } },
    { name: 'companyName', type: 'text', required: true },
    { name: 'companyRegistration', type: 'text' },
    { name: 'projectTitle', type: 'text', required: true },
    { name: 'projectDescription', type: 'textarea', required: true },
    districtField('district', { required: true, index: true }),
    { name: 'city', type: 'text' },
    { name: 'requiredServices', type: 'relationship', relationTo: 'services', hasMany: true },
    { name: 'expectedQuantities', type: 'textarea' },
    { name: 'deadline', type: 'date' },
    { name: 'documents', type: 'relationship', relationTo: 'private-documents', hasMany: true },
    contactGroup('contact'),
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      index: true,
      options: [
        { label: 'New', value: 'new' },
        { label: 'Reviewing', value: 'reviewing' },
        { label: 'Site visit', value: 'site-visit' },
        { label: 'Bid submitted', value: 'bid-submitted' },
        { label: 'Won', value: 'won' },
        { label: 'Lost', value: 'lost' },
        { label: 'Declined', value: 'declined' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'staffNotes', type: 'textarea' },
  ],
}
