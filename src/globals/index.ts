import type { Field, GlobalConfig } from 'payload'

import { anyone, CONTENT, roles, SALES, superAdmin } from '@/access'
import { pageBlocks } from '@/blocks'
import { moneyField } from '@/fields'
import { revalidateGlobal } from '@/hooks/revalidate'

const contentEdit = { read: anyone, update: roles(...CONTENT) }

const navLink: Field[] = [
  { name: 'label', type: 'text', required: true, localized: true },
  { name: 'href', type: 'text', required: true },
]

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  admin: { group: 'Settings' },
  access: contentEdit,
  hooks: { afterChange: [revalidateGlobal('site-settings')] },
  fields: [
    { name: 'companyName', type: 'text', required: true, defaultValue: '[COMPANY_NAME]' },
    { name: 'legalName', type: 'text' },
    { name: 'tagline', type: 'text', localized: true },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    { name: 'logoLight', type: 'upload', relationTo: 'media', admin: { description: 'For dark backgrounds.' } },
    { name: 'favicon', type: 'upload', relationTo: 'media' },
    {
      name: 'publishedLocales',
      type: 'select',
      hasMany: true,
      defaultValue: ['en'],
      options: [
        { label: 'English', value: 'en' },
        { label: 'Sinhala (සිංහල)', value: 'si' },
        { label: 'Tamil (தமிழ்)', value: 'ta' },
      ],
      admin: { description: 'Publish a language only after its translations have been reviewed.' },
    },
    {
      name: 'offersFreeQuotations',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Enables "Free quote" wording. Leave off unless the business offers free quotations.' },
    },
    {
      name: 'demoNotice',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show "demonstration content" labels on seeded items',
    },
  ],
}

export const Header: GlobalConfig = {
  slug: 'header',
  admin: { group: 'Settings' },
  access: contentEdit,
  hooks: { afterChange: [revalidateGlobal('header')] },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      maxRows: 10,
      fields: [
        ...navLink,
        {
          name: 'megaMenu',
          type: 'select',
          defaultValue: 'none',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Product categories', value: 'products' },
            { label: 'Services', value: 'services' },
          ],
        },
      ],
    },
    { name: 'ctaLabel', type: 'text', defaultValue: 'Get a Quote', localized: true },
    { name: 'ctaHref', type: 'text', defaultValue: '/request-quote' },
    { name: 'announcement', type: 'text', localized: true, admin: { description: 'Optional thin bar above the header.' } },
  ],
}

export const Footer: GlobalConfig = {
  slug: 'footer',
  admin: { group: 'Settings' },
  access: contentEdit,
  hooks: { afterChange: [revalidateGlobal('footer')] },
  fields: [
    { name: 'about', type: 'textarea', localized: true },
    {
      name: 'columns',
      type: 'array',
      maxRows: 5,
      fields: [
        { name: 'title', type: 'text', required: true, localized: true },
        { name: 'links', type: 'array', fields: navLink },
      ],
    },
    { name: 'legalLinks', type: 'array', fields: navLink },
    { name: 'copyright', type: 'text', localized: true },
  ],
}

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  admin: { group: 'Content' },
  access: { read: anyone, update: roles(...CONTENT) },
  versions: { drafts: true, max: 30 },
  hooks: { afterChange: [revalidateGlobal('homepage')] },
  fields: [{ name: 'layout', type: 'blocks', blocks: pageBlocks, localized: true }],
}

export const ContactSettings: GlobalConfig = {
  slug: 'contact-settings',
  admin: { group: 'Settings' },
  access: contentEdit,
  hooks: { afterChange: [revalidateGlobal('contact-settings')] },
  fields: [
    { name: 'phone', type: 'text', admin: { description: '+94 format' } },
    { name: 'secondaryPhone', type: 'text' },
    { name: 'whatsapp', type: 'text', admin: { description: 'WhatsApp number in +94 format. Leave empty to hide WhatsApp buttons.' } },
    { name: 'email', type: 'email' },
    { name: 'salesEmail', type: 'email' },
    {
      name: 'address',
      type: 'group',
      fields: [
        { name: 'line1', type: 'text' },
        { name: 'line2', type: 'text' },
        { name: 'city', type: 'text' },
        { name: 'district', type: 'text' },
        { name: 'postalCode', type: 'text' },
      ],
    },
    {
      name: 'geo',
      type: 'group',
      admin: { description: 'For LocalBusiness structured data and map link.' },
      fields: [
        { name: 'latitude', type: 'number' },
        { name: 'longitude', type: 'number' },
        { name: 'mapUrl', type: 'text' },
      ],
    },
    {
      name: 'openingHours',
      type: 'array',
      fields: [
        {
          name: 'days',
          type: 'select',
          hasMany: true,
          required: true,
          options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        },
        { name: 'opens', type: 'text', required: true, admin: { description: '08:30' } },
        { name: 'closes', type: 'text', required: true, admin: { description: '17:30' } },
      ],
    },
    { name: 'serviceAreasText', type: 'text', localized: true, admin: { description: 'e.g. "Island-wide delivery; installation in Western Province".' } },
  ],
}

export const SocialLinks: GlobalConfig = {
  slug: 'social-links',
  admin: { group: 'Settings' },
  access: contentEdit,
  hooks: { afterChange: [revalidateGlobal('social-links')] },
  fields: [
    {
      name: 'links',
      type: 'array',
      fields: [
        { name: 'platform', type: 'select', required: true, options: ['facebook', 'instagram', 'linkedin', 'youtube', 'tiktok', 'pinterest', 'x'] },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}

export const ThemeSettings: GlobalConfig = {
  slug: 'theme-settings',
  admin: { group: 'Settings', description: 'Brand colours. Changes are checked for contrast in the design system before use.' },
  access: { read: anyone, update: superAdmin },
  hooks: { afterChange: [revalidateGlobal('theme-settings')] },
  fields: [
    { name: 'charcoal', type: 'text', defaultValue: '#1C2522' },
    { name: 'ivory', type: 'text', defaultValue: '#F7F5F0' },
    { name: 'bronze', type: 'text', defaultValue: '#A78660' },
    { name: 'sand', type: 'text', defaultValue: '#D9CBB8' },
    { name: 'muted', type: 'text', defaultValue: '#686C68' },
  ],
}

export const SEOSettings: GlobalConfig = {
  slug: 'seo-settings',
  admin: { group: 'Settings' },
  access: contentEdit,
  hooks: { afterChange: [revalidateGlobal('seo-settings')] },
  fields: [
    { name: 'titleTemplate', type: 'text', defaultValue: '%s | [COMPANY_NAME]' },
    { name: 'defaultTitle', type: 'text', localized: true },
    { name: 'defaultDescription', type: 'textarea', localized: true },
    { name: 'defaultImage', type: 'upload', relationTo: 'media' },
    { name: 'googleSiteVerification', type: 'text' },
    { name: 'gaMeasurementId', type: 'text', admin: { description: 'G-XXXXXXX. Loaded only after analytics consent.' } },
    { name: 'metaPixelId', type: 'text', admin: { description: 'Loaded only after marketing consent.' } },
    {
      name: 'localBusiness',
      type: 'group',
      admin: { description: 'Structured data. Only enable when the business details are verified.' },
      fields: [
        { name: 'enabled', type: 'checkbox', defaultValue: false },
        { name: 'businessType', type: 'select', defaultValue: 'HomeAndConstructionBusiness', options: ['HomeAndConstructionBusiness', 'GeneralContractor', 'HardwareStore', 'Store'] },
        { name: 'priceRange', type: 'text', admin: { description: 'e.g. Rs.–Rs.Rs.Rs.' } },
      ],
    },
    { name: 'noindex', type: 'checkbox', defaultValue: false, admin: { description: 'Block all indexing (staging).' } },
  ],
}

export const BusinessSettings: GlobalConfig = {
  slug: 'business-settings',
  admin: { group: 'Settings' },
  access: { read: anyone, update: roles(...SALES) },
  hooks: { afterChange: [revalidateGlobal('business-settings')] },
  fields: [
    { name: 'businessRegistrationNumber', type: 'text' },
    { name: 'vatRegistered', type: 'checkbox', defaultValue: false },
    { name: 'vatNumber', type: 'text', admin: { condition: (d) => Boolean(d?.vatRegistered) } },
    {
      name: 'taxRateBps',
      type: 'number',
      defaultValue: 0,
      min: 0,
      max: 5000,
      label: 'Tax rate (basis points)',
      admin: { description: '0 disables tax. 1800 = 18 %. Confirm with your accountant.' },
    },
    { name: 'pricesIncludeTax', type: 'checkbox', defaultValue: true },
    { name: 'quotationValidityDays', type: 'number', defaultValue: 30, min: 1, max: 365 },
    { name: 'quotationTerms', type: 'textarea', admin: { description: 'Default terms printed on quotations.' } },
    { name: 'workmanshipSupport', type: 'textarea', admin: { description: 'Only verified, approved wording. Leave empty to hide.' } },
  ],
}

export const PaymentSettings: GlobalConfig = {
  slug: 'payment-settings',
  admin: { group: 'Settings', description: 'Gateway credentials live in environment variables, never here.' },
  access: { read: anyone, update: roles(...SALES) },
  hooks: { afterChange: [revalidateGlobal('payment-settings')] },
  fields: [
    { name: 'bankTransferEnabled', type: 'checkbox', defaultValue: true },
    {
      name: 'bankAccounts',
      type: 'array',
      admin: { condition: (d) => Boolean(d?.bankTransferEnabled) },
      fields: [
        { name: 'bankName', type: 'text', required: true },
        { name: 'branch', type: 'text' },
        { name: 'accountName', type: 'text', required: true },
        { name: 'accountNumber', type: 'text', required: true },
      ],
    },
    { name: 'bankTransferInstructions', type: 'textarea', defaultValue: 'Please use your order reference as the payment reference and send the receipt to us by email or WhatsApp.' },
    { name: 'codEnabled', type: 'checkbox', defaultValue: false, admin: { description: 'Per-zone availability is set on Delivery zones.' } },
    { name: 'payAtPickupEnabled', type: 'checkbox', defaultValue: true },
    {
      name: 'payhereEnabled',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Requires PAYHERE_MERCHANT_ID and PAYHERE_MERCHANT_SECRET. Ignored if they are not set.' },
    },
  ],
}

export const DeliverySettings: GlobalConfig = {
  slug: 'delivery-settings',
  admin: { group: 'Settings' },
  access: { read: anyone, update: roles(...SALES) },
  hooks: { afterChange: [revalidateGlobal('delivery-settings')] },
  fields: [
    { name: 'pickupEnabled', type: 'checkbox', defaultValue: true },
    { name: 'pickupLocation', type: 'textarea' },
    { name: 'pickupInstructions', type: 'textarea' },
    moneyField('defaultFeeMinor', { label: 'Fallback delivery fee (districts without a zone)' }),
    { name: 'deliverOutsideZones', type: 'checkbox', defaultValue: false, admin: { description: 'If off, districts without a zone cannot choose delivery.' } },
    { name: 'deliveryNotes', type: 'textarea' },
  ],
}

export const NotificationSettings: GlobalConfig = {
  slug: 'notification-settings',
  admin: { group: 'Settings', description: 'Comma-separated recipient lists.' },
  access: { read: roles('sales-manager', 'project-manager'), update: superAdmin },
  fields: [
    { name: 'defaultRecipients', type: 'text' },
    { name: 'ordersRecipients', type: 'text' },
    { name: 'salesRecipients', type: 'text', admin: { description: 'Quote requests and inquiries' } },
    { name: 'projectsRecipients', type: 'text', admin: { description: 'Site inspections and subcontracting' } },
    { name: 'contractorsRecipients', type: 'text' },
    { name: 'tradeRecipients', type: 'text' },
  ],
}

export const globals: GlobalConfig[] = [
  SiteSettings,
  Header,
  Footer,
  Homepage,
  ContactSettings,
  SocialLinks,
  ThemeSettings,
  SEOSettings,
  BusinessSettings,
  PaymentSettings,
  DeliverySettings,
  NotificationSettings,
]
