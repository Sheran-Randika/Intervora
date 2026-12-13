import 'server-only'

import type { Payload } from 'payload'

import { DOCUMENT_KINDS, MAX_UPLOAD_FILES, validateUpload, type AllowedKind } from '@/lib/validation/files'

type Category = 'site-photo' | 'drawing' | 'boq' | 'requirement' | 'tender' | 'contractor-document' | 'trade-document' | 'other'

/**
 * Validate (magic bytes, size, count) and store public uploads as private
 * documents. Returns the created document ids. Throws a user-safe message.
 */
export async function storePrivateUploads(
  payload: Payload,
  files: File[],
  opts: { category: Category | ((kind: AllowedKind) => Category); ownerCustomer?: number | null; uploadedByEmail?: string; allowed?: AllowedKind[] },
): Promise<number[]> {
  const real = files.filter((f) => f && typeof f === 'object' && f.size > 0)
  if (real.length > MAX_UPLOAD_FILES) throw new Error(`You can upload up to ${MAX_UPLOAD_FILES} files.`)
  const validated = await Promise.all(real.map((f) => validateUpload(f, opts.allowed ?? DOCUMENT_KINDS)))
  const ids: number[] = []
  for (const v of validated) {
    const doc = await payload.create({
      collection: 'private-documents',
      data: {
        category: typeof opts.category === 'function' ? opts.category(v.kind) : opts.category,
        ownerCustomer: opts.ownerCustomer ?? undefined,
        uploadedByEmail: opts.uploadedByEmail,
      },
      file: { data: v.data, mimetype: v.mime, name: v.name, size: v.size },
      overrideAccess: true,
    })
    ids.push(doc.id)
  }
  return ids
}

export function filesFrom(formData: FormData, key = 'files'): File[] {
  return formData.getAll(key).filter((f): f is File => typeof f === 'object' && f !== null && 'arrayBuffer' in f)
}
