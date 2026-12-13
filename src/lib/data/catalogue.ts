import 'server-only'

import type { Where } from 'payload'

import { unstable_cache } from 'next/cache'

import type { Availability } from '@/collections/commerce/catalogue'
import type { Brand, Category, Media, Product, ProductVariant } from '@/payload-types'
import { getPayloadClient } from './payload'
import { fileUrl } from '@/hooks/relative-media-url'

/**
 * Catalogue reads. Products are queried with overrideAccess (to read stock for
 * the availability label) but always constrained to published documents, and
 * every result is mapped to a DTO so stock counts and trade prices never reach
 * client components.
 */

export type MediaDTO = { url: string; alt: string; width?: number | null; height?: number | null; card?: string | null; thumb?: string | null; large?: string | null }

export function toMedia(m: unknown): MediaDTO | null {
  if (!m || typeof m !== 'object') return null
  const media = m as Media
  if (!media.url) return null
  return {
    url: fileUrl(media.url)!,
    alt: media.alt ?? '',
    width: media.width,
    height: media.height,
    card: fileUrl(media.sizes?.card?.url),
    thumb: fileUrl(media.sizes?.thumbnail?.url),
    large: fileUrl(media.sizes?.desktop?.url ?? media.sizes?.tablet?.url),
  }
}

export type ProductCardDTO = {
  id: number
  slug: string
  title: string
  sku: string
  image: MediaDTO | null
  material?: string | null
  finish?: string | null
  colour?: string | null
  sellingMode: Product['sellingMode']
  pricingUnit: Product['pricingUnit']
  priceMinor: number | null
  salePriceMinor: number | null
  availability: Availability
  variantCount: number
  brand?: string | null
  isDemo: boolean
}

function activeSale(p: { salePriceMinor?: number | null; saleEndsAt?: string | null }) {
  if (p.salePriceMinor == null) return null
  if (p.saleEndsAt && new Date(p.saleEndsAt) < new Date()) return null
  return p.salePriceMinor
}

export function toProductCard(p: Product): ProductCardDTO {
  const variants = (p.variants?.docs ?? []) as (number | ProductVariant)[]
  return {
    id: p.id,
    slug: p.slug ?? '',
    title: p.title,
    sku: p.sku,
    image: toMedia(Array.isArray(p.images) ? p.images[0] : null),
    material: p.material,
    finish: p.finish,
    colour: p.colour,
    sellingMode: p.sellingMode,
    pricingUnit: p.pricingUnit,
    priceMinor: p.sellingMode === 'request-price' ? null : (p.priceMinor ?? null),
    salePriceMinor: p.sellingMode === 'request-price' ? null : activeSale(p),
    availability: (p.availability as Availability) ?? 'in-stock',
    variantCount: variants.length,
    brand: p.brand && typeof p.brand === 'object' ? (p.brand as Brand).name : null,
    isDemo: Boolean(p.isDemo),
  }
}

const published: Where = { _status: { equals: 'published' } }

export const getAllCategories = unstable_cache(
  async () => {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({ collection: 'categories', limit: 500, depth: 1, sort: 'sortOrder', overrideAccess: false })
    return docs
  },
  ['all-categories'],
  { tags: ['categories'], revalidate: 3600 },
)

export function descendantIds(all: Category[], rootId: number): number[] {
  const out = new Set<number>([rootId])
  let added = true
  while (added) {
    added = false
    for (const c of all) {
      const parent = typeof c.parent === 'object' ? c.parent?.id : c.parent
      if (parent && out.has(parent) && !out.has(c.id)) {
        out.add(c.id)
        added = true
      }
    }
  }
  return [...out]
}

export function categoryTrail(all: Category[], id: number): Category[] {
  const trail: Category[] = []
  let current = all.find((c) => c.id === id)
  let guard = 0
  while (current && guard++ < 10) {
    trail.unshift(current)
    const parent = typeof current.parent === 'object' ? current.parent?.id : current.parent
    current = parent ? all.find((c) => c.id === parent) : undefined
  }
  return trail
}

