import type { Access, CollectionConfig, Where } from 'payload'

import { hasRole, isCustomer, isStaff, OPERATIONS } from '@/access'
import { localUploadDir } from '@/lib/storage/local'
import { DOCUMENT_KINDS, MAX_UPLOAD_BYTES } from '@/lib/validation/files'

/**
 * Private files: customer site photos, drawings, BOQs, tender documents,
 * contractor qualifications, generated quotation PDFs.
 *
 * Files are always served through Payload (/api/private-documents/file/…), so
 * the `read` access below runs on every download.
 */
const readAccess: Access = ({ req: { user } }) => {
  if (hasRole(user, ...OPERATIONS)) return true
  if (isStaff(user)) {
    // Other staff roles see only non-sensitive categories.
    return { category: { not_in: ['contractor-document', 'trade-document'] } }
  }
  if (isCustomer(user)) return { ownerCustomer: { equals: user.id } } as Where
  return false
}

export const PrivateDocuments: CollectionConfig = {
  slug: 'private-documents',
  admin: { group: 'Media', defaultColumns: ['filename', 'category', 'ownerCustomer', 'createdAt'] },
  access: {
    read: readAccess,
    // Public uploads are created by server actions after validation (overrideAccess).
    create: ({ req: { user } }) => isStaff(user),
    update: ({ req: { user } }) => hasRole(user, ...OPERATIONS),
    delete: ({ req: { user } }) => hasRole(user, 'super-admin'),
  },
  upload: {
    staticDir: localUploadDir('private-documents'),
    mimeTypes: [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/heic',
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/acad',
    ],
    // Never cache private files publicly.
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'private, no-store')
      headers.set('X-Content-Type-Options', 'nosniff')
      headers.set('Content-Disposition', 'attachment')
      return headers
    },
  },
  hooks: {
    beforeOperation: [
      ({ args, operation }) => {
        if ((operation === 'create' || operation === 'update') && args.req?.file) {
          if (args.req.file.size > MAX_UPLOAD_BYTES) throw new Error('File is too large')
        }
        return args
      },
    ],
  },
  fields: [
    {
      name: 'category',
      type: 'select',
      required: true,
      index: true,
      options: [
        { label: 'Site photo', value: 'site-photo' },
        { label: 'Drawing / floor plan', value: 'drawing' },
        { label: 'BOQ', value: 'boq' },
        { label: 'Requirement document', value: 'requirement' },
        { label: 'Tender document', value: 'tender' },
        { label: 'Contractor document', value: 'contractor-document' },
        { label: 'Trade account document', value: 'trade-document' },
        { label: 'Inspection photo', value: 'inspection-photo' },
        { label: 'Quotation PDF', value: 'quotation-pdf' },
        { label: 'Contract document', value: 'contract' },
        { label: 'Other', value: 'other' },
      ],
    },
    { name: 'ownerCustomer', type: 'relationship', relationTo: 'customers', index: true, admin: { position: 'sidebar' } },
    { name: 'uploadedByEmail', type: 'email', admin: { readOnly: true, position: 'sidebar' } },
    { name: 'notes', type: 'textarea' },
  ],
}

export const ACCEPTED_DOCUMENT_KINDS = DOCUMENT_KINDS
