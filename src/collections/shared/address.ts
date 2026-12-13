import type { Field } from 'payload'

import { districtOptions, provinceOptions } from '@/lib/localisation/sri-lanka'

export const addressFields: Field[] = [
  { name: 'fullName', type: 'text', required: true, maxLength: 120 },
  { name: 'phone', type: 'text', required: true, maxLength: 20 },
  { name: 'line1', type: 'text', required: true, maxLength: 200 },
  { name: 'line2', type: 'text', maxLength: 200 },
  { name: 'city', type: 'text', required: true, maxLength: 80 },
  { name: 'district', type: 'select', required: true, options: districtOptions },
  { name: 'province', type: 'select', options: provinceOptions },
  { name: 'postalCode', type: 'text', maxLength: 10 },
]

export const contactGroup = (name = 'contact'): Field => ({
  name,
  type: 'group',
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 120 },
    { name: 'companyName', type: 'text', maxLength: 160 },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text', required: true, maxLength: 20 },
    {
      name: 'preferredContact',
      type: 'select',
      defaultValue: 'phone',
      options: [
        { label: 'Phone call', value: 'phone' },
        { label: 'WhatsApp', value: 'whatsapp' },
        { label: 'Email', value: 'email' },
      ],
    },
  ],
})
