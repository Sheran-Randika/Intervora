import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { resendAdapter } from '@payloadcms/email-resend'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { searchPlugin } from '@payloadcms/plugin-search'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { cloudStoragePlugin } from '@payloadcms/plugin-cloud-storage'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig, type EmailAdapter, type Plugin } from 'payload'

import { revalidateCollection } from './hooks/revalidate'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { CONTENT, roles } from './access'
import { Customers } from './collections/auth/Customers'
import { Users } from './collections/auth/Users'
import { AuditLogs, ContractorApplications, Contractors, Contracts, Notifications, ProjectAssignments, RateLimits } from './collections/business/operations'
import { Inquiries, Quotations, QuotationVersions, QuoteRequests, SiteInspections, SubcontractOpportunities } from './collections/business/leads'
import { Products, ProductVariants } from './collections/commerce/catalogue'
import {
  Carts,
  DeliveryZones,
  Discounts,
  InventoryMovements,
  InventoryReservations,
  OrderItems,
  Orders,
  Payments,
  PricingTiers,
  TradeAccounts,
} from './collections/commerce/sales'
import { Brands, Categories, FAQs, Pages, Posts, ProjectCategories, Projects, Services, Tags, Testimonials } from './collections/content/editorial'
import { Media } from './collections/content/Media'
import { PrivateDocuments } from './collections/content/PrivateDocuments'
import { endpoints } from './endpoints'
import { globals } from './globals'
import { searchBeforeSync } from './lib/search/sync'
import { cloudinaryAdapter } from './lib/storage/cloudinary'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const serverURL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
const fromAddress = process.env.EMAIL_FROM || 'no-reply@example.com'
const fromName = process.env.EMAIL_FROM_NAME || '[COMPANY_NAME]'

function emailAdapter(): EmailAdapter | Promise<EmailAdapter> | undefined {
  if (process.env.RESEND_API_KEY) {
    return resendAdapter({ apiKey: process.env.RESEND_API_KEY, defaultFromAddress: fromAddress, defaultFromName: fromName })
  }
  if (process.env.SMTP_HOST) {
    return nodemailerAdapter({
      defaultFromAddress: fromAddress,
      defaultFromName: fromName,
      transportOptions: {
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
      },
    })
  }
  // No adapter: Payload logs emails to the console (development only).
  return undefined
}

const cloudinary =
  process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET
    ? { cloudName: process.env.CLOUDINARY_CLOUD_NAME, apiKey: process.env.CLOUDINARY_API_KEY, apiSecret: process.env.CLOUDINARY_API_SECRET }
    : null
const cloudinaryFolder = (process.env.CLOUDINARY_FOLDER || 'intervora').replace(/^\/+|\/+$/g, '')

/** Upload collections handed to cloud storage never write to the (ephemeral) local disk. */
const withoutLocalStorage = (slugs: string[]): Plugin => (config) => ({
  ...config,
  collections: (config.collections || []).map((c) => (slugs.includes(c.slug) ? { ...c, upload: { ...(typeof c.upload === 'object' ? c.upload : {}), disableLocalStorage: true } } : c)),
})

const storagePlugins: Plugin[] = cloudinary
  ? [
      withoutLocalStorage(['media', 'private-documents']),
      cloudStoragePlugin({
        alwaysInsertFields: true,
        collections: {
          // Public media is served straight from the Cloudinary CDN.
          media: { adapter: cloudinaryAdapter(cloudinary, { folder: `${cloudinaryFolder}/media`, visibility: 'public' }), disablePayloadAccessControl: true },
          // Private files: Payload access control first, then a short-lived signed link.
          'private-documents': { adapter: cloudinaryAdapter(cloudinary, { folder: `${cloudinaryFolder}/private`, visibility: 'private' }) },
        },
      }),
    ]
  : process.env.S3_BUCKET && process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY
    ? [
        s3Storage({
          alwaysInsertFields: true,
          collections: {
            // Public media may be served straight from a public bucket / CDN
            // (S3_PUBLIC_URL, e.g. an R2 custom domain); otherwise via Payload.
            media: process.env.S3_PUBLIC_URL
              ? {
                  prefix: 'media',
                  disablePayloadAccessControl: true,
                  generateFileURL: ({ filename, prefix }) => `${process.env.S3_PUBLIC_URL!.replace(/\/$/, '')}/${prefix ? `${prefix}/` : ''}${filename}`,
                }
              : { prefix: 'media' },
            // Private files are always proxied through Payload so access control runs.
            'private-documents': { prefix: 'private' },
          },
          bucket: process.env.S3_BUCKET,
          config: {
            region: process.env.S3_REGION || 'auto',
            endpoint: process.env.S3_ENDPOINT || undefined,
            forcePathStyle: Boolean(process.env.S3_ENDPOINT),
            credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY },
          },
        }),
      ]
    : [
        // No cloud storage (local development): still register the storage
        // fields (prefix, _objectKey) so every environment shares one schema.
        cloudStoragePlugin({
          enabled: false,
          alwaysInsertFields: true,
          collections: { media: { adapter: null }, 'private-documents': { adapter: null } },
        }),
      ]