export type ProductFilters = {
  q?: string
  category?: string
  brand?: string[]
  material?: string[]
  finish?: string[]
  colour?: string[]
  application?: string[]
  mode?: string[]
  minPrice?: number
  maxPrice?: number
  thickness?: number[]
  availability?: 'in-stock'
  sort?: 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'name'
  page?: number
}

const SORTS: Record<NonNullable<ProductFilters['sort']>, string | string[]> = {
  featured: ['-featured', 'title'],
  newest: '-createdAt',
  'price-asc': 'priceMinor',
  'price-desc': '-priceMinor',
  name: 'title',
}

export const PAGE_SIZE = 24

export async function findProducts(filters: ProductFilters) {
  const payload = await getPayloadClient()
  const and: Where[] = [published]

  if (filters.category) {
    const all = await getAllCategories()
    const cat = all.find((c) => c.slug === filters.category)
    if (cat) and.push({ categories: { in: descendantIds(all, cat.id) } })
    else and.push({ id: { equals: -1 } })
  }
  if (filters.brand?.length) {
    const { docs } = await payload.find({ collection: 'brands', where: { slug: { in: filters.brand } }, limit: 50, depth: 0 })
    and.push({ brand: { in: docs.map((b) => b.id) } })
  }
  if (filters.material?.length) and.push({ material: { in: filters.material } })
  if (filters.finish?.length) and.push({ finish: { in: filters.finish } })
  if (filters.colour?.length) and.push({ colourFamily: { in: filters.colour } })
  if (filters.application?.length) and.push({ applicationAreas: { in: filters.application } })
  if (filters.mode?.length) and.push({ sellingMode: { in: filters.mode } })
  if (filters.thickness?.length) and.push({ 'dimensions.thicknessMm': { in: filters.thickness } })
  if (filters.minPrice != null) and.push({ priceMinor: { greater_than_equal: filters.minPrice } })
  if (filters.maxPrice != null) and.push({ priceMinor: { less_than_equal: filters.maxPrice } })
  if (filters.availability === 'in-stock') {
    // Approximation for filtering (reservations are checked again in the cart).
    and.push({ sellingMode: { equals: 'retail' } })
    and.push({ or: [{ trackInventory: { equals: false } }, { stockQuantity: { greater_than: 0 } }] })
  }
  if (filters.q) {
    const q = filters.q.slice(0, 80)
    and.push({ or: [{ title: { like: q } }, { sku: { like: q } }, { shortDescription: { like: q } }] })
  }

  const res = await payload.find({
    collection: 'products',
    where: { and },
    sort: SORTS[filters.sort ?? 'featured'],
    limit: PAGE_SIZE,
    page: Math.max(1, filters.page ?? 1),
    depth: 1,
    draft: false,
    overrideAccess: true,
    joins: { variants: { limit: 50, where: { active: { equals: true } } } },
    select: productCardSelect,
  })
  return { ...res, docs: res.docs.map((d) => toProductCard(d as Product)) }
}

export const productCardSelect = {
  title: true,
  slug: true,
  sku: true,
  images: true,
  material: true,
  finish: true,
  colour: true,
  sellingMode: true,
  pricingUnit: true,
  priceMinor: true,
  salePriceMinor: true,
  saleEndsAt: true,
  trackInventory: true,
  stockQuantity: true,
  reservedQuantity: true,
  lowStockThreshold: true,
  leadTime: true,
  brand: true,
  variants: true,
  isDemo: true,
  availability: true,
} as const

