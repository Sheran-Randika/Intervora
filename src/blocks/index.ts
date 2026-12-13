import type { Block, Field } from 'payload'

/**
 * Page-builder blocks. Each block's `slug` maps to a renderer in
 * src/components/blocks/RenderBlocks.tsx.
 */

const heading: Field[] = [
  { name: 'eyebrow', type: 'text', localized: true },
  { name: 'heading', type: 'text', localized: true },
  { name: 'intro', type: 'textarea', localized: true },
]

const link = (name: string, label?: string): Field => ({
  name,
  label: label ?? name,
  type: 'group',
  fields: [
    { name: 'label', type: 'text', localized: true },
    { name: 'href', type: 'text', admin: { description: 'Internal path (/products) or full URL.' } },
  ],
})

const theme: Field = {
  name: 'theme',
  type: 'select',
  defaultValue: 'light',
  options: [
    { label: 'Ivory', value: 'light' },
    { label: 'White', value: 'white' },
    { label: 'Charcoal', value: 'dark' },
  ],
}

export const HeroBlock: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  fields: [
    { name: 'eyebrow', type: 'text', localized: true },
    { name: 'heading', type: 'text', required: true, localized: true },
    { name: 'subheading', type: 'textarea', localized: true },
    {
      name: 'mediaType',
      type: 'radio',
      defaultValue: 'image',
      options: [
        { label: 'Image', value: 'image' },
        { label: 'Video', value: 'video' },
      ],
    },
    { name: 'image', type: 'upload', relationTo: 'media', required: true, admin: { description: 'Also the video poster. 16:9, min 2400px wide.' } },
    { name: 'mobileImage', type: 'upload', relationTo: 'media', admin: { description: 'Optional 4:5 crop for phones.' } },
    { name: 'video', type: 'upload', relationTo: 'media', admin: { condition: (_, s) => s?.mediaType === 'video' } },
    { name: 'mobileVideo', type: 'upload', relationTo: 'media', admin: { condition: (_, s) => s?.mediaType === 'video' } },
    link('primaryCta', 'Primary call to action'),
    link('secondaryCta', 'Secondary call to action'),
    link('tertiaryCta', 'Additional action'),
    {
      name: 'height',
      type: 'select',
      defaultValue: 'full',
      options: [
        { label: 'Full screen', value: 'full' },
        { label: 'Large', value: 'large' },
        { label: 'Medium', value: 'medium' },
      ],
    },
  ],
}

export const RichTextBlock: Block = {
  slug: 'richText',
  interfaceName: 'RichTextBlock',
  fields: [
    { name: 'content', type: 'richText', required: true, localized: true },
    {
      name: 'width',
      type: 'select',
      defaultValue: 'narrow',
      options: [
        { label: 'Narrow (reading)', value: 'narrow' },
        { label: 'Wide', value: 'wide' },
      ],
    },
    theme,
  ],
}

export const ImageGalleryBlock: Block = {
  slug: 'imageGallery',
  interfaceName: 'ImageGalleryBlock',
  fields: [
    ...heading,
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'grid',
      options: [
        { label: 'Grid', value: 'grid' },
        { label: 'Masonry', value: 'masonry' },
        { label: 'Editorial (large + small)', value: 'editorial' },
      ],
    },
    {
      name: 'images',
      type: 'array',
      minRows: 1,
      maxRows: 24,
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'caption', type: 'text', localized: true },
      ],
    },
  ],
}

export const VideoBlock: Block = {
  slug: 'video',
  interfaceName: 'VideoBlock',
  fields: [
    ...heading,
    { name: 'video', type: 'upload', relationTo: 'media' },
    { name: 'youtubeId', type: 'text', admin: { description: 'Alternatively, a YouTube video ID (loaded only after the user clicks play).' } },
    { name: 'poster', type: 'upload', relationTo: 'media', required: true },
  ],
}

export const ServicesGridBlock: Block = {
  slug: 'servicesGrid',
  interfaceName: 'ServicesGridBlock',
  fields: [
    ...heading,
    { name: 'services', type: 'relationship', relationTo: 'services', hasMany: true, admin: { description: 'Leave empty to show all featured services.' } },
    link('cta', 'Link'),
    theme,
  ],
}

export const ProductGridBlock: Block = {
  slug: 'productGrid',
  interfaceName: 'ProductGridBlock',
  fields: [
    ...heading,
    {
      name: 'source',
      type: 'select',
      defaultValue: 'featured',
      options: [
        { label: 'Featured products', value: 'featured' },
        { label: 'From a category', value: 'category' },
        { label: 'Hand-picked', value: 'manual' },
      ],
    },
    { name: 'category', type: 'relationship', relationTo: 'categories', admin: { condition: (_, s) => s?.source === 'category' } },
    { name: 'products', type: 'relationship', relationTo: 'products', hasMany: true, admin: { condition: (_, s) => s?.source === 'manual' } },
    { name: 'limit', type: 'number', defaultValue: 8, min: 1, max: 24 },
    link('cta', 'Link'),
  ],
}

export const ProjectShowcaseBlock: Block = {
  slug: 'projectShowcase',
  interfaceName: 'ProjectShowcaseBlock',
  fields: [
    ...heading,
    { name: 'projects', type: 'relationship', relationTo: 'projects', hasMany: true, admin: { description: 'Leave empty to show featured projects.' } },
    { name: 'limit', type: 'number', defaultValue: 6, min: 1, max: 12 },
    link('cta', 'Link'),
    theme,
  ],
}

export const BeforeAfterBlock: Block = {
  slug: 'beforeAfter',
  interfaceName: 'BeforeAfterBlock',
  fields: [
    ...heading,
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      fields: [
        { name: 'title', type: 'text', localized: true },
        { name: 'before', type: 'upload', relationTo: 'media', required: true },
        { name: 'after', type: 'upload', relationTo: 'media', required: true },
        { name: 'project', type: 'relationship', relationTo: 'projects' },
      ],
    },
  ],
}

