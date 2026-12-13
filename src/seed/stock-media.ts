/**
 * Replace the generated placeholder images with curated, licence-free (CC0)
 * photography and create a cinematic hero background video from it.
 *
 *   pnpm media:stock
 *
 * - Images come from `stock-manifest.json`: CC0 / public-domain photographs
 *   found via Openverse, hand-picked for relevance (no people, no logos).
 *   CC0 needs no attribution; the creator and source are still recorded in each
 *   media item's "credit" field.
 * - The hero video is generated locally with ffmpeg (slow pans + cross-fades over
 *   the manifest's `videoFrames`). Without ffmpeg on PATH (or FFMPEG_PATH) the
 *   video step is skipped and the hero keeps its image.
 * - Only media flagged `isPlaceholder` is replaced; your own uploads are never touched.
 * - Stock images are illustrative. They must not be presented as Intervora's own
 *   completed work – replace the demo projects' imagery with real project photos.
 * - Safe to re-run: replaced items are skipped; the video is only added once.
 */
import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import sharp from 'sharp'
import { spawn } from 'node:child_process'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

import type { Media } from '@/payload-types'
import { execute, sql } from '@/lib/db/sql'
import { flushSiteCache } from './flush'
import manifest from './stock-manifest.json'

type Entry = { url: string; source: string; creator: string | null; license: string; title: string | null }
const IMAGES = manifest.images as Record<string, Entry>
const FRAMES = manifest.videoFrames as Entry[]
const PRODUCT_IMAGES = (manifest as { productImages?: Record<string, Entry> }).productImages ?? {}

async function download(url: string): Promise<Buffer> {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(120_000), headers: { 'user-agent': 'intervora-seed/1.0' } })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return Buffer.from(await res.arrayBuffer())
    } catch (err) {
      if (attempt >= 3) throw new Error(`Download failed (${url}): ${err instanceof Error ? err.message : err}`)
      await new Promise((r) => setTimeout(r, 1500 * attempt))
    }
  }
}

const credit = (e: Entry) => `${e.creator ? `Photo by ${e.creator}` : 'Photo'} – ${e.license.toUpperCase()} via Openverse (${e.source}). Illustrative stock image; replace with your own photography.`
const baseName = (filename?: string | null) => (filename ?? '').replace(/\.[^.]+$/, '').replace(/-\d+$/, '')

async function replacePhotos(payload: Payload) {
  const { docs } = await payload.find({ collection: 'media', where: { isPlaceholder: { equals: true } }, limit: 200, depth: 0, overrideAccess: true })
  let replaced = 0
  for (const doc of docs as Media[]) {
    const key = baseName(doc.filename)
    const entry = IMAGES[key]
    if (!entry) continue
    // Normalise to a high-quality JPEG (Payload then derives its WebP sizes).
    const data = await sharp(await download(entry.url)).rotate().jpeg({ quality: 88, mozjpeg: true }).toBuffer()
    const updated = (await payload.update({
      collection: 'media',
      id: doc.id,
      data: { alt: doc.alt?.replace(/^Placeholder – /, '') ?? entry.title ?? key, isPlaceholder: false, credit: credit(entry) } as never,
      file: { data, mimetype: 'image/jpeg', name: `${key}.jpg`, size: data.length },
      overrideAccess: true,
      context: { disableRevalidate: true },
    })) as Media
    // The search index keeps its own copy of each result's image URL.
    const newUrl = updated.sizes?.card?.url ?? updated.url
    if (newUrl) await execute(payload, sql`UPDATE search SET image_url = ${newUrl} WHERE image_url LIKE ${`%/api/media/file/${key}%`}`)
    replaced++
    payload.logger.info(`✓ ${key} ← ${entry.title ?? entry.source}`)
  }
  return replaced
}