/** Facet values present in the published catalogue (for filter UIs). */
export const getFacets = unstable_cache(
  async () => {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({
      collection: 'products',
      where: published,
      limit: 2000,
      depth: 1,
      draft: false,
      overrideAccess: false,
      select: { material: true, finish: true, colourFamily: true, applicationAreas: true, brand: true, dimensions: true, priceMinor: true, sellingMode: true },
    })
    const uniq = <T,>(arr: (T | null | undefined)[]) => [...new Set(arr.filter((v): v is T => v != null && v !== ''))]
    const brands = new Map<string, string>()
    for (const d of docs) if (d.brand && typeof d.brand === 'object') brands.set(d.brand.slug ?? String(d.brand.id), d.brand.name)
    const prices = docs.map((d) => d.priceMinor).filter((p): p is number => typeof p === 'number')
    return {
      materials: uniq(docs.map((d) => d.material)),
      finishes: uniq(docs.map((d) => d.finish)),
      colours: uniq(docs.map((d) => d.colourFamily)),
      applications: uniq(docs.flatMap((d) => d.applicationAreas ?? [])),
      thicknesses: uniq(docs.map((d) => d.dimensions?.thicknessMm)).sort((a, b) => a - b),
      brands: [...brands.entries()].map(([slug, name]) => ({ slug, name })),
      priceRange: prices.length ? { min: Math.min(...prices), max: Math.max(...prices) } : null,
    }
  },
  ['product-facets'],
  { tags: ['products'], revalidate: 3600 },
)

export type VariantDTO = {
  id: number
  title: string
  sku: string
  options: { name: string; value: string }[]
  swatchColour?: string | null
  swatch?: MediaDTO | null
  images: MediaDTO[]
  priceMinor: number | null
  salePriceMinor: number | null
  availability: Availability
  lengthMm?: number | null
}

export async function getProductBySlug(slug: string, draft = false) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'products',
    where: draft ? { slug: { equals: slug } } : { and: [{ slug: { equals: slug } }, published] },
    limit: 1,
    depth: 2,
    draft,
    overrideAccess: true,
    joins: { variants: { limit: 100, where: { active: { equals: true } } } },
  })
  const p = docs[0] as Product | undefined
  if (!p) return null

  const variants: VariantDTO[] = ((p.variants?.docs ?? []) as ProductVariant[])
    .filter((v) => typeof v === 'object')
    .map((v) => ({
      id: v.id,
      title: v.title,
      sku: v.sku,
      options: (v.options ?? []).map((o) => ({ name: o.name, value: o.value })),
      swatchColour: v.swatchColour,
      swatch: toMedia(v.swatchImage),
      images: (v.images ?? []).map(toMedia).filter((m): m is MediaDTO => Boolean(m)),
      priceMinor: p.sellingMode === 'request-price' ? null : (v.priceMinor ?? p.priceMinor ?? null),
      salePriceMinor: p.sellingMode === 'request-price' ? null : (activeSale(v) ?? (v.priceMinor == null ? activeSale(p) : null)),
      availability: (v.availability as Availability) ?? 'in-stock',
      lengthMm: v.lengthMm,
    }))

  // Strip staff-only data before anything leaves this module.
  const { tradePrices: _t, stockQuantity: _s, reservedQuantity: _r, lowStockThreshold: _l, ...safe } = p
  return { product: safe as Omit<Product, 'tradePrices' | 'stockQuantity' | 'reservedQuantity' | 'lowStockThreshold'>, card: toProductCard(p), variants }
}

export async function getProductCards(ids: number[]) {
  if (!ids.length) return []
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'products',
    where: { and: [{ id: { in: ids } }, published] },
    limit: ids.length,
    depth: 1,
    draft: false,
    overrideAccess: true,
    joins: { variants: { limit: 50 } },
    select: productCardSelect,
  })
  return docs.map((d) => toProductCard(d as Product))
}

export async function getFeaturedProducts(limit = 8, categorySlug?: string) {
  if (categorySlug) return (await findProducts({ category: categorySlug })).docs.slice(0, limit)
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'products',
    where: { and: [published, { featured: { equals: true } }] },
    limit,
    depth: 1,
    draft: false,
    overrideAccess: true,
    joins: { variants: { limit: 50 } },
    select: productCardSelect,
  })
  return docs.map((d) => toProductCard(d as Product))
}
