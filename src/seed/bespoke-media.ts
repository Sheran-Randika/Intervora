/**
 * Upload and link Intervora's bespoke architectural, page, before/after, and
 * product imagery from `src/seed/assets/`, and render the cinematic hero video
 * with ffmpeg when available.
 *
 *   pnpm media:bespoke
 */
import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import sharp from 'sharp'
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

import type { Media } from '@/payload-types'
import { execute, sql } from '@/lib/db/sql'
import { flushSiteCache } from './flush'
import { loadPublicHeroVideo, PUBLIC_HERO_VIDEO_ALT, PUBLIC_HERO_VIDEO_CREDIT } from './video'

const ASSETS_DIR = path.resolve(process.cwd(), 'src/seed/assets')
const CREDIT = 'Bespoke architectural visualisation created for Intervora.'
/** A fresh context per call: Payload and plugins may write to it. */
const ctx = () => ({ disableRevalidate: true })

const CORE_SPECS: Record<string, { existingPrefix: string; alt: string }> = {
  'hero-interior': {
    existingPrefix: 'hero-interior',
    alt: 'Moody contemporary bedroom with backlit vertical fluted wall panels, dark timber flooring and floor-to-ceiling black-framed glass overlooking a rainy forest',
  },
  'ceiling-panels': {
    existingPrefix: 'ceiling-panels',
    alt: 'Linear matte-white and woodgrain UPVC ceiling panels with perimeter trim and recessed warm LED downlights',
  },
  'grid-ceiling': {
    existingPrefix: 'grid-ceiling',
    alt: 'Modern corporate office with 600×600 mm white suspended acoustic tile grid ceiling and flush LED lighting',
  },
  gypsum: {
    existingPrefix: 'gypsum',
    alt: 'Seamless stepped gypsum feature ceiling with warm indirect LED cove lighting and recessed spotlights',
  },
  'wall-panels': {
    existingPrefix: 'wall-panels',
    alt: 'Full-height vertical fluted dark-walnut WPC wall panels with concealed warm LED grazing light',
  },
  louvres: {
    existingPrefix: 'louvres',
    alt: 'Warm teak WPC slatted louvre wall cladding and architectural vertical screen divider',
  },
  acoustic: {
    existingPrefix: 'acoustic',
    alt: 'Executive meeting room treated with bevelled charcoal and stone-grey PET acoustic felt wall panels',
  },
  'glass-partition': {
    existingPrefix: 'glass-partition',
    alt: 'Full-height slim matte-black aluminium-framed glass office partitions and 12 mm frameless glass door',
  },
  'shower-screen': {
    existingPrefix: 'shower-screen',
    alt: 'Custom 10 mm frameless toughened glass walk-in shower enclosure in a minimalist travertine bathroom',
  },
  shopfront: {
    existingPrefix: 'shopfront',
    alt: 'Powder-coated charcoal aluminium commercial shopfront with frameless toughened glass entrance doors',
  },
  hardware: {
    existingPrefix: 'hardware',
    alt: 'Brushed 304 stainless-steel pull handle and patch fitting mounted on a 12 mm clear tempered glass door',
  },
  'office-fitout': {
    existingPrefix: 'office-fitout',
    alt: 'Completed open-plan office fit-out with aluminium-framed glass meeting rooms and modular acoustic ceiling',
  },
  retail: {
    existingPrefix: 'retail',
    alt: 'Completed commercial showroom interior with custom gypsum ceiling, fluted oak walls and travertine display plinths',
  },
  hospitality: {
    existingPrefix: 'hospitality',
    alt: 'Coastal boutique hotel lobby with tiered gypsum cove ceiling, vertical teak WPC louvres and marble floor',
  },
  clinic: {
    existingPrefix: 'clinic',
    alt: 'Modern healthcare clinic reception and corridor with hygienic gypsum partitions and suspended acoustic ceiling',
  },
  home: {
    existingPrefix: 'home',
    alt: 'Contemporary Colombo apartment living room with matte-white UPVC tongue-and-groove panel ceiling',
  },
  before: {
    existingPrefix: 'before',
    alt: 'Apartment living room before ceiling and lighting renovation',
  },
  after: {
    existingPrefix: 'after',
    alt: 'Apartment living room after renovation with linear UPVC cove ceiling and warm recessed downlights',
  },
}

const EXTRA_PAGE_MEDIA: Record<string, { alt: string }> = {
  'hero-interior-mobile': {
    alt: 'Floor-to-ceiling black-framed glass window overlooking a misty rainy forest in a dark contemporary bedroom',
  },
  'about-studio': {
    alt: 'Intervora design consultation table and architectural material library displaying wall panel, ceiling and hardware samples',
  },
  'contractors-banner': {
    alt: 'Commercial office floor plate during architectural ceiling grid and aluminium partition installation',
  },
  'showroom-samples': {
    alt: 'Curated architectural material samples including fluted WPC swatches, UPVC ceiling profile, acoustic felt and brushed steel hardware',
  },
  'boutique-wall': {
    alt: 'Boutique gallery interior featuring a floor-to-ceiling fluted walnut WPC feature wall with travertine flooring',
  },
  'ceiling-measure-guide': {
    alt: 'Architectural material profiles, ceiling trim samples and rolled floor plans on a travertine table',
  },
  'caring-panels-guide': {
    alt: 'Moisture-resistant architectural ceiling and travertine wet-area interior with warm concealed linear lighting',
  },
}

const PRODUCT_MEDIA: Record<
  string,
  {
    existingPrefix?: string
    alt: string
    skus: string[]
  }
> = {
  'product-upvc-200-wht': {
    existingPrefix: 'product-demo-upvc-200-wht',
    alt: 'UPVC Ceiling Panel – Matte White 200 mm interlocking sample profile',
    skus: ['DEMO-UPVC-200-WHT'],
  },
  'product-pvc-250-wd': {
    existingPrefix: 'product-demo-pvc-250-wd',
    alt: 'PVC Ceiling Panel – Woodgrain 250 mm tongue-and-groove ceiling panels',
    skus: ['DEMO-PVC-250-WD'],
  },
  'product-pvc-angle-wht': {
    alt: 'PVC Wall Angle 10 ft – White perimeter ceiling trim profiles',
    skus: ['DEMO-PVC-ANGLE-WHT'],
  },
  'product-mf-595': {
    alt: 'Mineral Fibre Ceiling Tile 595 × 595 mm acoustic micro-perforated tiles',
    skus: ['DEMO-MF-595'],
  },
  'product-gt-603': {
    alt: 'Gypsum Ceiling Tile 603 × 603 mm matte-white vinyl-faced tiles',
    skus: ['DEMO-GT-603'],
  },
  'product-grid-ct-1200': {
    existingPrefix: 'product-demo-grid-ct-1200',
    alt: 'White powder-coated steel suspended ceiling T-bar main tee and cross tee runners',
    skus: ['DEMO-GRID-CT-1200', 'DEMO-GRID-MT-3600'],
  },
  'product-gb-mr-12': {
    alt: 'Architectural gypsum plasterboard sheets stacked for ceiling and partition installation',
    skus: ['DEMO-GB-MR-12', 'DEMO-GB-9'],
  },
  'product-csb-6': {
    alt: 'Calcium Silicate Board 6 mm moisture-resistant ceiling finish detail',
    skus: ['DEMO-CSB-6'],
  },
  'product-wpc-fl-wal': {
    alt: 'Fluted WPC Wall Panel samples in Walnut, Oak and Charcoal finishes',
    skus: ['DEMO-WPC-FL-WAL'],
  },
  'product-pvc-mrb': {
    alt: 'Marble-Effect PVC Wall Sheet stone-veined architectural surface detail',
    skus: ['DEMO-PVC-MRB'],
  },
  'product-wpc-lv-teak': {
    alt: 'WPC Louvre Panel – Teak slatted architectural wall panel profile',
    skus: ['DEMO-WPC-LV-TEAK'],
  },
  'product-ac-felt-600': {
    alt: 'Acoustic Felt Wall Panel 600 × 600 mm bevelled high-density PET panels',
    skus: ['DEMO-AC-FELT-600'],
  },
  'product-hw-ph-600': {
    existingPrefix: 'product-demo-hw-ph-600',
    alt: 'Stainless Steel Pull Handle 600 mm brushed back-to-back tubular door handle',
    skus: ['DEMO-HW-PH-600'],
  },
  'product-hw-fs-hd': {
    existingPrefix: 'product-demo-hw-fs-hd',
    alt: 'Floor Spring – Heavy Duty brushed stainless-steel hardware units',
    skus: ['DEMO-HW-FS-HD'],
  },
  'product-hw-patch': {
    alt: 'Glass Patch Fitting Set brushed stainless-steel glass door patch clamp fitting',
    skus: ['DEMO-HW-PATCH'],
  },
  'product-hw-closer': {
    existingPrefix: 'product-demo-hw-closer',
    alt: 'Architectural brushed stainless-steel door closer and lock mechanism',
    skus: ['DEMO-HW-CLOSER'],
  },
}

async function resolveAssetBuffer(key: string, manifest: Record<string, string>): Promise<Buffer | null> {
  const localAsset = path.join(ASSETS_DIR, `${key}.jpg`)
  const manifestSrc = manifest[key]
  if (manifestSrc && existsSync(manifestSrc)) {
    const raw = await readFile(manifestSrc)
    const jpeg = await sharp(raw).rotate().jpeg({ quality: 90, mozjpeg: true }).toBuffer()
    await mkdir(ASSETS_DIR, { recursive: true })
    await writeFile(localAsset, jpeg)
    return jpeg
  }
  if (existsSync(localAsset)) {
    return readFile(localAsset)
  }
  return null
}

async function upsertMedia(payload: Payload, opts: { key: string; existingPrefix?: string; alt: string; data: Buffer }): Promise<Media> {
  const searchPrefix = opts.existingPrefix ?? opts.key
  const existing = await payload.find({
    collection: 'media',
    where: {
      and: [
        {
          or: [
            { filename: { like: searchPrefix } },
            { filename: { like: `${opts.key}-arch` } },
          ],
        },
        ...(opts.key === 'hero-interior' ? [{ filename: { not_like: 'hero-interior-mobile' } }] : []),
      ],
    },
    sort: 'id',
    limit: 1,
    depth: 0,
    overrideAccess: true,
  })
  const uploadName = `${opts.key}-arch.jpg`
  if (existing.docs[0]) {
    const prevBase = (existing.docs[0].filename ?? '').replace(/\.[^.]+$/, '')
    const updated = (await payload.update({
      collection: 'media',
      id: existing.docs[0].id,
      data: { alt: opts.alt, isPlaceholder: false, credit: CREDIT } as never,
      file: { data: opts.data, mimetype: 'image/jpeg', name: uploadName, size: opts.data.length },
      overrideAccess: true,
      context: ctx(),
    })) as Media
    const newUrl = updated.sizes?.card?.url ?? updated.url
    if (newUrl) {
      await execute(payload, sql`UPDATE search SET image_url = ${newUrl} WHERE image_url LIKE ${`%/${searchPrefix}%`}`)
      await execute(payload, sql`UPDATE search SET image_url = ${newUrl} WHERE image_url LIKE ${`%/${opts.key}%`}`)
      if (prevBase) {
        await execute(payload, sql`UPDATE search SET image_url = ${newUrl} WHERE image_url LIKE ${`%/${prevBase}%`}`)
      }
    }
    return updated
  }
  return (await payload.create({
    collection: 'media',
    data: { alt: opts.alt, isPlaceholder: false, credit: CREDIT } as never,
    file: { data: opts.data, mimetype: 'image/jpeg', name: uploadName, size: opts.data.length },
    overrideAccess: true,
    context: ctx(),
  })) as Media
}

