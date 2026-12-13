import type { CollectionConfig } from 'payload'

import { CUSTOMER_ROLES, fieldRoles, isStaff, nobody, selfOrRoles } from '@/access'
import { auditFields } from '@/hooks/audit'
import { normaliseSriLankanPhone } from '@/lib/localisation/sri-lanka'
import { addressFields } from '../shared/address'

/**
 * Public customer accounts (retail and trade). Separate from staff so a
 * compromised customer session can never reach the admin panel.
 */
export const Customers: CollectionConfig = {
  slug: 'customers',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'phone', 'roles', 'createdAt'],
    group: 'Customers',
  },
  auth: {
    verify: {
      generateEmailSubject: () => 'Verify your email address',
      generateEmailHTML: ({ token, user }) => {
        const url = `${process.env.NEXT_PUBLIC_SERVER_URL}/verify-email?token=${encodeURIComponent(token)}`
        const name = (user as { name?: string }).name ?? ''
        return `<p>Hello ${escapeHtml(name)},</p><p>Please confirm your email address to activate your account.</p><p><a href="${url}">Verify email address</a></p><p>If you did not create an account, you can ignore this email.</p>`
      },
    },
    forgotPassword: {
      generateEmailSubject: () => 'Reset your password',
      generateEmailHTML: (args) => {
        const token = args?.token ?? ''
        const url = `${process.env.NEXT_PUBLIC_SERVER_URL}/reset-password?token=${encodeURIComponent(token)}`
        return `<p>We received a request to reset your password.</p><p><a href="${url}">Choose a new password</a> (valid for one hour).</p><p>If you did not request this, you can ignore this email.</p>`
      },
      expiration: 60 * 60 * 1000,
    },
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    tokenExpiration: 60 * 60 * 24 * 7,
    cookies: {
      sameSite: 'Lax',
      secure: process.env.NODE_ENV === 'production',
    },
  },
  access: {
    admin: () => false,
    // Registration is open; field-level access stops privilege escalation.
    create: () => true,
    read: selfOrRoles('customers', 'sales-manager'),
    update: selfOrRoles('customers', 'sales-manager'),
    delete: selfOrRoles('customers', 'super-admin'),
    unlock: selfOrRoles('customers', 'sales-manager'),
  },
  hooks: {
    beforeChange: [
      ({ data, operation, req }) => {
        // Self-registration always yields a plain customer, whatever was submitted.
        if (operation === 'create' && !isStaff(req.user)) {
          data.roles = ['customer']
          delete data.tradeAccount
        }
        if (data?.phone) {
          const normalised = normaliseSriLankanPhone(String(data.phone))
          if (normalised) data.phone = normalised
        }
        return data
      },
    ],
    afterChange: [auditFields('customers', ['roles'])],
  },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 120 },
    { name: 'phone', type: 'text', maxLength: 20 },
    { name: 'companyName', type: 'text', maxLength: 160 },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      saveToJWT: true,
      options: [...CUSTOMER_ROLES],
      defaultValue: ['customer'],
      // Set only by the trade-account approval hook (overrideAccess) or sales staff.
      access: { create: nobody as never, update: fieldRoles('sales-manager') },
      admin: { position: 'sidebar' },
    },
    {
      name: 'tradeAccount',
      type: 'relationship',
      relationTo: 'trade-accounts',
      access: { create: nobody as never, update: fieldRoles('sales-manager') },
      admin: { position: 'sidebar', readOnly: true },
    },
    {
      name: 'addresses',
      type: 'array',
      maxRows: 10,
      fields: [
        { name: 'label', type: 'text', maxLength: 60 },
        ...addressFields,
        { name: 'isDefaultShipping', type: 'checkbox', defaultValue: false },
        { name: 'isDefaultBilling', type: 'checkbox', defaultValue: false },
      ],
    },
    {
      name: 'savedProducts',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      maxRows: 200,
    },
    {
      name: 'marketingConsent',
      type: 'checkbox',
      defaultValue: false,
      label: 'Agreed to receive marketing emails',
    },
  ],
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}
