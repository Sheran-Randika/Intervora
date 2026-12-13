import path from 'node:path'

/**
 * Local upload folder (used only when S3/R2 is not configured). UPLOADS_DIR lets
 * separate databases on one machine (dev, e2e) keep separate files.
 */
export function localUploadDir(collection: 'media' | 'private-documents'): string {
  // turbopackIgnore: a runtime-only path; without it the build tracer copies the whole project into every function.
  return path.resolve(/* turbopackIgnore: true */ process.cwd(), process.env.UPLOADS_DIR || '.', collection)
}
