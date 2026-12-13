import type { CollectionConfig } from 'payload'

import { anyone, CATALOGUE, CONTENT, PROJECTS, roles } from '@/access'
import { relativeFileUrls } from '@/hooks/relative-media-url'
import { localUploadDir } from '@/lib/storage/local'

/** Public media: photography, product images, videos, logos. */
export const Media: CollectionConfig = {
  slug: 'media',
  admin: { group: 'Media', defaultColumns: ['filename', 'alt', 'mimeType', 'updatedAt'] },
  access: {
    read: anyone,
    create: roles(...CONTENT, ...CATALOGUE, ...PROJECTS),
    update: roles(...CONTENT, ...CATALOGUE, ...PROJECTS),
    delete: roles(...CONTENT),
  },
  hooks: { afterRead: [relativeFileUrls] },
  upload: {
    staticDir: localUploadDir('media'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml', 'video/mp4', 'video/webm', 'application/pdf'],
    // Images are re-encoded by sharp; the original is kept for downloads/zoom.
    formatOptions: { format: 'webp', options: { quality: 82 } },
    imageSizes: [
      { name: 'thumbnail', width: 400, height: 400, position: 'centre' },
      { name: 'card', width: 900 },
      { name: 'tablet', width: 1400 },
      { name: 'desktop', width: 2400 },
      { name: 'og', width: 1200, height: 630, position: 'centre' },
    ],
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    filesRequiredOnCreate: true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      localized: true,
      admin: { description: 'Describe the image for screen-reader users and SEO. Use "" only for decorative images.' },
    },
    { name: 'caption', type: 'text', localized: true },
    {
      name: 'credit',
      type: 'text',
      admin: { description: 'Photographer / licence. Only upload images the business owns or is licensed to use.' },
    },
    {
      name: 'isPlaceholder',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Generated placeholder – replace before launch.' },
    },
  ],
}