function runCmd(cmd: string, args: string[]) {
  return new Promise<void>((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ['ignore', 'ignore', 'pipe'] })
    let err = ''
    p.stderr.on('data', (d) => (err = (err + d).slice(-4000)))
    p.on('error', reject)
    p.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}: ${err}`))))
  })
}

async function buildHeroVideoFromBuffers(frames: Buffer[]): Promise<Buffer | null> {
  const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg'
  try {
    await runCmd(ffmpeg, ['-version'])
  } catch {
    return null
  }
  const tmp = await mkdtemp(path.join(os.tmpdir(), 'intervora-bespoke-video-'))
  try {
    const W = 1280,
      H = 720,
      FPS = 25,
      SEC = 5,
      FADE = 1
    const inputs: string[] = []
    for (const [i, buf] of frames.entries()) {
      const img = await sharp(buf).rotate().resize(Math.round(W * 1.2), Math.round(H * 1.2), { fit: 'cover' }).jpeg({ quality: 92 }).toBuffer()
      const file = path.join(tmp, `f${i}.jpg`)
      await writeFile(file, img)
      inputs.push('-i', file)
    }
    const totalFrames = SEC * FPS
    const moves = [
      `z='min(zoom+0.0009,1.12)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'`,
      `z='1.12-on*0.0009':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'`,
      `z='1.1':x='(iw-iw/zoom)*on/${totalFrames}':y='ih/2-(ih/zoom/2)'`,
      `z='1.1':x='(iw-iw/zoom)*(1-on/${totalFrames})':y='ih/2-(ih/zoom/2)'`,
    ]
    const parts = frames.map((_, i) => `[${i}:v]zoompan=${moves[i % moves.length]}:d=${totalFrames}:s=${W}x${H}:fps=${FPS},setsar=1,format=yuv420p[v${i}]`)
    let last = 'v0'
    for (let i = 1; i < frames.length; i++) {
      const offset = i * (SEC - FADE)
      parts.push(`[${last}][v${i}]xfade=transition=fade:duration=${FADE}:offset=${offset}[x${i}]`)
      last = `x${i}`
    }
    const out = path.join(tmp, 'hero.mp4')
    await runCmd(ffmpeg, [
      '-y',
      ...inputs,
      '-filter_complex',
      parts.join(';'),
      '-map',
      `[${last}]`,
      '-an',
      '-c:v',
      'libx264',
      '-preset',
      'slow',
      '-crf',
      '28',
      '-maxrate',
      '1600k',
      '-bufsize',
      '3200k',
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      out,
    ])
    return await readFile(out)
  } finally {
    await rm(tmp, { recursive: true, force: true })
  }
}