function run(cmd: string, args: string[]) {
  return new Promise<void>((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ['ignore', 'ignore', 'pipe'] })
    let err = ''
    p.stderr.on('data', (d) => (err = (err + d).slice(-4000)))
    p.on('error', reject)
    p.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}: ${err}`))))
  })
}

/** Ken Burns style video: each frame slowly zooms/pans, joined with cross-fades. */
async function buildHeroVideo(payload: Payload): Promise<Buffer | null> {
  const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg'
  try {
    await run(ffmpeg, ['-version'])
  } catch {
    payload.logger.warn('ffmpeg not found – skipping hero video (install ffmpeg or set FFMPEG_PATH).')
    return null
  }
  const tmp = await mkdtemp(path.join(os.tmpdir(), 'intervora-video-'))
  try {
    // 720p with a bitrate cap keeps the file around 4–5 MB; it sits behind a
    // dark overlay, so higher resolution would cost bandwidth without visible gain.
    const W = 1280, H = 720, FPS = 25, SEC = 5, FADE = 1
    const inputs: string[] = []
    for (const [i, f] of FRAMES.entries()) {
      // Pre-crop to 16:9 with headroom for the zoom.
      const img = await sharp(await download(f.url)).rotate().resize(Math.round(W * 1.2), Math.round(H * 1.2), { fit: 'cover' }).jpeg({ quality: 92 }).toBuffer()
      const file = path.join(tmp, `f${i}.jpg`)
      await writeFile(file, img)
      // A single still per input: zoompan itself emits SEC*FPS frames from it.
      inputs.push('-i', file)
    }
    const frames = SEC * FPS
    // Motion is a pure function of the output frame number (`on`), so it is
    // evenly paced, and kept gentle: an 8% zoom or pan over five seconds.
    const t = `(on/${frames - 1})`
    const moves = [
      `z='1+0.08*${t}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'`, // slow push in
      `z='1.08-0.08*${t}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'`, // slow pull out
      `z='1.08':x='(iw-iw/zoom)*${t}':y='ih/2-(ih/zoom/2)'`, // pan right
      `z='1.08':x='(iw-iw/zoom)*(1-${t})':y='ih/2-(ih/zoom/2)'`, // pan left
    ]
    const UP = 4
    const parts = FRAMES.map((_, i) => `[${i}:v]scale=${Math.round(W * 1.2) * UP}:-2:flags=lanczos,zoompan=${moves[i % moves.length]}:d=${frames}:s=${W}x${H}:fps=${FPS},setsar=1,format=yuv420p[v${i}]`)
    let last = 'v0'
    for (let i = 1; i < FRAMES.length; i++) {
      const offset = i * (SEC - FADE)
      parts.push(`[${last}][v${i}]xfade=transition=fade:duration=${FADE}:offset=${offset}[x${i}]`)
      last = `x${i}`
    }
    const out = path.join(tmp, 'hero.mp4')
    await run(ffmpeg, ['-y', ...inputs, '-filter_complex', parts.join(';'), '-map', `[${last}]`, '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '30', '-maxrate', '1400k', '-bufsize', '2800k', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out])
    return await readFile(out)
  } finally {
    await rm(tmp, { recursive: true, force: true })
  }
}

async function addHeroVideo(payload: Payload) {
  const homepage = (await payload.findGlobal({ slug: 'homepage', depth: 0, overrideAccess: true })) as { layout?: Record<string, unknown>[] }
  const layout = homepage.layout ?? []
  const heroIndex = layout.findIndex((b) => b.blockType === 'hero')
  if (heroIndex < 0) return false
  const existing = layout[heroIndex].video
  if (layout[heroIndex].mediaType === 'video' && existing) {
    if (!process.argv.includes('--rebuild-video')) {
      payload.logger.info('Homepage hero already has a video – skipped (use --rebuild-video to regenerate).')
      return false
    }
  }
  payload.logger.info('Rendering hero video with ffmpeg (about a minute)…')
  const data = await buildHeroVideo(payload)
  if (!data) return false
  const media = await payload.create({
    collection: 'media',
    data: { alt: 'Slow-moving sequence of interior spaces', credit: 'Generated from CC0 photographs (see stock-manifest.json)' } as never,
    file: { data, mimetype: 'video/mp4', name: 'hero-background.mp4', size: data.length },
    overrideAccess: true,
    context: { disableRevalidate: true },
  })
  layout[heroIndex] = { ...layout[heroIndex], mediaType: 'video', video: media.id }
  await payload.updateGlobal({ slug: 'homepage', data: { layout, _status: 'published' } as never, overrideAccess: true, context: { disableRevalidate: true } })
  const previousId = typeof existing === 'object' && existing ? (existing as { id: number }).id : existing
  if (previousId && previousId !== media.id) await payload.delete({ collection: 'media', id: previousId as number, overrideAccess: true }).catch(() => undefined)
  payload.logger.info(`✓ Hero video added (${(data.length / 1024 / 1024).toFixed(1)} MB). The hero image stays as poster and reduced-motion fallback.`)
  return true
}

/** Gives individual products their own lead photo so listings do not repeat images. */
async function addProductImages(payload: Payload) {
  let added = 0
  for (const [sku, entry] of Object.entries(PRODUCT_IMAGES)) {
    const { docs } = await payload.find({ collection: 'products', where: { sku: { equals: sku } }, limit: 1, depth: 0, overrideAccess: true, draft: false })
    const product = docs[0]
    if (!product) continue
    const name = `product-${sku.toLowerCase()}`
    const exists = await payload.count({ collection: 'media', where: { filename: { like: name } }, overrideAccess: true })
    if (exists.totalDocs) continue
    const data = await sharp(await download(entry.url)).rotate().jpeg({ quality: 88, mozjpeg: true }).toBuffer()
    const media = await payload.create({
      collection: 'media',
      data: { alt: `${product.title}`, credit: credit(entry) } as never,
      file: { data, mimetype: 'image/jpeg', name: `${name}.jpg`, size: data.length },
      overrideAccess: true,
      context: { disableRevalidate: true },
    })
    const current = (product.images ?? []).map((i) => (typeof i === 'object' ? i.id : i))
    await payload.update({ collection: 'products', id: product.id, data: { images: [media.id, ...current], _status: 'published' } as never, overrideAccess: true, context: { disableRevalidate: true } })
    const card = (media as Media).sizes?.card?.url ?? (media as Media).url
    if (card) await execute(payload, sql`UPDATE search SET image_url = ${card} WHERE id IN (SELECT parent_id FROM search_rels WHERE products_id = ${product.id})`)
    added++
    payload.logger.info(`✓ ${sku} has its own photo`)
  }
  return added
}

async function main() {
  const payload = await getPayload({ config })
  const replaced = await replacePhotos(payload)
  const productPhotos = await addProductImages(payload)
  const video = await addHeroVideo(payload)
  payload.logger.info(`Done: ${replaced} placeholder images replaced, ${productPhotos} product photos added${video ? ', hero video added' : ''}.`)
  await flushSiteCache(payload)
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err instanceof Error ? err.message : err)
    process.exit(1)
  })