export const TestimonialsBlock: Block = {
  slug: 'testimonials',
  interfaceName: 'TestimonialsBlock',
  fields: [
    ...heading,
    { name: 'testimonials', type: 'relationship', relationTo: 'testimonials', hasMany: true, admin: { description: 'Only approved testimonials are displayed.' } },
    theme,
  ],
}

export const FAQBlock: Block = {
  slug: 'faq',
  interfaceName: 'FAQBlock',
  fields: [...heading, { name: 'faqs', type: 'relationship', relationTo: 'faqs', hasMany: true, required: true }],
}

export const StatisticsBlock: Block = {
  slug: 'statistics',
  interfaceName: 'StatisticsBlock',
  admin: { custom: { note: 'Only publish figures the business can substantiate.' } },
  fields: [
    ...heading,
    {
      name: 'stats',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      admin: { description: 'Only enter verified figures. Nothing is shown by default.' },
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', required: true, localized: true },
      ],
    },
    theme,
  ],
}

export const CTABannerBlock: Block = {
  slug: 'ctaBanner',
  interfaceName: 'CTABannerBlock',
  fields: [
    { name: 'heading', type: 'text', required: true, localized: true },
    { name: 'body', type: 'textarea', localized: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    link('primaryCta', 'Primary action'),
    link('secondaryCta', 'Secondary action'),
    theme,
  ],
}

export const ProcessTimelineBlock: Block = {
  slug: 'processTimeline',
  interfaceName: 'ProcessTimelineBlock',
  fields: [
    ...heading,
    {
      name: 'steps',
      type: 'array',
      minRows: 2,
      maxRows: 10,
      fields: [
        { name: 'title', type: 'text', required: true, localized: true },
        { name: 'description', type: 'textarea', localized: true },
      ],
    },
    theme,
  ],
}

export const ContactFormBlock: Block = {
  slug: 'contactForm',
  interfaceName: 'ContactFormBlock',
  fields: [
    ...heading,
    {
      name: 'inquiryType',
      type: 'select',
      defaultValue: 'general',
      options: [
        { label: 'General enquiry', value: 'general' },
        { label: 'Product enquiry', value: 'product' },
        { label: 'Service enquiry', value: 'service' },
        { label: 'Bulk pricing', value: 'bulk-pricing' },
      ],
    },
    { name: 'showContactDetails', type: 'checkbox', defaultValue: true },
  ],
}

export const MaterialCalculatorBlock: Block = {
  slug: 'materialCalculator',
  interfaceName: 'MaterialCalculatorBlock',
  fields: [
    ...heading,
    {
      name: 'calculator',
      type: 'select',
      required: true,
      defaultValue: 'all',
      options: [
        { label: 'All calculators (links)', value: 'all' },
        { label: 'Ceiling panels', value: 'ceiling' },
        { label: '2×2 ceiling tiles', value: 'ceiling-tiles' },
        { label: 'Wall panels', value: 'wall-panels' },
        { label: 'Glass partitions', value: 'partitions' },
      ],
    },
  ],
}

export const BrandLogosBlock: Block = {
  slug: 'brandLogos',
  interfaceName: 'BrandLogosBlock',
  fields: [
    ...heading,
    { name: 'brands', type: 'relationship', relationTo: 'brands', hasMany: true, required: true },
    {
      name: 'disclaimer',
      type: 'text',
      localized: true,
      admin: { description: 'e.g. "Brands we supply". Do not imply authorised dealership unless verified.' },
    },
  ],
}

export const RelatedArticlesBlock: Block = {
  slug: 'relatedArticles',
  interfaceName: 'RelatedArticlesBlock',
  fields: [
    ...heading,
    { name: 'posts', type: 'relationship', relationTo: 'posts', hasMany: true, admin: { description: 'Leave empty to show the latest articles.' } },
    { name: 'limit', type: 'number', defaultValue: 3, min: 1, max: 9 },
  ],
}

export const TrustAttributesBlock: Block = {
  slug: 'trustAttributes',
  interfaceName: 'TrustAttributesBlock',
  admin: { custom: { note: 'Business attributes only – no unverified numbers, certifications or warranties.' } },
  fields: [
    ...heading,
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      fields: [
        { name: 'icon', type: 'select', defaultValue: 'check', options: ['check', 'layers', 'hammer', 'building', 'truck', 'shield', 'ruler', 'handshake'] },
        { name: 'title', type: 'text', required: true, localized: true },
        { name: 'description', type: 'textarea', localized: true },
      ],
    },
  ],
}

export const SolutionTilesBlock: Block = {
  slug: 'solutionTiles',
  interfaceName: 'SolutionTilesBlock',
  fields: [
    ...heading,
    {
      name: 'tiles',
      type: 'array',
      minRows: 1,
      maxRows: 9,
      fields: [
        { name: 'title', type: 'text', required: true, localized: true },
        { name: 'description', type: 'text', localized: true },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },
  ],
}

export const pageBlocks: Block[] = [
  HeroBlock,
  TrustAttributesBlock,
  SolutionTilesBlock,
  RichTextBlock,
  ImageGalleryBlock,
  VideoBlock,
  ServicesGridBlock,
  ProductGridBlock,
  ProjectShowcaseBlock,
  BeforeAfterBlock,
  TestimonialsBlock,
  FAQBlock,
  StatisticsBlock,
  CTABannerBlock,
  ProcessTimelineBlock,
  ContactFormBlock,
  MaterialCalculatorBlock,
  BrandLogosBlock,
  RelatedArticlesBlock,
]
