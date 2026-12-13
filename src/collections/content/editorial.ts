import { slugField, type CollectionConfig, type PayloadRequest } from 'payload'

import { anyone, CATALOGUE, CONTENT, PROJECTS, publishedOr, roles, whereOr } from '@/access'
import { pageBlocks } from '@/blocks'
import { districtOptions } from '@/lib/localisation/sri-lanka'
import { demoField, featuredField, sortOrderField } from '@/fields'
import { revalidateCollection } from '@/hooks/revalidate'

const versions = { drafts: { autosave: { interval: 800 }, schedulePublish: true }, maxPerDoc: 30 }

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    preview: (doc) => `${process.env.NEXT_PUBLIC_SERVER_URL}/next/preview?collection=pages&slug=${doc?.slug ?? ''}`,
  },
  access: {
    read: publishedOr(...CONTENT),
    create: roles(...CONTENT),
    update: roles(...CONTENT),
    delete: roles(...CONTENT),
  },
  versions,
  hooks: revalidateCollection('pages', (doc) => (doc.slug === 'home' ? '/' : `/${doc.slug}`)),
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    slugField({ useAsSlug: 'title' }),
    { name: 'layout', type: 'blocks', blocks: pageBlocks, localized: true },
    demoField,
  ],
}

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    group: 'Products and inventory',
    useAsTitle: 'title',
    defaultColumns: ['title', 'parent', 'kind', 'sortOrder'],
  },
  access: {
    read: anyone,
    create: roles(...CATALOGUE),
    update: roles(...CATALOGUE),
    delete: roles('inventory-manager'),
  },
  hooks: revalidateCollection('categories', (doc) => `/products/category/${doc.slug}`),
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    slugField({ useAsSlug: 'title' }),
    {
      name: 'parent',
      type: 'relationship',
      relationTo: 'categories',
      index: true,
      filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
      validate: async (value: unknown, { id, req }: { id?: string | number; req: PayloadRequest }) => {
        // Prevent cycles: walk up the tree from the proposed parent.
        let current = value as number | { id: number } | null | undefined
        let depth = 0
        while (current && depth < 10) {
          const cid = typeof current === 'object' ? current.id : current
          if (id !== undefined && String(cid) === String(id)) return 'A category cannot be its own ancestor'
          const parent = await req.payload.findByID({ collection: 'categories', id: cid, depth: 0, overrideAccess: true }).catch(() => null)
          current = parent?.parent
          depth++
        }
        return true
      },
    },
    {
      name: 'kind',
      type: 'select',
      defaultValue: 'both',
      options: [
        { label: 'Products and services', value: 'both' },
        { label: 'Products only', value: 'products' },
        { label: 'Services only', value: 'services' },
      ],
    },
    { name: 'description', type: 'textarea', localized: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'showInMegaMenu', type: 'checkbox', defaultValue: true },
    sortOrderField,
    demoField,
  ],
}

export const Brands: CollectionConfig = {
  slug: 'brands',
  admin: { group: 'Products and inventory', useAsTitle: 'name' },
  access: { read: anyone, create: roles(...CATALOGUE), update: roles(...CATALOGUE), delete: roles('inventory-manager') },
  hooks: revalidateCollection('brands'),
  fields: [
    { name: 'name', type: 'text', required: true },
    slugField({ useAsSlug: 'name' }),
    { name: 'logo', type: 'upload', relationTo: 'media' },
    { name: 'website', type: 'text' },
    {
      name: 'relationship',
      type: 'select',
      defaultValue: 'supplied',
      options: [
        { label: 'Brand we supply (no claim of authorisation)', value: 'supplied' },
        { label: 'Authorised dealer – VERIFIED by owner', value: 'authorised' },
      ],
      admin: { description: 'Choose "Authorised" only with written confirmation from the manufacturer.' },
    },
    demoField,
  ],
}

export const Tags: CollectionConfig = {
  slug: 'tags',
  admin: { group: 'Content', useAsTitle: 'title' },
  access: { read: anyone, create: roles(...CONTENT), update: roles(...CONTENT), delete: roles(...CONTENT) },
  fields: [{ name: 'title', type: 'text', required: true, localized: true }, slugField({ useAsSlug: 'title' })],
}

