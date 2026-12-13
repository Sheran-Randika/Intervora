import { createHash } from 'crypto'
import path from 'path'

import type { Adapter } from '@payloadcms/plugin-cloud-storage/types'

/**
 * Minimal Cloudinary storage adapter for @payloadcms/plugin-cloud-storage,
 * using Cloudinary's signed REST API (no SDK).
 *
 * - `visibility: 'public'`  – files are uploaded as normal assets and served
 *   straight from the Cloudinary CDN (res.cloudinary.com).
 * - `visibility: 'private'` – files are uploaded with `type=private`, so they
 *   have no public URL. Payload's file route runs the collection's access
 *   control first; only then does the static handler redirect to a signed
 *   download link that expires after a few minutes.
 *
 * Files keep their Payload filename: `<folder>/<filename>` is the object key
 * (Cloudinary stores images/videos without the extension in the public id).
 */
export type CloudinaryConfig = { cloudName: string; apiKey: string; apiSecret: string }

type ResourceType = 'image' | 'video' | 'raw'

const IMAGE_EXT = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif', 'avif', 'svg', 'bmp', 'tif', 'tiff', 'heic'])
const VIDEO_EXT = new Set(['mp4', 'webm', 'mov', 'm4v', 'ogv'])

/** Resource type from the extension, so upload and download always agree. PDFs and documents are stored as raw files. */
export function resourceTypeFor(filename: string): ResourceType {
  const ext = path.extname(filename).slice(1).toLowerCase()
  if (IMAGE_EXT.has(ext)) return 'image'
  if (VIDEO_EXT.has(ext)) return 'video'
  return 'raw'
}

/** Cloudinary request signature: sorted `k=v` pairs joined with `&`, then the secret, SHA-1. */
export function signParams(params: Record<string, string | number>, apiSecret: string): string {
  const payload = Object.keys(params)
    .filter((k) => params[k] !== '' && params[k] !== undefined)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join('&')
  return createHash('sha1').update(payload + apiSecret).digest('hex')
}

function keyParts(folder: string, filename: string) {
  const rt = resourceTypeFor(filename)
  const ext = path.extname(filename).slice(1).toLowerCase()
  const base = `${folder}/${filename}`
  // Raw files keep their extension in the public id; images and videos do not.
  const publicId = rt === 'raw' ? base : base.slice(0, base.length - (ext.length ? ext.length + 1 : 0))
  return { rt, ext, publicId }
}

async function cloudinaryPost(cfg: CloudinaryConfig, rt: ResourceType, action: 'upload' | 'destroy', fields: Record<string, string | number>, file?: { buffer: Buffer; filename: string; mimeType: string }) {
  const timestamp = Math.floor(Date.now() / 1000)
  const params = { ...fields, timestamp }
  const form = new FormData()
  for (const [k, v] of Object.entries(params)) form.append(k, String(v))
  form.append('api_key', cfg.apiKey)
  form.append('signature', signParams(params, cfg.apiSecret))
  if (file) form.append('file', new Blob([new Uint8Array(file.buffer)], { type: file.mimeType }), file.filename)
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cfg.cloudName}/${rt}/${action}`, { method: 'POST', body: form })
  if (!res.ok) {
    // Cloudinary error bodies contain no secrets; keep the message for debugging.
    const body = await res.text().catch(() => '')
    throw new Error(`Cloudinary ${action} failed (${res.status}): ${body.slice(0, 300)}`)
  }
  return (await res.json()) as Record<string, unknown>
}

export function cloudinaryAdapter(cfg: CloudinaryConfig, opts: { folder: string; visibility: 'public' | 'private' }): Adapter {
  const type = opts.visibility === 'private' ? 'private' : 'upload'

  const publicUrl = (filename: string) => {
    const { rt, ext, publicId } = keyParts(opts.folder, filename)
    return `https://res.cloudinary.com/${cfg.cloudName}/${rt}/upload/${publicId}${rt === 'raw' || !ext ? '' : `.${ext}`}`
  }

  /** Short-lived signed download link for a private asset. */
  const privateDownloadUrl = (filename: string) => {
    const { rt, ext, publicId } = keyParts(opts.folder, filename)
    const params: Record<string, string | number> = {
      public_id: publicId,
      type: 'private',
      expires_at: Math.floor(Date.now() / 1000) + 300,
      attachment: 'true',
      timestamp: Math.floor(Date.now() / 1000),
    }
    if (rt !== 'raw' && ext) params.format = ext
    const qs = new URLSearchParams({ ...Object.fromEntries(Object.entries(params).map(([k, v]) => [k, String(v)])), api_key: cfg.apiKey, signature: signParams(params, cfg.apiSecret) })
    return `https://api.cloudinary.com/v1_1/${cfg.cloudName}/${rt}/download?${qs.toString()}`
  }

  return () => ({
    name: 'cloudinary',
    generateURL: ({ filename }) => (opts.visibility === 'public' ? publicUrl(filename) : ''),
    // Returns nothing: no extra metadata to store. (Returning `data` makes the
    // plugin run a follow-up update that can leave `skipCloudStorage` set on a
    // shared request context, silently skipping later uploads.)
    handleUpload: async ({ file }) => {
      const { rt, publicId } = keyParts(opts.folder, file.filename)
      await cloudinaryPost(cfg, rt, 'upload', { public_id: publicId, type, overwrite: 'true', invalidate: 'true' }, file)
    },
    handleDelete: async ({ filename }) => {
      const { rt, publicId } = keyParts(opts.folder, filename)
      await cloudinaryPost(cfg, rt, 'destroy', { public_id: publicId, type, invalidate: 'true' }).catch(() => undefined)
    },
    // Reached only after Payload's access control for the collection has passed.
    staticHandler: (_req, { params: { filename } }) => {
      const target = opts.visibility === 'public' ? publicUrl(filename) : privateDownloadUrl(filename)
      return new Response(null, { status: 302, headers: { Location: target, 'Cache-Control': 'private, no-store' } })
    },
  })
}