async function main() {
  const heroOnly = process.argv.includes('--hero-only')
  const manifestArg = process.argv.find((a) => a.startsWith('--manifest='))?.slice('--manifest='.length)
  const manifest: Record<string, string> = manifestArg && existsSync(manifestArg) ? JSON.parse(await readFile(manifestArg, 'utf8')) : {}

  const payload = await getPayload({ config })
  const mediaByKey: Record<string, Media> = {}
  const bufferByKey: Record<string, Buffer> = {}

  const coreEntries = heroOnly ? [['hero-interior', CORE_SPECS['hero-interior']] as const] : Object.entries(CORE_SPECS)
  for (const [key, spec] of coreEntries) {
    const buf = await resolveAssetBuffer(key, manifest)
    if (!buf) {
      payload.logger.warn(`Skipping missing core asset: ${key}`)
      continue
    }
    bufferByKey[key] = buf
    mediaByKey[key] = await upsertMedia(payload, { key, existingPrefix: spec.existingPrefix, alt: spec.alt, data: buf })
    payload.logger.info(`✓ Core media: ${key} (id=${mediaByKey[key].id})`)
  }

  const extraEntries = heroOnly ? [['hero-interior-mobile', EXTRA_PAGE_MEDIA['hero-interior-mobile']] as const] : Object.entries(EXTRA_PAGE_MEDIA)
  for (const [key, spec] of extraEntries) {
    const buf = await resolveAssetBuffer(key, manifest)
    if (!buf) {
      payload.logger.warn(`Skipping missing page asset: ${key}`)
      continue
    }
    bufferByKey[key] = buf
    mediaByKey[key] = await upsertMedia(payload, { key, alt: spec.alt, data: buf })
    payload.logger.info(`✓ Page media: ${key} (id=${mediaByKey[key].id})`)
  }

  if (!heroOnly) {
    for (const [key, spec] of Object.entries(PRODUCT_MEDIA)) {
    const buf = await resolveAssetBuffer(key, manifest)
    if (!buf) {
      payload.logger.warn(`Skipping missing product asset: ${key}`)
      continue
    }
    bufferByKey[key] = buf
    const media = await upsertMedia(payload, { key, existingPrefix: spec.existingPrefix, alt: spec.alt, data: buf })
    mediaByKey[key] = media
    for (const sku of spec.skus) {
      const { docs } = await payload.find({ collection: 'products', where: { sku: { equals: sku } }, limit: 1, depth: 0, overrideAccess: true, draft: false })
      const prod = docs[0]
      if (!prod) continue
      const existingImgs = (prod.images ?? []).map((i) => (typeof i === 'object' ? i.id : i)).filter((id) => id !== media.id)
      await payload.update({
        collection: 'products',
        id: prod.id,
        data: { images: [media.id, ...existingImgs], _status: 'published' } as never,
        overrideAccess: true,
        context: ctx(),
      })
      const cardUrl = media.sizes?.card?.url ?? media.url
      if (cardUrl) {
        await execute(payload, sql`UPDATE search SET image_url = ${cardUrl} WHERE id IN (SELECT parent_id FROM search_rels WHERE products_id = ${prod.id})`)
      }
      payload.logger.info(`✓ Product ${sku} ← ${key}`)
    }
  }
  }

  const videoFrameKeys = ['hero-interior', 'ceiling-panels', 'wall-panels', 'retail', 'gypsum', 'about-studio']
  const videoBuffers = videoFrameKeys.map((k) => bufferByKey[k]).filter((b): b is Buffer => Boolean(b))
  let heroVideoId: number | null = null
  const publicVideo = await loadPublicHeroVideo()
  const mp4 = publicVideo ?? (videoBuffers.length >= 4 ? await buildHeroVideoFromBuffers(videoBuffers) : null)
  if (mp4) {
    payload.logger.info(publicVideo ? 'Using hero video from public/videos/hero.mp4…' : 'Rendering hero-background.mp4 with ffmpeg…')
    const videoAlt = publicVideo ? PUBLIC_HERO_VIDEO_ALT : 'Architectural sequence of contemporary Sri Lankan interiors by Intervora'
    const videoCredit = publicVideo ? PUBLIC_HERO_VIDEO_CREDIT : CREDIT
    const existingVid = await payload.find({ collection: 'media', where: { filename: { like: 'hero-background' } }, limit: 1, depth: 0, overrideAccess: true })
    if (existingVid.docs[0]) {
      const updatedVid = await payload.update({
        collection: 'media',
        id: existingVid.docs[0].id,
        data: { alt: videoAlt, credit: videoCredit } as never,
        file: { data: mp4, mimetype: 'video/mp4', name: 'hero-background-arch.mp4', size: mp4.length },
        overrideAccess: true,
        context: ctx(),
      })
      heroVideoId = updatedVid.id
    } else {
      const createdVid = await payload.create({
        collection: 'media',
        data: { alt: videoAlt, credit: videoCredit } as never,
        file: { data: mp4, mimetype: 'video/mp4', name: 'hero-background-arch.mp4', size: mp4.length },
        overrideAccess: true,
        context: ctx(),
      })
      heroVideoId = createdVid.id
    }
    payload.logger.info(`✓ Hero video ready (id=${heroVideoId}, ${(mp4.length / 1024 / 1024).toFixed(1)} MB)`)
  }

  const homepage = (await payload.findGlobal({ slug: 'homepage', depth: 0, overrideAccess: true })) as { layout?: Record<string, unknown>[] }
  const homeLayout = [...(homepage.layout ?? [])]
  let homeChanged = false
  for (let i = 0; i < homeLayout.length; i++) {
    const b = homeLayout[i]
    if (b.blockType === 'hero') {
      homeLayout[i] = {
        ...b,
        ...(mediaByKey['hero-interior'] ? { image: mediaByKey['hero-interior'].id } : {}),
        ...(mediaByKey['hero-interior-mobile'] ? { mobileImage: mediaByKey['hero-interior-mobile'].id } : {}),
        ...(heroVideoId ? { mediaType: 'video', video: heroVideoId } : {}),
      }
      homeChanged = true
    } else if (b.blockType === 'ctaBanner' && b.theme === 'dark' && mediaByKey['contractors-banner']) {
      homeLayout[i] = { ...b, image: mediaByKey['contractors-banner'].id }
      homeChanged = true
    }
  }
  if (homeChanged) {
    await payload.updateGlobal({ slug: 'homepage', data: { layout: homeLayout, _status: 'published' } as never, overrideAccess: true, context: ctx() })
    payload.logger.info('✓ Homepage blocks updated (hero desktop, hero mobile, hero video, contractors CTA banner)')
  }

  if (!heroOnly) {
    const aboutRes = await payload.find({ collection: 'pages', where: { slug: { equals: 'about' } }, limit: 1, depth: 0, overrideAccess: true })
  if (aboutRes.docs[0]) {
    const aboutPage = aboutRes.docs[0]
    const aboutLayout = [...((aboutPage.layout ?? []) as unknown as Record<string, unknown>[])]
    let aboutChanged = false
    for (let i = 0; i < aboutLayout.length; i++) {
      const b = aboutLayout[i]
      if (b.blockType === 'hero' && mediaByKey['about-studio']) {
        aboutLayout[i] = { ...b, image: mediaByKey['about-studio'].id }
        aboutChanged = true
      } else if (b.blockType === 'ctaBanner' && b.theme === 'dark' && mediaByKey['hospitality']) {
        aboutLayout[i] = { ...b, image: mediaByKey['hospitality'].id }
        aboutChanged = true
      }
    }
    if (aboutChanged) {
      await payload.update({ collection: 'pages', id: aboutPage.id, data: { layout: aboutLayout, _status: 'published' } as never, overrideAccess: true, context: ctx() })
      payload.logger.info('✓ About page hero and CTA banner updated')
    }
  }

  const allProjects = await payload.find({ collection: 'projects', limit: 50, depth: 0, overrideAccess: true })
  for (const proj of allProjects.docs) {
    let coverImage = typeof proj.coverImage === 'object' ? proj.coverImage.id : proj.coverImage
    if (proj.slug === 'demo-boutique-feature-wall' && mediaByKey['boutique-wall']) {
      coverImage = mediaByKey['boutique-wall'].id
    }
    const gallery = (proj.gallery ?? []).map((g, idx) => ({
      ...g,
      image:
        idx === 0 && proj.slug === 'demo-boutique-feature-wall' && mediaByKey['boutique-wall']
          ? mediaByKey['boutique-wall'].id
          : typeof g.image === 'object'
            ? g.image.id
            : g.image,
      caption: g.caption === 'Placeholder' ? null : g.caption,
    }))
    await payload.update({
      collection: 'projects',
      id: proj.id,
      data: { coverImage, gallery, _status: 'published' } as never,
      overrideAccess: true,
      context: ctx(),
    })
    if (proj.slug === 'demo-boutique-feature-wall' && mediaByKey['boutique-wall']) {
      const cardUrl = mediaByKey['boutique-wall'].sizes?.card?.url ?? mediaByKey['boutique-wall'].url
      if (cardUrl) {
        await execute(payload, sql`UPDATE search SET image_url = ${cardUrl} WHERE id IN (SELECT parent_id FROM search_rels WHERE projects_id = ${proj.id})`)
      }
    }
  }

  const postAssignments: Record<string, string> = {
    'demo-showroom-samples': 'showroom-samples',
    'how-to-measure-for-ceiling-panels': 'ceiling-measure-guide',
    'caring-for-upvc-pvc-panels': 'caring-panels-guide',
  }
  for (const [slug, mediaKey] of Object.entries(postAssignments)) {
    const m = mediaByKey[mediaKey]
    if (!m) continue
    const postRes = await payload.find({ collection: 'posts', where: { slug: { equals: slug } }, limit: 1, depth: 0, overrideAccess: true })
    if (postRes.docs[0]) {
      await payload.update({
        collection: 'posts',
        id: postRes.docs[0].id,
        data: { heroImage: m.id, _status: 'published' } as never,
        overrideAccess: true,
        context: ctx(),
      })
      const cardUrl = m.sizes?.card?.url ?? m.url
      if (cardUrl) {
        await execute(payload, sql`UPDATE search SET image_url = ${cardUrl} WHERE id IN (SELECT parent_id FROM search_rels WHERE posts_id = ${postRes.docs[0].id})`)
      }
      payload.logger.info(`✓ Post ${slug} ← ${mediaKey}`)
    }
  }
  }

  await flushSiteCache(payload)
  payload.logger.info('Done applying bespoke Intervora imagery.')
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err instanceof Error ? err.message : err)
    process.exit(1)
  })
