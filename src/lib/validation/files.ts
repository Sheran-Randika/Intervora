/**
 * Upload validation by magic bytes – the declared MIME type and file extension
 * are never trusted on their own.
 */

export const MAX_UPLOAD_BYTES = 15 * 1024 * 1024 // 15 MB per file
export const MAX_UPLOAD_FILES = 10

export type AllowedKind = 'jpeg' | 'png' | 'webp' | 'pdf' | 'heic' | 'docx' | 'xlsx' | 'dwg'

const SIGNATURES: { kind: AllowedKind; mime: string; test: (b: Uint8Array) => boolean }[] = [
  { kind: 'jpeg', mime: 'image/jpeg', test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { kind: 'png', mime: 'image/png', test: (b) => [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((v, i) => b[i] === v) },
  {
    kind: 'webp',
    mime: 'image/webp',
    test: (b) => ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 12) === 'WEBP',
  },
  { kind: 'pdf', mime: 'application/pdf', test: (b) => ascii(b, 0, 5) === '%PDF-' },
  {
    kind: 'heic',
    mime: 'image/heic',
    test: (b) => ascii(b, 4, 8) === 'ftyp' && ['heic', 'heix', 'mif1', 'msf1', 'hevc'].includes(ascii(b, 8, 12)),
  },
  { kind: 'dwg', mime: 'application/acad', test: (b) => ascii(b, 0, 4) === 'AC10' },
]

const ZIP = (b: Uint8Array) => b[0] === 0x50 && b[1] === 0x4b && b[2] === 0x03 && b[3] === 0x04

function ascii(b: Uint8Array, start: number, end: number) {
  return String.fromCharCode(...b.slice(start, end))
}

export function sniffFile(bytes: Uint8Array, filename: string): { kind: AllowedKind; mime: string } | null {
  for (const s of SIGNATURES) if (s.test(bytes)) return { kind: s.kind, mime: s.mime }
  // Office Open XML files are ZIP containers – accept only with the matching extension.
  if (ZIP(bytes)) {
    const lower = filename.toLowerCase()
    if (lower.endsWith('.docx'))
      return { kind: 'docx', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }
    if (lower.endsWith('.xlsx'))
      return { kind: 'xlsx', mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }
  }
  return null
}

export const IMAGE_KINDS: AllowedKind[] = ['jpeg', 'png', 'webp', 'heic']
export const DOCUMENT_KINDS: AllowedKind[] = ['jpeg', 'png', 'webp', 'heic', 'pdf', 'docx', 'xlsx', 'dwg']

export type ValidatedFile = { name: string; mime: string; size: number; data: Buffer; kind: AllowedKind }

export async function validateUpload(
  file: File,
  allowed: AllowedKind[] = DOCUMENT_KINDS,
  maxBytes = MAX_UPLOAD_BYTES,
): Promise<ValidatedFile> {
  if (file.size === 0) throw new Error(`"${file.name}" is empty.`)
  if (file.size > maxBytes) throw new Error(`"${file.name}" is larger than ${Math.round(maxBytes / 1024 / 1024)} MB.`)
  const data = Buffer.from(await file.arrayBuffer())
  const sniffed = sniffFile(data.subarray(0, 16), file.name)
  if (!sniffed || !allowed.includes(sniffed.kind)) {
    throw new Error(`"${file.name}" is not an accepted file type.`)
  }
  return { name: sanitiseFilename(file.name), mime: sniffed.mime, size: file.size, data, kind: sniffed.kind }
}

export function sanitiseFilename(name: string): string {
  const base = name.split(/[\\/]/).pop() ?? 'file'
  return base.replace(/[^\w.\- ]+/g, '_').replace(/\s+/g, '-').slice(0, 120) || 'file'
}
