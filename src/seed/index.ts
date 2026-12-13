/**
 * Initial / demonstration content for Intervora.
 *
 *   pnpm seed          # empty database only
 *   pnpm seed:reset    # DEVELOPMENT: drop everything, re-run migrations, seed again
 *
 * - Every catalogue/content record is flagged `isDemo` (filter by "Demo" in the
 *   admin) and every image is a generated abstract placeholder (`isPlaceholder`):
 *   no third-party photographs are used.
 * - Contact details, bank account and legal text are clearly marked dummy values
 *   to be replaced before launch.
 * - No testimonials, ratings, statistics or real client names are invented.
 * - An administrator is created ONLY from SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD.
 */
import config from '@payload-config'
import { getPayload, type CollectionSlug, type DataFromGlobalSlug, type GlobalSlug, type Payload, type RequiredDataFromCollectionSlug } from 'payload'
import sharp from 'sharp'
import { rm } from 'node:fs/promises'
import path from 'node:path'

import type { Post, Product } from '@/payload-types'
import type { District } from '@/lib/localisation/sri-lanka'
import { localUploadDir } from '@/lib/storage/local'
import { flushSiteCache } from './flush'

const COMPANY = 'Intervora'
const ctx = { disableRevalidate: true }
const RESET = process.argv.includes('--reset')

// ---------------------------------------------------------------------------
// Rich-text helpers (Lexical JSON)
// ---------------------------------------------------------------------------

