import type { CheckboxField, Field, NumberField, SelectField } from 'payload'

import { districtOptions } from '@/lib/localisation/sri-lanka'

type MoneyOpts = Partial<Omit<NumberField, 'type' | 'name' | 'hasMany'>> & { label?: string }

/**
 * Integer minor-unit money field (LKR cents). Admins type rupees ("1,250.50");
 * the MinorUnitField admin component converts to integers so no float is stored.
 */
export function moneyField(name: string, opts: MoneyOpts = {}): NumberField {
  const { admin, ...rest } = opts
  return {
    name,
    type: 'number',
    min: 0,
    ...rest,
    validate: (value: number | null | undefined) => {
      if (value === null || value === undefined) return opts.required ? 'Required' : true
      return Number.isSafeInteger(value) && value >= 0 ? true : 'Must be a whole number of cents'
    },
    admin: {
      ...admin,
      components: {
        Field: {
          path: '@/components/admin/MinorUnitField#MinorUnitField',
          clientProps: { scale: 100, prefix: 'Rs.', decimals: 2 },
        },
      },
    },
  } as NumberField
}

/** Integer milli-unit measure field (e.g. ft² × 1000). */
export function milliField(name: string, opts: MoneyOpts & { suffix?: string } = {}): NumberField {
  const { admin, suffix, ...rest } = opts
  return {
    name,
    type: 'number',
    min: 0,
    ...rest,
    validate: (value: number | null | undefined) => {
      if (value === null || value === undefined) return opts.required ? 'Required' : true
      return Number.isSafeInteger(value) && value >= 0 ? true : 'Invalid measure'
    },
    admin: {
      ...admin,
      components: {
        Field: {
          path: '@/components/admin/MinorUnitField#MinorUnitField',
          clientProps: { scale: 1000, suffix, decimals: 3 },
        },
      },
    },
  } as NumberField
}

export const demoField: CheckboxField = {
  name: 'isDemo',
  type: 'checkbox',
  label: 'Demonstration content',
  defaultValue: false,
  admin: {
    position: 'sidebar',
    description: 'Seeded sample data. Shown with a "demonstration" label on the website until replaced.',
  },
}

export function districtField(name = 'district', opts: Partial<SelectField> = {}): SelectField {
  return { name, type: 'select', options: districtOptions, ...opts } as SelectField
}

export const featuredField: CheckboxField = {
  name: 'featured',
  type: 'checkbox',
  defaultValue: false,
  index: true,
  admin: { position: 'sidebar' },
}

export const sortOrderField: NumberField = {
  name: 'sortOrder',
  type: 'number',
  defaultValue: 0,
  admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
}

/** Read-only for everyone in the admin UI; written by hooks/server code only. */
export function systemField<T extends Field>(field: T): T {
  return {
    ...field,
    access: { create: () => false, update: () => false, ...(('access' in field && field.access) || {}) },
    admin: { readOnly: true, ...(('admin' in field && field.admin) || {}) },
  } as T
}