export default buildConfig({
  serverURL,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' · Admin', robots: 'noindex, nofollow' },
    components: {
      graphics: {
        Logo: '@/components/admin/Brand#Logo',
        Icon: '@/components/admin/Brand#Icon',
      },
      beforeDashboard: ['@/components/admin/Dashboard#Dashboard'],
    },
    timezones: { defaultTimezone: 'Asia/Colombo', supportedTimezones: [{ label: 'Sri Lanka (Asia/Colombo)', value: 'Asia/Colombo' }] },
  },
  // Collection order = admin sidebar order within each group.
  collections: [
    // Content
    Pages,
    Posts,
    Services,
    FAQs,
    Testimonials,
    Tags,
    // Products and inventory
    Products,
    ProductVariants,
    Categories,
    Brands,
    InventoryMovements,
    InventoryReservations,
    // Sales and orders
    Orders,
    OrderItems,
    Payments,
    Carts,
    Discounts,
    DeliveryZones,
    PricingTiers,
    // Quotations and contracts
    QuoteRequests,
    Quotations,
    QuotationVersions,
    SiteInspections,
    Inquiries,
    Contracts,
    // Projects
    Projects,
    ProjectCategories,
    // Contractors and trade
    TradeAccounts,
    ContractorApplications,
    Contractors,
    ProjectAssignments,
    SubcontractOpportunities,
    // Customers
    Customers,
    // Media
    Media,
    PrivateDocuments,
    // Settings
    Users,
    Notifications,
    AuditLogs,
    RateLimits,
  ],
  globals,
  endpoints,
  editor: lexicalEditor(),
  localization: {
    locales: [
      { label: 'English', code: 'en' },
      { label: 'Sinhala', code: 'si' },
      { label: 'Tamil', code: 'ta' },
    ],
    defaultLocale: 'en',
    fallback: true,
  },
  secret: process.env.PAYLOAD_SECRET || '',
  cors: [serverURL],
  csrf: [serverURL],
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
      max: process.env.DATABASE_POOL_MAX ? Number(process.env.DATABASE_POOL_MAX) : undefined,
    },
    migrationDir: path.resolve(dirname, 'migrations'),
    // Schema changes in production go through migrations only.
    push: false,
  }),
  email: emailAdapter(),
  sharp,
  graphQL: { disable: true },
  upload: { limits: { fileSize: 50 * 1024 * 1024 } },
  plugins: [
    seoPlugin({
      collections: ['pages', 'posts', 'services', 'projects', 'products', 'categories'],
      globals: ['homepage'],
      uploadsCollection: 'media',
      tabbedUI: false,
      generateTitle: ({ doc }) => (doc as { title?: string })?.title ?? '',
      generateDescription: ({ doc }) => {
        const d = doc as { summary?: string; shortDescription?: string; excerpt?: string; description?: string }
        return d?.summary ?? d?.shortDescription ?? d?.excerpt ?? (typeof d?.description === 'string' ? d.description : '') ?? ''
      },
      generateURL: ({ doc, collectionSlug }) => {
        const slug = (doc as { slug?: string })?.slug ?? ''
        const base: Record<string, string> = { posts: '/blog/', services: '/services/', projects: '/projects/', products: '/products/', categories: '/products/category/' }
        return `${serverURL}${base[collectionSlug ?? ''] ?? '/'}${slug}`
      },
    }),
    redirectsPlugin({
      collections: ['pages', 'posts', 'services', 'projects', 'products'],
      overrides: {
        admin: { group: 'Settings' },
        access: { read: () => true, create: roles(...CONTENT), update: roles(...CONTENT), delete: roles(...CONTENT) },
        hooks: revalidateCollection('redirects'),
      },
      redirectTypes: ['301', '302'],
    }),
    searchPlugin({
      collections: ['products', 'services', 'projects', 'posts'],
      defaultPriorities: { products: 10, services: 20, projects: 30, posts: 40 },
      beforeSync: searchBeforeSync,
      searchOverrides: {
        admin: { group: 'Settings' },
        access: { read: () => true, create: () => false, update: () => false, delete: () => false },
        fields: ({ defaultFields }) => [
          ...defaultFields,
          { name: 'slug', type: 'text', index: true },
          { name: 'excerpt', type: 'textarea' },
          { name: 'url', type: 'text' },
          { name: 'imageUrl', type: 'text' },
          { name: 'kind', type: 'text', index: true },
          { name: 'keywords', type: 'textarea' },
        ],
      },
    }),
    ...storagePlugins,
  ],
})