export const FAQs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'FAQ', plural: 'FAQs' },
  admin: { group: 'Content', useAsTitle: 'question', defaultColumns: ['question', 'topic', 'sortOrder'] },
  access: { read: anyone, create: roles(...CONTENT), update: roles(...CONTENT), delete: roles(...CONTENT) },
  hooks: revalidateCollection('faqs'),
  fields: [
    { name: 'question', type: 'text', required: true, localized: true },
    { name: 'answer', type: 'richText', required: true, localized: true },
    {
      name: 'topic',
      type: 'select',
      index: true,
      options: [
        { label: 'General', value: 'general' },
        { label: 'Ordering & delivery', value: 'ordering' },
        { label: 'Installation', value: 'installation' },
        { label: 'Quotations', value: 'quotations' },
        { label: 'Trade', value: 'trade' },
        { label: 'Payments', value: 'payments' },
      ],
    },
    { name: 'services', type: 'relationship', relationTo: 'services', hasMany: true },
    sortOrderField,
    demoField,
  ],
}

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: { group: 'Content', useAsTitle: 'authorName', defaultColumns: ['authorName', 'approved', 'project'] },
  access: {
    // Public visitors only see approved testimonials with recorded consent.
    read: whereOr({ and: [{ approved: { equals: true } }, { consentRecorded: { equals: true } }] }, ...CONTENT),
    create: roles(...CONTENT),
    update: roles(...CONTENT),
    delete: roles(...CONTENT),
  },
  hooks: revalidateCollection('testimonials'),
  fields: [
    { name: 'quote', type: 'textarea', required: true, localized: true },
    { name: 'authorName', type: 'text', required: true },
    { name: 'authorRole', type: 'text', admin: { description: 'e.g. Homeowner, Colombo 05 / Facilities Manager' } },
    { name: 'photo', type: 'upload', relationTo: 'media', admin: { description: 'Only with the person’s permission.' } },
    { name: 'project', type: 'relationship', relationTo: 'projects' },
    {
      name: 'consentRecorded',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'The customer agreed to publication of this testimonial (and photo).' },
    },
    { name: 'approved', type: 'checkbox', defaultValue: false, index: true, admin: { position: 'sidebar' } },
    { name: 'receivedAt', type: 'date', admin: { position: 'sidebar' } },
    demoField,
  ],
}

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'featured', '_status'],
    preview: (doc) => `${process.env.NEXT_PUBLIC_SERVER_URL}/next/preview?collection=services&slug=${doc?.slug ?? ''}`,
  },
  access: { read: publishedOr(...CONTENT, ...PROJECTS), create: roles(...CONTENT), update: roles(...CONTENT), delete: roles(...CONTENT) },
  versions,
  hooks: revalidateCollection('services', (doc) => `/services/${doc.slug}`),
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Overview',
          fields: [
            { name: 'title', type: 'text', required: true, localized: true },
            { name: 'summary', type: 'textarea', required: true, localized: true, maxLength: 300 },
            { name: 'heroImage', type: 'upload', relationTo: 'media', required: true },
            { name: 'introduction', type: 'richText', localized: true },
            {
              name: 'applications',
              type: 'group',
              fields: [
                { name: 'residential', type: 'textarea', localized: true },
                { name: 'commercial', type: 'textarea', localized: true },
              ],
            },
            {
              name: 'benefits',
              type: 'array',
              maxRows: 8,
              fields: [
                { name: 'title', type: 'text', required: true, localized: true },
                { name: 'description', type: 'textarea', localized: true },
              ],
            },
          ],
        },
        {
          label: 'Process',
          fields: [
            {
              name: 'process',
              type: 'array',
              maxRows: 10,
              fields: [
                { name: 'title', type: 'text', required: true, localized: true },
                { name: 'description', type: 'textarea', localized: true },
              ],
            },
          ],
        },
        {
          label: 'Relationships',
          fields: [
            { name: 'category', type: 'relationship', relationTo: 'categories', index: true },
            { name: 'materials', type: 'relationship', relationTo: 'products', hasMany: true, label: 'Available materials' },
            { name: 'relatedProjects', type: 'relationship', relationTo: 'projects', hasMany: true },
            { name: 'faqs', type: 'relationship', relationTo: 'faqs', hasMany: true },
            { name: 'layout', type: 'blocks', blocks: pageBlocks, localized: true, label: 'Additional sections' },
          ],
        },
      ],
    },
    slugField({ useAsSlug: 'title' }),
    { name: 'icon', type: 'text', admin: { position: 'sidebar', description: 'Lucide icon name (optional).' } },
    featuredField,
    sortOrderField,
    demoField,
  ],
}

export const ProjectCategories: CollectionConfig = {
  slug: 'project-categories',
  admin: { group: 'Projects', useAsTitle: 'title' },
  access: { read: anyone, create: roles(...CONTENT, ...PROJECTS), update: roles(...CONTENT, ...PROJECTS), delete: roles(...CONTENT) },
  hooks: revalidateCollection('projects'),
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    slugField({ useAsSlug: 'title' }),
    {
      name: 'group',
      type: 'select',
      defaultValue: 'sector',
      options: [
        { label: 'Sector (residential, office…)', value: 'sector' },
        { label: 'Installation type (ceiling, glass…)', value: 'installation' },
      ],
    },
    sortOrderField,
  ],
}

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    group: 'Projects',
    useAsTitle: 'title',
    defaultColumns: ['title', 'categories', 'district', 'featured', '_status'],
    preview: (doc) => `${process.env.NEXT_PUBLIC_SERVER_URL}/next/preview?collection=projects&slug=${doc?.slug ?? ''}`,
  },
  access: {
    read: publishedOr(...CONTENT, ...PROJECTS),
    create: roles(...CONTENT, ...PROJECTS),
    update: roles(...CONTENT, ...PROJECTS),
    delete: roles(...CONTENT),
  },
  versions,
  hooks: revalidateCollection('projects', (doc) => `/projects/${doc.slug}`),
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Story',
          fields: [
            { name: 'title', type: 'text', required: true, localized: true },
            { name: 'summary', type: 'textarea', localized: true, maxLength: 300 },
            { name: 'coverImage', type: 'upload', relationTo: 'media', required: true },
            { name: 'scope', type: 'richText', localized: true },
            { name: 'challenges', type: 'richText', localized: true },
            { name: 'solutions', type: 'richText', localized: true },
          ],
        },
        {
          label: 'Media',
          fields: [
            {
              name: 'gallery',
              type: 'array',
              maxRows: 40,
              fields: [
                { name: 'image', type: 'upload', relationTo: 'media', required: true },
                { name: 'caption', type: 'text', localized: true },
              ],
            },
            {
              name: 'beforeAfter',
              type: 'array',
              maxRows: 6,
              fields: [
                { name: 'label', type: 'text', localized: true },
                { name: 'before', type: 'upload', relationTo: 'media', required: true },
                { name: 'after', type: 'upload', relationTo: 'media', required: true },
              ],
            },
            { name: 'videos', type: 'upload', relationTo: 'media', hasMany: true },
          ],
        },
        {
          label: 'Details',
          fields: [
            { name: 'categories', type: 'relationship', relationTo: 'project-categories', hasMany: true, index: true },
            { name: 'services', type: 'relationship', relationTo: 'services', hasMany: true },
            { name: 'materialsUsed', type: 'textarea', localized: true },
            { name: 'relatedProducts', type: 'relationship', relationTo: 'products', hasMany: true },
            {
              name: 'location',
              type: 'group',
              admin: { description: 'Shown publicly – city/district only. Never enter a private street address.' },
              fields: [
                { name: 'city', type: 'text' },
                { name: 'district', type: 'select', options: districtOptions, index: true },
                { name: 'showLocation', type: 'checkbox', defaultValue: false, label: 'Client consented to showing the location' },
              ],
            },
            {
              name: 'client',
              type: 'group',
              fields: [
                { name: 'name', type: 'text' },
                { name: 'publicationAuthorised', type: 'checkbox', defaultValue: false, label: 'Client authorised publishing their name' },
              ],
            },
            { name: 'completedAt', type: 'date', index: true },
            {
              name: 'completionStatus',
              type: 'select',
              defaultValue: 'completed',
              options: [
                { label: 'Completed', value: 'completed' },
                { label: 'In progress', value: 'in-progress' },
              ],
            },
          ],
        },
      ],
    },
    slugField({ useAsSlug: 'title' }),
    featuredField,
    demoField,
  ],
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Article', plural: 'Articles' },
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'publishedAt', '_status'],
    preview: (doc) => `${process.env.NEXT_PUBLIC_SERVER_URL}/next/preview?collection=posts&slug=${doc?.slug ?? ''}`,
  },
  access: { read: publishedOr(...CONTENT), create: roles(...CONTENT), update: roles(...CONTENT), delete: roles(...CONTENT) },
  versions,
  hooks: revalidateCollection('posts', (doc) => `/blog/${doc.slug}`),
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'excerpt', type: 'textarea', localized: true, maxLength: 300 },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    { name: 'content', type: 'richText', required: true, localized: true },
    slugField({ useAsSlug: 'title' }),
    {
      name: 'type',
      type: 'select',
      defaultValue: 'inspiration',
      index: true,
      options: [
        { label: 'Design inspiration', value: 'inspiration' },
        { label: 'Installation guide', value: 'guide' },
        { label: 'Product comparison', value: 'comparison' },
        { label: 'Maintenance tips', value: 'maintenance' },
        { label: 'News', value: 'news' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'tags', type: 'relationship', relationTo: 'tags', hasMany: true, admin: { position: 'sidebar' } },
    { name: 'relatedProducts', type: 'relationship', relationTo: 'products', hasMany: true },
    { name: 'authorName', type: 'text', admin: { position: 'sidebar' } },
    { name: 'publishedAt', type: 'date', index: true, admin: { position: 'sidebar' } },
    demoField,
  ],
}