type LexicalNode = Record<string, unknown>
const text = (t: string, bold = false): LexicalNode => ({ type: 'text', text: t, format: bold ? 1 : 0, style: '', mode: 'normal', detail: 0, version: 1 })
const para = (t: string): LexicalNode => ({ type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', textFormat: 0, children: [text(t)] })
const h2 = (t: string): LexicalNode => ({ type: 'heading', tag: 'h2', format: '', indent: 0, version: 1, direction: 'ltr', children: [text(t)] })
const h3 = (t: string): LexicalNode => ({ type: 'heading', tag: 'h3', format: '', indent: 0, version: 1, direction: 'ltr', children: [text(t)] })
const list = (items: string[]): LexicalNode => ({
  type: 'list',
  listType: 'bullet',
  tag: 'ul',
  start: 1,
  format: '',
  indent: 0,
  version: 1,
  direction: 'ltr',
  children: items.map((t, i) => ({ type: 'listitem', value: i + 1, format: '', indent: 0, version: 1, direction: 'ltr', children: [text(t)] })),
})
const rich = (...children: LexicalNode[]) => ({ root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr', children } }) as never

// ---------------------------------------------------------------------------
// Placeholder imagery: flat architectural compositions in the brand palette
// ---------------------------------------------------------------------------

const C = { charcoal: '#1C2522', ivory: '#F7F5F0', bronze: '#A78660', sand: '#D9CBB8', muted: '#686C68' }
type Pattern = 'grid' | 'stripes' | 'frame' | 'room' | 'louvre' | 'plain'

async function placeholder(payload: Payload, name: string, alt: string, opts: { bg: string; line: string; pattern: Pattern; label?: string; w?: number; h?: number }) {
  const w = opts.w ?? 1600
  const h = opts.h ?? 1200
  const parts: string[] = []
  if (opts.pattern === 'grid') for (let x = 0; x <= w; x += 160) for (let y = 0; y <= h; y += 160) parts.push(`<rect x="${x + 4}" y="${y + 4}" width="152" height="152" fill="none" stroke="${opts.line}" stroke-width="2"/>`)
  if (opts.pattern === 'stripes') for (let x = 0; x <= w; x += 64) parts.push(`<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${opts.line}" stroke-width="3"/>`)
  if (opts.pattern === 'louvre') for (let x = 0; x <= w; x += 48) parts.push(`<rect x="${x}" y="0" width="22" height="${h}" fill="${opts.line}"/>`)
  if (opts.pattern === 'frame') for (let x = w * 0.1; x < w * 0.9; x += w * 0.2) parts.push(`<rect x="${x}" y="${h * 0.12}" width="${w * 0.19}" height="${h * 0.76}" fill="none" stroke="${opts.line}" stroke-width="6"/>`)
  if (opts.pattern === 'room') {
    // simple one-point perspective room: ceiling, walls, floor
    const ix = w * 0.3, iy = h * 0.3, iw = w * 0.4, ih = h * 0.42
    parts.push(`<polygon points="0,0 ${w},0 ${ix + iw},${iy} ${ix},${iy}" fill="${opts.line}" opacity="0.55"/>`)
    parts.push(`<polygon points="0,${h} ${w},${h} ${ix + iw},${iy + ih} ${ix},${iy + ih}" fill="${opts.line}" opacity="0.8"/>`)
    parts.push(`<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="${C.ivory}" opacity="0.35"/>`)
    for (let i = 1; i < 6; i++) parts.push(`<line x1="${(w / 6) * i}" y1="0" x2="${ix + (iw / 6) * i}" y2="${iy}" stroke="${opts.bg}" stroke-width="3"/>`)
  }
  const label = opts.label ? `<text x="80" y="${h - 90}" font-family="Arial" font-size="56" font-weight="700" letter-spacing="6" fill="${C.ivory}" opacity="0.9">${opts.label.toUpperCase()}</text>` : ''
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="${opts.bg}"/>${parts.join('')}${label}<rect x="${w - 330}" y="${h - 70}" width="300" height="40" fill="${C.charcoal}" opacity="0.75"/><text x="${w - 180}" y="${h - 43}" font-family="Arial" font-size="20" fill="${C.ivory}" text-anchor="middle">Placeholder image</text></svg>`
  const data = await sharp(Buffer.from(svg)).png().toBuffer()
  const doc = await payload.create({
    collection: 'media',
    data: { alt, isPlaceholder: true, credit: 'Generated placeholder – replace with your own photography' } as never,
    file: { data, mimetype: 'image/png', name: `${name}.png`, size: data.length },
    overrideAccess: true,
    context: ctx,
  })
  return doc.id
}

async function create<S extends CollectionSlug>(payload: Payload, collection: S, data: RequiredDataFromCollectionSlug<S>) {
  return payload.create({ collection, data, overrideAccess: true, context: ctx } as never) as Promise<{ id: number }>
}


// ---------------------------------------------------------------------------

async function seed() {
  if (process.env.NODE_ENV === 'production' && process.env.SEED_ALLOW_PRODUCTION !== 'true') {
    throw new Error('Refusing to seed in production. Set SEED_ALLOW_PRODUCTION=true if you really mean it.')
  }
  const payload = await getPayload({ config })

  if (RESET) {
    if (process.env.NODE_ENV === 'production') throw new Error('--reset is disabled in production.')
    payload.logger.warn('Resetting database: dropping all tables and re-running migrations…')
    await payload.db.dropDatabase?.({ adapter: payload.db as never })
    const { migrations } = await import('@/migrations')
    await payload.db.migrate({ migrations: migrations as never })
    if (!process.env.S3_BUCKET) {
      for (const dir of ['media', 'private-documents'] as const) await rm(localUploadDir(dir), { recursive: true, force: true })
    }
  }

  const existing = await payload.count({ collection: 'categories', overrideAccess: true })
  if (existing.totalDocs > 0) {
    payload.logger.warn('Database already has content – seed skipped. Use `pnpm seed:reset` (development) to start over.')
    return
  }
  payload.logger.info(`Seeding initial content for ${COMPANY}…`)

  // --- Administrator (only from env) ---------------------------------------
  const adminEmail = process.env.SEED_ADMIN_EMAIL
  const adminPassword = process.env.SEED_ADMIN_PASSWORD
  if (adminEmail && adminPassword) {
    if (adminPassword.length < 12) throw new Error('SEED_ADMIN_PASSWORD must be at least 12 characters.')
    const already = await payload.count({ collection: 'users', where: { email: { equals: adminEmail.toLowerCase() } }, overrideAccess: true })
    if (already.totalDocs) {
      payload.logger.info(`Administrator ${adminEmail} already exists – kept as is.`)
    } else {
      await create(payload, 'users', { email: adminEmail, password: adminPassword, name: 'Administrator', roles: ['super-admin'] })
      payload.logger.info(`Created super admin ${adminEmail}. Remove SEED_ADMIN_PASSWORD from your environment now.`)
    }
  } else {
    payload.logger.info('No SEED_ADMIN_EMAIL/SEED_ADMIN_PASSWORD – create the first admin at /admin.')
  }

  // --- Images ----------------------------------------------------------------
  const img = {
    hero: await placeholder(payload, 'hero-interior', 'Placeholder – living space with panelled ceiling', { bg: '#2A3430', line: '#3A4641', pattern: 'room', w: 2400, h: 1350 }),
    ceiling: await placeholder(payload, 'ceiling-panels', 'Placeholder – linear ceiling panels', { bg: C.sand, line: '#C9B8A0', pattern: 'stripes', label: 'Ceilings' }),
    grid: await placeholder(payload, 'grid-ceiling', 'Placeholder – 2×2 suspended ceiling grid', { bg: '#ECE7DE', line: '#C9BFAF', pattern: 'grid' }),
    gypsum: await placeholder(payload, 'gypsum', 'Placeholder – gypsum feature ceiling', { bg: '#F2EFE9', line: '#E0D9CE', pattern: 'room' }),
    wall: await placeholder(payload, 'wall-panels', 'Placeholder – fluted wall panels', { bg: '#8C7458', line: '#7A6349', pattern: 'stripes', label: 'Walls' }),
    louvre: await placeholder(payload, 'louvres', 'Placeholder – WPC louvres', { bg: '#6E5A45', line: '#5B4A38', pattern: 'louvre' }),
    acoustic: await placeholder(payload, 'acoustic', 'Placeholder – acoustic wall panels', { bg: '#4A524E', line: '#5C6560', pattern: 'grid' }),
    glass: await placeholder(payload, 'glass-partition', 'Placeholder – framed glass partition', { bg: '#DDE2DF', line: C.charcoal, pattern: 'frame', label: 'Glass' }),
    shower: await placeholder(payload, 'shower-screen', 'Placeholder – frameless shower screen', { bg: '#E6ECEA', line: '#9AA6A1', pattern: 'frame' }),
    shopfront: await placeholder(payload, 'shopfront', 'Placeholder – aluminium shopfront', { bg: '#2F3A36', line: '#B9C2BE', pattern: 'frame' }),
    hardware: await placeholder(payload, 'hardware', 'Placeholder – architectural hardware', { bg: '#3B3F3C', line: '#575C58', pattern: 'plain', label: 'Hardware' }),
    office: await placeholder(payload, 'office-fitout', 'Placeholder – open-plan office interior', { bg: '#C8C2B6', line: '#B1AA9C', pattern: 'room', label: 'Office' }),
    retail: await placeholder(payload, 'retail', 'Placeholder – boutique retail interior', { bg: '#B9A58C', line: '#A08B70', pattern: 'room', label: 'Retail' }),
    hospitality: await placeholder(payload, 'hospitality', 'Placeholder – hotel lobby interior', { bg: '#5E4E3E', line: '#4C3F32', pattern: 'room', label: 'Hospitality' }),
    clinic: await placeholder(payload, 'clinic', 'Placeholder – clinic corridor', { bg: '#E4E8E6', line: '#C5CCC9', pattern: 'room' }),
    home: await placeholder(payload, 'home', 'Placeholder – residential living room', { bg: '#D9CBB8', line: '#C4B39C', pattern: 'room', label: 'Residential' }),
    before: await placeholder(payload, 'before', 'Placeholder – room before renovation', { bg: '#9A9C98', line: '#8A8C88', pattern: 'plain', label: 'Before' }),
    after: await placeholder(payload, 'after', 'Placeholder – room after renovation', { bg: C.sand, line: '#C9B8A0', pattern: 'stripes', label: 'After' }),
  }

  // --- Brands & tags ---------------------------------------------------------
  const brandA = await create(payload, 'brands', { name: 'Demo Brand – Panels', slug: 'demo-brand-panels', relationship: 'supplied', isDemo: true })
  const brandB = await create(payload, 'brands', { name: 'Demo Brand – Glass & Hardware', slug: 'demo-brand-glass-hardware', relationship: 'supplied', isDemo: true })
  const tag = async (title: string) => (await create(payload, 'tags', { title, slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-') })).id
  const tags = { ceilings: await tag('Ceilings'), walls: await tag('Walls'), glass: await tag('Glass'), office: await tag('Office'), home: await tag('Home'), maintenance: await tag('Maintenance') }

  // --- Categories ------------------------------------------------------------
  const cat = async (title: string, slug: string, image: number, description: string, parent?: number, sortOrder = 0) =>
    (await create(payload, 'categories', { title, slug, image, description, parent, showInMegaMenu: true, sortOrder })).id
  const ceilings = await cat('Ceilings', 'ceilings', img.ceiling, 'Ceiling panels, suspended grid ceilings and gypsum ceiling systems.', undefined, 1)
  const ceilingPanels = await cat('UPVC & PVC ceiling panels', 'ceiling-panels', img.ceiling, 'Moisture-resistant tongue-and-groove ceiling panels for homes and wet areas.', ceilings, 1)
  const gridCeilings = await cat('2×2 grid ceilings', 'grid-ceilings', img.grid, 'Ceiling tiles and suspended grid components in metric and imperial modules.', ceilings, 2)
  const gypsum = await cat('Gypsum ceilings', 'gypsum-ceilings', img.gypsum, 'Gypsum boards, cornices and framing for plain and feature ceilings.', ceilings, 3)
  const walls = await cat('Walls', 'walls', img.wall, 'Wall panels, cladding, louvres and acoustic finishes.', undefined, 2)
  const wallPanels = await cat('Wall panels', 'wall-panels', img.wall, 'Fluted, flat and textured interior wall panels.', walls, 1)
  const louvres = await cat('Louvres & cladding', 'louvres-cladding', img.louvre, 'WPC louvres and cladding for feature walls and semi-outdoor areas.', walls, 2)
  const acoustic = await cat('Acoustic panels', 'acoustic-panels', img.acoustic, 'Sound-absorbing panels for offices, studios and meeting rooms.', walls, 3)
  const glass = await cat('Glass & aluminium', 'glass-aluminium', img.glass, 'Glass doors, shower screens, shopfronts and aluminium systems.', undefined, 3)
  const showerScreens = await cat('Shower screens', 'shower-screens', img.shower, 'Frameless and semi-frameless shower enclosures, made to measure.', glass, 1)
  const shopfronts = await cat('Shopfronts & doors', 'shopfronts-doors', img.shopfront, 'Aluminium shopfronts, frameless glass doors and entrances.', glass, 2)
  const hardware = await cat('Hardware', 'hardware', img.hardware, 'Handles, patch fittings, floor springs, closers and accessories.', undefined, 4)
  const partitions = await cat('Partitions', 'partitions', img.office, 'Glass, gypsum and acoustic partition systems.', undefined, 5)
  const commercial = await cat('Commercial interiors', 'commercial-interiors', img.retail, 'Materials and systems for offices, retail and hospitality projects.', undefined, 6)

  // --- Pricing tier, delivery zones, discount ---------------------------------
  const tier = await create(payload, 'pricing-tiers', { name: 'Trade – Standard', description: 'Default trade tier (demo values)', defaultDiscountBps: 800 })
  await create(payload, 'delivery-zones', { name: 'Colombo & suburbs', districts: ['colombo'], feeMinor: 150_000, freeAboveMinor: 15_000_000, estimatedDays: '1–2 working days', codAvailable: true, codMaxOrderMinor: 10_000_000, active: true, isDemo: true })
  await create(payload, 'delivery-zones', { name: 'Western Province', districts: ['gampaha', 'kalutara'], feeMinor: 300_000, estimatedDays: '2–3 working days', codAvailable: true, codMaxOrderMinor: 5_000_000, active: true, isDemo: true })
  await create(payload, 'delivery-zones', { name: 'Island-wide', districts: ['kandy', 'galle', 'matara', 'kurunegala', 'ratnapura', 'kegalle', 'nuwara-eliya', 'matale', 'hambantota', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'trincomalee', 'batticaloa', 'ampara', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu'], feeMinor: 650_000, estimatedDays: '3–6 working days', codAvailable: false, active: true, isDemo: true })
  await create(payload, 'discounts', { code: 'DEMO5', type: 'percentage', percentageBps: 500, active: true, usageLimit: 100 })

  // --- Products ----------------------------------------------------------------
  type P = {
    title: string
    sku: string
    cats: number[]
    image: number
    extra?: number[]
    brand?: number
    material: Product['material']
    finish?: Product['finish']
    colourFamily?: Product['colourFamily']
    apps: NonNullable<Product['applicationAreas']>
    mode: Product['sellingMode']
    unit: Product['pricingUnit']
    saleUnit: Product['saleUnit']
    price?: number
    stock?: number
    dims?: Product['dimensions']
    coverage?: string
    calculator?: Product['calculator']
    lengths?: number[]
    perPack?: number
    short: string
    minQty?: number
    restriction?: Product['deliveryRestriction']
    install?: string
    lead?: string
    specs?: [string, string][]
  }
  const products: P[] = [
    { title: 'UPVC Ceiling Panel – Matte White 200 mm', sku: 'DEMO-UPVC-200-WHT', cats: [ceilingPanels], image: img.ceiling, extra: [img.home], brand: brandA.id, material: 'upvc', finish: 'matte', colourFamily: 'white', apps: ['ceiling', 'wet-area', 'kitchen'], mode: 'retail', unit: 'piece', saleUnit: 'piece', price: 185_000, stock: 400, dims: { lengthMm: 3048, widthMm: 200, effectiveWidthMm: 200, thicknessMm: 8, nominalSize: '10 ft × 8 in' }, coverage: '6.56 ft² per 10 ft panel', calculator: 'ceiling', lengths: [3048, 3658, 6096], short: 'Moisture-resistant, low-maintenance ceiling panel for homes, kitchens and bathrooms.', install: 'Fixed to a timber or galvanised steel frame at max. 600 mm centres; finished with matching wall angle.', specs: [['Fire behaviour', 'To be confirmed with supplier data sheet'], ['Cleaning', 'Damp cloth, mild detergent']] },
    { title: 'PVC Ceiling Panel – Woodgrain 250 mm', sku: 'DEMO-PVC-250-WD', cats: [ceilingPanels], image: img.ceiling, brand: brandA.id, material: 'pvc', finish: 'wood-grain', colourFamily: 'wood', apps: ['ceiling', 'living', 'semi-outdoor'], mode: 'retail', unit: 'piece', saleUnit: 'piece', price: 240_000, stock: 150, dims: { lengthMm: 3658, widthMm: 250, effectiveWidthMm: 250, thicknessMm: 8, nominalSize: '12 ft × 10 in' }, calculator: 'ceiling', lengths: [3658], short: 'Warm woodgrain finish for living areas and covered verandas.' },
    { title: 'PVC Wall Angle 10 ft – White', sku: 'DEMO-PVC-ANGLE-WHT', cats: [ceilingPanels], image: img.ceiling, material: 'pvc', finish: 'matte', colourFamily: 'white', apps: ['ceiling'], mode: 'retail', unit: 'piece', saleUnit: 'length', price: 45_000, stock: 600, dims: { lengthMm: 3048 }, short: 'Perimeter edge profile for PVC and UPVC ceilings.' },
    { title: 'Mineral Fibre Ceiling Tile 595 × 595 mm', sku: 'DEMO-MF-595', cats: [gridCeilings], image: img.grid, brand: brandA.id, material: 'mineral-fibre', finish: 'textured', colourFamily: 'white', apps: ['ceiling', 'office', 'commercial'], mode: 'retail', unit: 'box', saleUnit: 'box', price: 1_250_000, stock: 60, perPack: 16, dims: { lengthMm: 595, widthMm: 595, thicknessMm: 12, nominalSize: '600 × 600 mm (metric)' }, coverage: '16 tiles per box (≈ 5.7 m²)', calculator: 'ceiling-tiles', short: 'Acoustic tile for metric 600 mm suspended grids.' },
    { title: 'Gypsum Ceiling Tile 603 × 603 mm', sku: 'DEMO-GT-603', cats: [gridCeilings, gypsum], image: img.gypsum, material: 'gypsum', finish: 'matte', colourFamily: 'white', apps: ['ceiling', 'office'], mode: 'retail', unit: 'piece', saleUnit: 'piece', price: 65_000, stock: 800, dims: { lengthMm: 603, widthMm: 603, thicknessMm: 9, nominalSize: '2 × 2 ft (imperial)' }, calculator: 'ceiling-tiles', short: 'Vinyl-faced gypsum tile for imperial 2 ft grids.' },
    { title: 'Main Tee 3600 mm – White', sku: 'DEMO-GRID-MT-3600', cats: [gridCeilings], image: img.grid, material: 'steel', finish: 'matte', colourFamily: 'white', apps: ['ceiling'], mode: 'retail', unit: 'piece', saleUnit: 'piece', price: 95_000, stock: 300, dims: { lengthMm: 3600 }, short: 'Suspended grid main runner for 600 mm modules.' },
    { title: 'Cross Tee 1200 mm – White', sku: 'DEMO-GRID-CT-1200', cats: [gridCeilings], image: img.grid, material: 'steel', finish: 'matte', colourFamily: 'white', apps: ['ceiling'], mode: 'retail', unit: 'piece', saleUnit: 'piece', price: 38_000, stock: 500, dims: { lengthMm: 1200 }, short: 'Long cross tee for metric suspended grids.' },
    { title: 'Gypsum Board 1220 × 2440 × 9 mm', sku: 'DEMO-GB-9', cats: [gypsum, partitions], image: img.gypsum, material: 'gypsum', colourFamily: 'white', apps: ['ceiling', 'partition'], mode: 'bulk-quote', unit: 'sheet', saleUnit: 'sheet', price: 210_000, stock: 250, dims: { lengthMm: 2440, widthMm: 1220, thicknessMm: 9 }, minQty: 5, short: 'Standard gypsum board. Project pricing available for bulk quantities.', lead: 'Bulk orders: 3–5 working days' },
    { title: 'Moisture-Resistant Gypsum Board 12 mm', sku: 'DEMO-GB-MR-12', cats: [gypsum, partitions], image: img.gypsum, material: 'gypsum', colourFamily: 'white', apps: ['ceiling', 'partition', 'wet-area'], mode: 'bulk-quote', unit: 'sheet', saleUnit: 'sheet', price: 315_000, stock: 120, dims: { lengthMm: 2440, widthMm: 1220, thicknessMm: 12 }, minQty: 5, short: 'Moisture-resistant board for kitchens, bathrooms and humid areas.' },
    { title: 'Calcium Silicate Board 6 mm', sku: 'DEMO-CSB-6', cats: [gypsum], image: img.gypsum, material: 'calcium-silicate', colourFamily: 'white', apps: ['ceiling', 'semi-outdoor', 'wet-area'], mode: 'retail', unit: 'sheet', saleUnit: 'sheet', price: 395_000, stock: 80, dims: { lengthMm: 2440, widthMm: 1220, thicknessMm: 6 }, short: 'Durable board for eaves, verandas and wet-area ceilings.' },
    { title: 'Fluted WPC Wall Panel', sku: 'DEMO-WPC-FL-WAL', cats: [wallPanels], image: img.wall, extra: [img.home], brand: brandA.id, material: 'wpc', finish: 'wood-grain', colourFamily: 'wood', apps: ['wall', 'living', 'commercial'], mode: 'retail', unit: 'piece', saleUnit: 'piece', price: 690_000, stock: 90, dims: { lengthMm: 2900, widthMm: 160, effectiveWidthMm: 160, thicknessMm: 22 }, calculator: 'wall-panels', short: 'Fluted feature-wall panel in walnut, oak and charcoal finishes.', install: 'Adhesive and concealed clips onto a level wall or batten frame.' },
    { title: 'Marble-Effect PVC Wall Sheet', sku: 'DEMO-PVC-MRB', cats: [wallPanels], image: img.wall, material: 'pvc', finish: 'gloss', colourFamily: 'marble', apps: ['wall', 'wet-area', 'commercial'], mode: 'retail', unit: 'sheet', saleUnit: 'sheet', price: 1_450_000, stock: 0, dims: { lengthMm: 2440, widthMm: 1220, thicknessMm: 3 }, calculator: 'wall-panels', short: 'Large-format marble-effect sheet for feature walls and reception counters.', lead: 'Back in stock – contact us for dates' },
    { title: 'WPC Louvre Panel – Teak', sku: 'DEMO-WPC-LV-TEAK', cats: [louvres], image: img.louvre, material: 'wpc', finish: 'wood-grain', colourFamily: 'wood', apps: ['wall', 'semi-outdoor', 'commercial'], mode: 'retail', unit: 'piece', saleUnit: 'piece', price: 1_150_000, stock: 40, dims: { lengthMm: 2900, widthMm: 219, thicknessMm: 26 }, calculator: 'wall-panels', short: 'Slatted louvre panel for feature walls, ceilings and screens.' },
    { title: 'Acoustic Felt Wall Panel 600 × 600 mm', sku: 'DEMO-AC-FELT-600', cats: [acoustic], image: img.acoustic, material: 'acoustic', finish: 'textured', colourFamily: 'grey', apps: ['wall', 'office', 'commercial'], mode: 'retail', unit: 'piece', saleUnit: 'piece', price: 520_000, stock: 70, dims: { lengthMm: 600, widthMm: 600, thicknessMm: 9 }, short: 'Sound-absorbing felt panel for meeting rooms and studios.' },
    { title: 'Frameless Glass Door – 12 mm Tempered', sku: 'DEMO-GLS-DOOR-12', cats: [shopfronts], image: img.glass, brand: brandB.id, material: 'glass', finish: 'clear', colourFamily: 'clear', apps: ['doors', 'office', 'commercial'], mode: 'custom-measurement', unit: 'sqft', saleUnit: 'set', price: 210_000, short: 'Made to measure. Price shown is an indicative starting rate per ft².', restriction: 'arranged', lead: '7–10 working days after measurement' },
    { title: 'Frameless Shower Screen – 10 mm', sku: 'DEMO-GLS-SHWR-10', cats: [showerScreens], image: img.shower, brand: brandB.id, material: 'glass', finish: 'clear', colourFamily: 'clear', apps: ['wet-area'], mode: 'custom-measurement', unit: 'sqft', saleUnit: 'set', price: 185_000, short: 'Toughened glass shower screen, measured and installed by our team.', restriction: 'arranged', lead: '7–10 working days after measurement' },
    { title: 'Aluminium Shopfront System', sku: 'DEMO-ALU-SHOPFRONT', cats: [shopfronts, commercial], image: img.shopfront, material: 'aluminium', finish: 'metallic', colourFamily: 'black', apps: ['commercial', 'doors'], mode: 'request-price', unit: 'sqft', saleUnit: 'set', short: 'Powder-coated aluminium shopfront with toughened glazing, designed to your frontage.', restriction: 'arranged' },
    { title: 'Office Glass Partition System', sku: 'DEMO-PART-GLS', cats: [partitions, glass], image: img.office, material: 'aluminium', finish: 'metallic', colourFamily: 'silver', apps: ['partition', 'office'], mode: 'request-price', unit: 'sqft', saleUnit: 'set', short: 'Aluminium-framed glass partitions designed and installed to your layout.', restriction: 'arranged' },
    { title: 'Stainless Steel Pull Handle 600 mm', sku: 'DEMO-HW-PH-600', cats: [hardware], image: img.hardware, brand: brandB.id, material: 'stainless-steel', finish: 'brushed', colourFamily: 'silver', apps: ['doors'], mode: 'retail', unit: 'piece', saleUnit: 'set', price: 980_000, stock: 25, short: 'Back-to-back pull handle for glass and timber doors.' },
    { title: 'Floor Spring – Heavy Duty', sku: 'DEMO-HW-FS-HD', cats: [hardware], image: img.hardware, brand: brandB.id, material: 'steel', apps: ['doors'], mode: 'retail', unit: 'piece', saleUnit: 'piece', price: 2_350_000, stock: 8, short: 'Floor spring for frameless glass doors up to 120 kg.' },
    { title: 'Glass Patch Fitting Set', sku: 'DEMO-HW-PATCH', cats: [hardware], image: img.hardware, material: 'stainless-steel', finish: 'brushed', colourFamily: 'silver', apps: ['doors'], mode: 'retail', unit: 'set', saleUnit: 'set', price: 1_650_000, stock: 12, short: 'Top, bottom and lock patch fittings for 10–12 mm frameless doors.' },
    { title: 'Hydraulic Door Closer', sku: 'DEMO-HW-CLOSER', cats: [hardware], image: img.hardware, material: 'aluminium', finish: 'metallic', colourFamily: 'silver', apps: ['doors', 'office', 'commercial'], mode: 'retail', unit: 'piece', saleUnit: 'piece', price: 1_190_000, stock: 3, short: 'Adjustable closing and latching speed for timber and aluminium doors.' },
  ]
  const productIds: Record<string, number> = {}
  for (const [i, p] of products.entries()) {
    const doc = await create(payload, 'products', {
      title: p.title,
      slug: p.sku.toLowerCase().replace(/^demo-/, '').replace(/[^a-z0-9]+/g, '-'),
      sku: p.sku,
      shortDescription: p.short,
      description: rich(
        para(p.short),
        h3('Where to use it'),
        list(p.apps.map((a) => a.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()))),
        para('Demonstration content: replace the description, specifications and images with verified supplier information before launch.'),
      ),
      images: [p.image, ...(p.extra ?? [])],
      categories: p.cats,
      brand: p.brand,
      material: p.material,
      finish: p.finish,
      colourFamily: p.colourFamily,
      applicationAreas: p.apps,
      dimensions: p.dims,
      coverage: p.coverage,
      installationMethod: p.install,
      leadTime: p.lead,
      sellingMode: p.mode,
      pricingUnit: p.unit,
      saleUnit: p.saleUnit,
      priceMinor: p.price ?? null,
      piecesPerPack: p.perPack,
      trackInventory: p.stock != null,
      minOrderQuantity: p.minQty ?? 1,
      lowStockThreshold: 10,
      deliveryRestriction: p.restriction ?? 'none',
      calculator: p.calculator ?? 'none',
      availableLengthsMm: p.lengths,
      featured: i % 2 === 0,
      hasVariants: p.sku === 'DEMO-WPC-FL-WAL',
      tradePrices: p.price ? [{ tier: tier.id, priceMinor: Math.round(p.price * 0.9) }] : [],
      specifications: [...(p.specs ?? []), ['Country of origin', 'To be confirmed']].map(([label, value]) => ({ label, value })),
      warranty: { verified: false, details: 'Warranty terms to be confirmed with the manufacturer.' },
      isDemo: true,
      _status: 'published',
    })
    productIds[p.sku] = doc.id
    if (p.stock) await create(payload, 'inventory-movements', { product: doc.id, quantityChange: p.stock, reason: 'received', note: 'Opening stock (demo)' })
  }
  // Variants for the fluted panel
  const variantParent = productIds['DEMO-WPC-FL-WAL']
  for (const v of [
    { title: 'Walnut', sku: 'DEMO-WPC-FL-WAL-V1', colour: '#5B4332', stock: 40 },
    { title: 'Oak', sku: 'DEMO-WPC-FL-OAK-V2', colour: '#B08A5B', stock: 30 },
    { title: 'Charcoal', sku: 'DEMO-WPC-FL-CHR-V3', colour: '#2E3230', stock: 0 },
  ]) {
    const variant = await create(payload, 'product-variants', { product: variantParent, title: v.title, sku: v.sku, options: [{ name: 'colour', value: v.title }], swatchColour: v.colour, trackInventory: true, active: true })
    if (v.stock) await create(payload, 'inventory-movements', { product: variantParent, variant: variant.id, quantityChange: v.stock, reason: 'received', note: 'Opening stock (demo)' })
  }
  const ids = (...skus: string[]) => skus.map((s) => productIds[s]).filter(Boolean)

  // --- Services --------------------------------------------------------------
  const serviceData = [
    { title: 'Ceiling installation', slug: 'ceiling-installation', image: img.ceiling, category: ceilings, materials: ids('DEMO-UPVC-200-WHT', 'DEMO-PVC-250-WD', 'DEMO-PVC-ANGLE-WHT'), summary: 'UPVC, PVC and panel ceilings supplied and installed with clean edge detailing and lighting cut-outs.' },
    { title: 'Suspended & gypsum ceilings', slug: 'gypsum-grid-ceilings', image: img.gypsum, category: gridCeilings, materials: ids('DEMO-MF-595', 'DEMO-GT-603', 'DEMO-GRID-MT-3600', 'DEMO-GB-9'), summary: '2×2 grid ceilings and gypsum feature ceilings with cove lighting for offices, retail and homes.' },
    { title: 'Wall panelling & cladding', slug: 'wall-panelling', image: img.wall, category: walls, materials: ids('DEMO-WPC-FL-WAL', 'DEMO-PVC-MRB', 'DEMO-WPC-LV-TEAK'), summary: 'Feature walls, louvres and cladding in WPC, PVC and textured panels, measured and finished on site.' },
    { title: 'Acoustic treatment', slug: 'acoustic-treatment', image: img.acoustic, category: acoustic, materials: ids('DEMO-AC-FELT-600', 'DEMO-MF-595'), summary: 'Acoustic panels and ceilings that reduce echo in meeting rooms, studios and open-plan offices.' },
    { title: 'Glass & aluminium', slug: 'glass-aluminium', image: img.glass, category: glass, materials: ids('DEMO-GLS-DOOR-12', 'DEMO-GLS-SHWR-10', 'DEMO-ALU-SHOPFRONT', 'DEMO-HW-PH-600'), summary: 'Frameless doors, shower screens, shopfronts and aluminium-framed glazing, made to measure.' },
    { title: 'Office partitions', slug: 'office-partitions', image: img.office, category: partitions, materials: ids('DEMO-PART-GLS', 'DEMO-GB-9', 'DEMO-AC-FELT-600'), summary: 'Glass, gypsum and acoustic partitions that divide space without losing light.' },
    { title: 'Commercial fit-out', slug: 'commercial-fit-out', image: img.retail, category: commercial, materials: [], summary: 'Coordinated ceilings, partitions, wall finishes and glazing for complete commercial interiors.' },
  ]
  const serviceIds: Record<string, number> = {}
  for (const [i, s] of serviceData.entries()) {
    const doc = await create(payload, 'services', {
      title: s.title,
      slug: s.slug,
      summary: s.summary,
      heroImage: s.image,
      introduction: rich(
        para(s.summary),
        para(`${COMPANY} handles the full scope – site measurement, material supply, installation and clean-up – so one team is accountable for the finished result.`),
        para('Demonstration copy: describe your actual scope, materials and workmanship here.'),
      ),
      benefits: [
        { title: 'Measured on site', description: 'Quantities and details confirmed before work begins.' },
        { title: 'Supply and installation', description: 'One team responsible for materials and finish.' },
        { title: 'Itemised quotations', description: 'Clear breakdown of materials, labour and timelines.' },
        { title: 'Clean handover', description: 'Site cleared and work inspected with you at completion.' },
      ],
      process: [
        { title: 'Enquiry', description: 'Tell us about the space and your timeline.' },
        { title: 'Site inspection', description: 'We measure and review site conditions.' },
        { title: 'Quotation', description: 'Itemised materials and labour.' },
        { title: 'Installation', description: 'Scheduled to suit your programme.' },
        { title: 'Handover', description: 'Final inspection together.' },
      ],
      category: s.category,
      materials: s.materials,
      featured: i < 6,
      sortOrder: i,
      isDemo: true,
      _status: 'published',
    })
    serviceIds[s.slug] = doc.id
  }

  // --- Projects --------------------------------------------------------------
  const pc = async (title: string, slug: string, group: 'sector' | 'installation', sortOrder: number) => (await create(payload, 'project-categories', { title, slug, group, sortOrder })).id
  const sector = { residential: await pc('Residential', 'residential', 'sector', 1), office: await pc('Office', 'office', 'sector', 2), retail: await pc('Retail', 'retail', 'sector', 3), hospitality: await pc('Hospitality', 'hospitality', 'sector', 4), healthcare: await pc('Healthcare', 'healthcare', 'sector', 5) }
  const kind = { ceilings: await pc('Ceilings', 'ceilings', 'installation', 10), walls: await pc('Wall panelling', 'wall-panelling', 'installation', 11), glass: await pc('Glass & aluminium', 'glass-aluminium', 'installation', 12), partitions: await pc('Partitions', 'partitions', 'installation', 13) }
  const projectData = [
    { title: 'Apartment ceiling renewal', slug: 'demo-apartment-ceiling', cats: [sector.residential, kind.ceilings], services: ['ceiling-installation'], cover: img.home, city: 'Colombo 05', district: 'colombo', products: ids('DEMO-UPVC-200-WHT', 'DEMO-PVC-ANGLE-WHT'), materials: 'UPVC panels (matte white), PVC wall angle, galvanised frame', months: 2 },
    { title: 'Open-plan office partitions', slug: 'demo-office-partitions', cats: [sector.office, kind.partitions, kind.ceilings], services: ['office-partitions', 'gypsum-grid-ceilings'], cover: img.office, city: 'Colombo 03', district: 'colombo', products: ids('DEMO-PART-GLS', 'DEMO-MF-595'), materials: 'Aluminium-framed glass partitions, 600 mm mineral fibre ceiling', months: 4 },
    { title: 'Boutique feature wall', slug: 'demo-boutique-feature-wall', cats: [sector.retail, kind.walls], services: ['wall-panelling'], cover: img.retail, city: 'Kandy', district: 'kandy', products: ids('DEMO-WPC-FL-WAL'), materials: 'Fluted WPC panels (walnut), concealed LED strip', months: 6 },
    { title: 'Hotel lobby ceiling & louvres', slug: 'demo-hotel-lobby', cats: [sector.hospitality, kind.ceilings, kind.walls], services: ['gypsum-grid-ceilings', 'wall-panelling'], cover: img.hospitality, city: 'Galle', district: 'galle', products: ids('DEMO-WPC-LV-TEAK', 'DEMO-GB-9'), materials: 'Gypsum feature ceiling with cove lighting, teak-finish WPC louvres', months: 8 },
    { title: 'Clinic fit-out', slug: 'demo-clinic-fit-out', cats: [sector.healthcare, kind.ceilings, kind.partitions], services: ['commercial-fit-out', 'gypsum-grid-ceilings'], cover: img.clinic, city: 'Gampaha', district: 'gampaha', products: ids('DEMO-GB-MR-12', 'DEMO-GT-603'), materials: 'Moisture-resistant gypsum partitions, vinyl-faced ceiling tiles', months: 10 },
    { title: 'Showroom shopfront & entrance', slug: 'demo-showroom-shopfront', cats: [sector.retail, kind.glass], services: ['glass-aluminium'], cover: img.shopfront, city: 'Negombo', district: 'gampaha', products: ids('DEMO-ALU-SHOPFRONT', 'DEMO-GLS-DOOR-12', 'DEMO-HW-FS-HD'), materials: 'Powder-coated aluminium shopfront, 12 mm frameless doors, floor springs', months: 1, inProgress: true },
  ]
  const projectIds: number[] = []
  for (const [i, p] of projectData.entries()) {
    const completedAt = new Date()
    completedAt.setMonth(completedAt.getMonth() - p.months)
    const doc = await create(payload, 'projects', {
      title: `Demo project – ${p.title}`,
      slug: p.slug,
      summary: 'Demonstration project showing the portfolio layout. Replace with a real, client-approved project.',
      coverImage: p.cover,
      scope: rich(para('The brief: describe the space, the client’s goals, budget and programme.')),
      challenges: rich(para('Site constraints such as working hours, existing services above the ceiling, uneven walls or occupied premises.')),
      solutions: rich(para('The materials and methods selected, how the work was phased, and the finished result.')),
      gallery: [{ image: p.cover, caption: 'Placeholder' }, { image: img.after }, { image: img.ceiling }, { image: img.wall }, { image: img.glass }],
      beforeAfter: i < 2 ? [{ label: 'Before and after', before: img.before, after: img.after }] : [],
      categories: p.cats,
      services: p.services.map((s) => serviceIds[s]),
      materialsUsed: p.materials,
      relatedProducts: p.products,
      location: { city: p.city, district: p.district as District, showLocation: true },
      client: { publicationAuthorised: false },
      completedAt: p.inProgress ? undefined : completedAt.toISOString(),
      completionStatus: p.inProgress ? 'in-progress' : 'completed',
      featured: i < 4,
      isDemo: true,
      _status: 'published',
    })
    projectIds.push(doc.id)
  }

  // --- FAQs ------------------------------------------------------------------
  const faqs = [
    { q: 'Do you provide installation as well as materials?', a: 'Yes. Most products can be supplied only, or supplied and installed by our team. Ask for an installation quotation.' },
    { q: 'How are quantities calculated?', a: 'Our online calculators give a preliminary estimate. Final quantities are confirmed after a site measurement.' },
    { q: 'Do you charge for site inspections?', a: 'Inspection terms depend on your location and project size. We confirm any charge before booking.' },
    { q: 'Which payment methods do you accept?', a: 'Bank transfer is available for all orders. Cash on delivery and pay-at-pickup depend on your location and order value – available options are shown at checkout.' },
    { q: 'Do you deliver outside Colombo?', a: 'Yes, we deliver island-wide. Delivery fees and timeframes are calculated at checkout from your district.' },
    { q: 'What is the difference between 600 mm and 2 ft ceiling grids?', a: 'Metric grids use a 600 mm module; imperial grids use 2 ft (609.6 mm). Tiles are not interchangeable between the two systems.' },
    { q: 'Can contractors open a trade account?', a: 'Yes. Apply for a trade account to receive trade pricing and bulk quotations once approved.' },
    { q: 'How long does installation take?', a: 'A typical apartment ceiling takes one to three days. We give a programme with every quotation.' },
  ]
  const faqIds: number[] = []
  for (const [i, f] of faqs.entries()) faqIds.push((await create(payload, 'faqs', { question: f.q, answer: rich(para(f.a)), sortOrder: i })).id)

  // --- Posts -----------------------------------------------------------------
  const daysAgo = (d: number) => new Date(Date.now() - d * 86_400_000).toISOString()
  const posts: { title: string; slug: string; type: Post['type']; image: number; tags: number[]; excerpt: string; body: LexicalNode[]; products?: number[]; age: number }[] = [
    { title: 'Metric 600 mm vs imperial 2 ft ceiling grids', slug: 'metric-vs-imperial-ceiling-grids', type: 'comparison', image: img.grid, tags: [tags.ceilings, tags.office], excerpt: 'Why tiles from one system will not fit the other, and how to check what you have.', products: ids('DEMO-MF-595', 'DEMO-GT-603'), age: 5, body: [h2('Two systems that look alike'), para('Metric grids are built on a 600 mm module; imperial grids on 2 ft (609.6 mm). The 9.6 mm difference is enough that tiles will not sit correctly in the wrong grid.'), h2('How to check'), list(['Measure the centre-to-centre spacing of the main tees.', 'Measure an existing tile edge to edge.', 'Check any labels on spare tiles.'])] },
    { title: 'How to measure a room for ceiling panels', slug: 'how-to-measure-for-ceiling-panels', type: 'guide', image: img.ceiling, tags: [tags.ceilings, tags.home], excerpt: 'A five-minute guide to getting the measurements we need for an accurate estimate.', products: ids('DEMO-UPVC-200-WHT'), age: 12, body: [h2('What you need'), list(['A tape measure or laser measure', 'Paper and pen', 'A photo of the room']), h2('Steps'), list(['Measure the longest wall.', 'Measure the wall at right angles to it.', 'Note any beams, bulkheads or light points.', 'Use our ceiling calculator for a preliminary estimate.'])] },
    { title: 'Caring for UPVC and PVC panels', slug: 'caring-for-upvc-pvc-panels', type: 'maintenance', image: img.ceiling, tags: [tags.maintenance, tags.ceilings], excerpt: 'Simple cleaning and care to keep panels looking new for years.', age: 20, body: [h2('Routine cleaning'), para('Wipe with a damp cloth and mild detergent. Avoid abrasive pads and solvent cleaners.'), h2('In kitchens'), para('Clean grease build-up regularly; a diluted degreaser is suitable for most panels – test on an offcut first.')] },
    { title: 'Five ways to use fluted panels', slug: 'five-ways-fluted-panels', type: 'inspiration', image: img.wall, tags: [tags.walls, tags.home], excerpt: 'Feature walls, headboards, reception counters and more.', products: ids('DEMO-WPC-FL-WAL'), age: 8, body: [h2('Ideas'), list(['Behind the television', 'As a full-height headboard', 'On a reception counter', 'Around a column', 'As a ceiling feature strip'])] },
    { title: 'Bringing warmth to offices with louvres', slug: 'warmth-offices-louvres', type: 'inspiration', image: img.louvre, tags: [tags.walls, tags.office], excerpt: 'How timber-look louvres soften open-plan workspaces.', products: ids('DEMO-WPC-LV-TEAK'), age: 15, body: [para('Slatted louvres add texture and warmth, and can conceal services or define zones without closing off space.')] },
    { title: 'Glass partitions that keep offices bright', slug: 'glass-partitions-bright-offices', type: 'inspiration', image: img.glass, tags: [tags.glass, tags.office], excerpt: 'Private meeting rooms without losing daylight.', products: ids('DEMO-PART-GLS'), age: 25, body: [para('Full-height glazing lets light reach the centre of the floor plate while giving meeting rooms acoustic separation. Manifestation film adds privacy and safety.')] },
    { title: 'Gypsum vs PVC ceilings: which suits your home?', slug: 'gypsum-vs-pvc-ceilings', type: 'comparison', image: img.gypsum, tags: [tags.ceilings, tags.home], excerpt: 'Cost, moisture resistance, finish and maintenance compared.', products: ids('DEMO-GB-9', 'DEMO-UPVC-200-WHT'), age: 30, body: [h2('Quick comparison'), list(['Moisture: PVC/UPVC performs better in wet areas.', 'Finish: gypsum gives a seamless, paintable surface.', 'Installation: PVC is faster; gypsum needs jointing and painting.'])] },
    { title: 'Showroom open for material samples (demo news)', slug: 'demo-showroom-samples', type: 'news', image: img.retail, tags: [], excerpt: 'Demonstration news post – replace or delete.', age: 2, body: [para('This is a placeholder news article to show the layout.')] },
  ]
  for (const p of posts) {
    await create(payload, 'posts', {
      title: p.title,
      slug: p.slug,
      type: p.type,
      excerpt: p.excerpt,
      heroImage: p.image,
      tags: p.tags,
      relatedProducts: p.products ?? [],
      content: rich(...p.body, para('Demonstration article. Replace with your own expert content.')),
      authorName: `${COMPANY} team`,
      publishedAt: daysAgo(p.age),
      isDemo: true,
      _status: 'published',
    })
  }

  // --- Pages -----------------------------------------------------------------
  const DRAFT_NOTICE = 'DRAFT FOR LEGAL REVIEW – this sample text must be reviewed and adapted by the business and a qualified adviser before launch.'
  await create(payload, 'pages', {
    title: 'About us',
    slug: 'about',
    layout: [
      { blockType: 'hero', eyebrow: `About ${COMPANY}`, heading: 'Interiors, supplied and installed by one team.', subheading: `${COMPANY} supplies and installs ceilings, wall panels, glass, aluminium and partitions for homes and businesses across Sri Lanka.`, mediaType: 'image', image: img.office, height: 'medium', primaryCta: { label: 'Our services', href: '/services' }, secondaryCta: { label: 'Contact us', href: '/contact' } },
      { blockType: 'richText', theme: 'light', content: rich(h2('Who we are'), para(`${COMPANY} brings material supply and professional installation together, so clients deal with one accountable team from first measurement to final handover.`), para('Demonstration copy: tell your own story here – when you started, where you work and what makes your workmanship different. Avoid unverified claims, awards or statistics.')) },
      { blockType: 'trustAttributes', items: [{ icon: 'layers', title: 'Supply and installation', description: 'Materials and workmanship from one team.' }, { icon: 'ruler', title: 'Measured on site', description: 'Quantities confirmed before work starts.' }, { icon: 'handshake', title: 'Clear quotations', description: 'Itemised, with timelines.' }, { icon: 'shield', title: 'Careful sites', description: 'Protected, tidy and cleared at handover.' }] },
      { blockType: 'processTimeline', eyebrow: 'How we work', heading: 'From enquiry to handover', steps: [{ title: 'Enquiry', description: 'Tell us about your space.' }, { title: 'Site inspection', description: 'We measure and advise.' }, { title: 'Quotation', description: 'Itemised and transparent.' }, { title: 'Installation', description: 'Scheduled and supervised.' }, { title: 'Handover', description: 'Inspected together.' }] },
      { blockType: 'ctaBanner', heading: 'Planning a project?', body: 'Tell us about it and we will prepare a detailed quotation.', primaryCta: { label: 'Get a quote', href: '/request-quote' }, secondaryCta: { label: 'Book a site inspection', href: '/book-site-inspection' }, theme: 'dark' },
    ],
    _status: 'published',
  })
  await create(payload, 'pages', {
    title: 'Frequently asked questions',
    slug: 'faq',
    layout: [{ blockType: 'faq', heading: 'Answers to common questions', faqs: faqIds }, { blockType: 'contactForm', heading: 'Still have a question?', inquiryType: 'general', showContactDetails: true }],
    _status: 'published',
  })
  const legal = (title: string, slug: string, sections: [string, string[]][]) =>
    create(payload, 'pages', {
      title,
      slug,
      layout: [{ blockType: 'richText', theme: 'light', content: rich(para(DRAFT_NOTICE), ...sections.flatMap(([h, ps]) => [h2(h), ...ps.map(para)])) }],
      _status: 'published',
    })
  await legal('Privacy policy', 'privacy-policy', [
    ['Who we are', [`${COMPANY} ("we", "us") operates this website. Contact details are on our contact page.`]],
    ['What we collect', ['Contact details (name, email, phone), delivery and billing addresses, order and quotation history, project details and files you upload (such as plans and photographs), and technical data needed to run the site.']],
    ['Why we use it', ['To respond to enquiries, prepare quotations, process and deliver orders, arrange installations, meet legal and accounting obligations and, with your consent, measure site usage.']],
    ['Sharing', ['We share data only with service providers needed to run our business (payment, email, hosting and delivery partners) and where required by law. We do not sell personal data.']],
    ['Retention', ['Order and accounting records are kept as required by law; enquiries that do not proceed are deleted or anonymised after a reasonable period.']],
    ['Your rights', ['You can ask to access, correct or delete your personal data by contacting us.']],
    ['Cookies', ['Essential cookies keep the site and your cart working. Analytics cookies are used only with your consent, which you can change at any time.']],
  ])
  await legal('Terms and conditions', 'terms', [
    ['Orders', ['An order is accepted when we confirm it by email. Prices are in Sri Lankan rupees (LKR).']],
    ['Quotations', ['Quotations are valid until the date shown and are based on the information and measurements available at the time.']],
    ['Payment', ['Orders paid by bank transfer are processed once payment is received. Online payments are confirmed by our payment provider.']],
    ['Installation', ['Installation dates are agreed in advance. The site must be accessible and ready as described in the quotation.']],
    ['Liability', ['Nothing in these terms limits rights you have under Sri Lankan consumer law.']],
    ['Governing law', ['These terms are governed by the laws of Sri Lanka.']],
  ])
  await legal('Delivery policy', 'delivery-policy', [
    ['Delivery areas and fees', ['We deliver island-wide. The fee and estimated timeframe for your district are shown at checkout.']],
    ['Store pickup', ['Orders can be collected from our showroom once you receive a ready-for-pickup notice.']],
    ['On delivery', ['Please inspect goods on delivery and note any damage on the delivery note. Long panels and glass may need clear access and help unloading.']],
  ])
  await legal('Returns and refunds', 'refund-policy', [
    ['Returns', ['Unused stock items in their original condition may be returned within the period stated in our terms. Cut-to-size, made-to-measure and special-order items cannot be returned unless faulty.']],
    ['Damaged or faulty goods', ['Tell us as soon as possible with photographs; we will arrange a replacement or refund.']],
    ['Refunds', ['Approved refunds are paid to the original payment method or by bank transfer.']],
  ])

  // --- Globals ---------------------------------------------------------------
  const g = <S extends GlobalSlug>(slug: S, data: Partial<DataFromGlobalSlug<S>>) => payload.updateGlobal({ slug, data, overrideAccess: true, context: ctx } as never)
  await g('site-settings', { companyName: COMPANY, legalName: `${COMPANY} (Pvt) Ltd – demo, confirm legal name`, tagline: 'Premium interior solutions, designed and delivered.', offersFreeQuotations: true, demoNotice: true })
  await g('seo-settings', { titleTemplate: `%s | ${COMPANY}`, defaultTitle: `${COMPANY} – Ceilings, Wall Panels, Glass & Interior Solutions in Sri Lanka`, defaultDescription: `${COMPANY} supplies and installs ceilings, wall panels, glass, aluminium and partitions for homes and businesses across Sri Lanka.`, defaultImage: img.hero, localBusiness: { enabled: true, businessType: 'HomeAndConstructionBusiness', priceRange: 'Rs.' } })
  await g('header', {
    navItems: [
      { label: 'Products', href: '/products', megaMenu: 'products' },
      { label: 'Services', href: '/services', megaMenu: 'services' },
      { label: 'Projects', href: '/projects', megaMenu: 'none' },
      { label: 'Inspiration', href: '/inspiration', megaMenu: 'none' },
      { label: 'Contractors & Trade', href: '/contractors', megaMenu: 'none' },
      { label: 'About', href: '/about', megaMenu: 'none' },
      { label: 'Contact', href: '/contact', megaMenu: 'none' },
    ],
    ctaLabel: 'Get a Quote',
    ctaHref: '/request-quote',
    announcement: 'Island-wide delivery · Supply and installation across Sri Lanka',
  })
  await g('footer', {
    about: `${COMPANY} supplies and installs ceilings, wall panels, glass, aluminium and partitions for homes and businesses across Sri Lanka.`,
    columns: [
      { title: 'Shop', links: [{ label: 'All products', href: '/products' }, { label: 'Ceilings', href: '/products/category/ceilings' }, { label: 'Walls', href: '/products/category/walls' }, { label: 'Glass & aluminium', href: '/products/category/glass-aluminium' }, { label: 'Calculators', href: '/calculators' }] },
      { title: 'Services', links: [{ label: 'All services', href: '/services' }, { label: 'Book a site inspection', href: '/book-site-inspection' }, { label: 'Request a quote', href: '/request-quote' }, { label: 'Projects', href: '/projects' }] },
      { title: 'Trade', links: [{ label: 'Trade accounts', href: '/trade' }, { label: 'Subcontracting', href: '/subcontracting' }, { label: 'Join our installers', href: '/contractors/apply' }] },
      { title: 'Help', links: [{ label: 'FAQ', href: '/faq' }, { label: 'Track an order', href: '/track-order' }, { label: 'Delivery', href: '/delivery-policy' }, { label: 'Returns', href: '/refund-policy' }, { label: 'Contact', href: '/contact' }] },
    ],
    legalLinks: [{ label: 'Privacy', href: '/privacy-policy' }, { label: 'Terms', href: '/terms' }],
    copyright: `© ${COMPANY}. All rights reserved.`,
  })
  // Dummy contact details – deliberately non-working values, replace in Settings → Contact.
  await g('contact-settings', {
    phone: '+94 70 570 4651',
    whatsapp: '+94 70 570 4651',
    email: 'sheranrandika@gmail.com',
    salesEmail: 'sheranrandika@gmail.com',
    address: { line1: 'No. 48G, Pallekanda Road', city: 'Walasmulla', district: 'hambantota', postalCode: '82450' },
    geo: { latitude: 6.1516, longitude: 80.6937 },
    openingHours: [
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:30', closes: '17:30' },
      { days: ['Saturday'], opens: '09:00', closes: '14:00' },
    ],
    serviceAreasText: 'Material supply island-wide. Installation in Colombo, Gampaha, Kalutara, Kandy and Galle – ask us about other districts.',
  })
  await g('business-settings', { taxRateBps: 0, pricesIncludeTax: true, quotationValidityDays: 30, quotationTerms: '50 % advance on confirmation; balance on completion. Prices valid until the date shown. (Demo terms – replace.)' })
  await g('payment-settings', {
    bankTransferEnabled: true,
    bankAccounts: [{ bankName: 'Demo Bank PLC (replace)', branch: 'Colombo', accountName: `${COMPANY} (Pvt) Ltd`, accountNumber: '0000 0000 0000' }],
    bankTransferInstructions: 'Use your order reference as the payment reference and email the slip to us. (Demo account – do not pay.)',
    codEnabled: true,
    payAtPickupEnabled: true,
    payhereEnabled: false,
  })
  await g('delivery-settings', { pickupEnabled: true, pickupLocation: `${COMPANY} showroom, Colombo 05 (demo)`, deliverOutsideZones: false })

  await g('homepage', {
    layout: [
      { blockType: 'hero', eyebrow: COMPANY, heading: 'Premium Interior Solutions, Designed and Delivered.', subheading: 'Ceilings, wall panels, glass, aluminium, partitions and complete commercial interiors – supplied and professionally installed.', mediaType: 'image', image: img.hero, height: 'full', primaryCta: { label: 'Explore products', href: '/products' }, secondaryCta: { label: 'Get a free quote', href: '/request-quote' }, tertiaryCta: { label: 'Book a site inspection', href: '/book-site-inspection' } },
      { blockType: 'trustAttributes', items: [{ icon: 'layers', title: 'Supply and installation', description: 'Materials and workmanship from one team.' }, { icon: 'ruler', title: 'Measured on site', description: 'Quantities confirmed before work starts.' }, { icon: 'building', title: 'Homes and businesses', description: 'Residential and commercial projects.' }, { icon: 'truck', title: 'Island-wide supply', description: 'Delivery options shown at checkout.' }] },
      { blockType: 'solutionTiles', eyebrow: 'Solutions', heading: 'Solutions for every surface', tiles: [{ title: 'Ceilings', description: 'Panels, grids and gypsum', image: img.ceiling, href: '/products/category/ceilings' }, { title: 'Walls', description: 'Panels, louvres and cladding', image: img.wall, href: '/products/category/walls' }, { title: 'Glass & aluminium', description: 'Doors, screens, shopfronts', image: img.glass, href: '/products/category/glass-aluminium' }, { title: 'Partitions', description: 'Glass and gypsum', image: img.office, href: '/products/category/partitions' }, { title: 'Hardware', description: 'Handles and fittings', image: img.hardware, href: '/products/category/hardware' }, { title: 'Commercial interiors', description: 'Complete fit-outs', image: img.retail, href: '/services/commercial-fit-out' }] },
      { blockType: 'productGrid', eyebrow: 'Shop', heading: 'Featured materials', source: 'featured', limit: 8 },
      { blockType: 'beforeAfter', eyebrow: 'Transformations', heading: 'Before and after', items: [{ title: 'Apartment ceiling (demo)', before: img.before, after: img.after, project: projectIds[0] }] },
      { blockType: 'projectShowcase', eyebrow: 'Portfolio', heading: 'Recent projects', limit: 4 },
      { blockType: 'ctaBanner', heading: 'Contractors, architects and developers', body: 'Trade accounts, bulk quotations and subcontracting for interior packages.', primaryCta: { label: 'Trade accounts', href: '/trade' }, secondaryCta: { label: 'Send a tender', href: '/subcontracting' }, theme: 'dark' },
      { blockType: 'processTimeline', eyebrow: 'How it works', heading: 'From enquiry to handover', steps: [{ title: 'Enquiry', description: 'Tell us about your space.' }, { title: 'Site inspection', description: 'We measure and advise.' }, { title: 'Material selection', description: 'Choose finishes with our team.' }, { title: 'Quotation', description: 'Itemised and transparent.' }, { title: 'Installation', description: 'Scheduled and supervised.' }, { title: 'Handover', description: 'Inspected together, site cleared.' }] },
      { blockType: 'materialCalculator', eyebrow: 'Plan', heading: 'Estimate your materials', calculator: 'all' },
      { blockType: 'faq', eyebrow: 'FAQ', heading: 'Common questions', faqs: faqIds.slice(0, 5) },
      { blockType: 'relatedArticles', eyebrow: 'Guides', heading: 'Ideas and advice', limit: 3 },
      { blockType: 'ctaBanner', heading: 'Let’s Build Something Exceptional.', body: 'Tell us about your project and we will prepare a detailed quotation.', primaryCta: { label: 'Get a quote', href: '/request-quote' }, secondaryCta: { label: 'Book a site inspection', href: '/book-site-inspection' }, theme: 'light' },
    ],
    _status: 'published',
  })

  payload.logger.info(`Seed complete: ${products.length} products, ${serviceData.length} services, ${projectData.length} projects, ${posts.length} articles. Demo records are flagged “Demo” in the admin.`)
  await flushSiteCache(payload)
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })
