import 'server-only'

import type { CollectionSlug, Where } from 'payload'

import { unstable_cache } from 'next/cache'

import type { Faq, Post, Project, Service, Testimonial } from '@/payload-types'
import { getPayloadClient } from './payload'

const published: Where = { _status: { equals: 'published' } }

async function findBySlug<T>(collection: CollectionSlug, slug: string, draft: boolean, depth = 2): Promise<T | null> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    limit: 1,
    depth,
    draft,
    // Draft previews are authorised by the preview route; public reads respect access control.
    overrideAccess: draft,
  })
  return (docs[0] as T) ?? null
}

export const getPageBySlug = (slug: string, draft = false) =>
  draft
    ? findBySlug<import('@/payload-types').Page>('pages', slug, true)
    : unstable_cache(() => findBySlug<import('@/payload-types').Page>('pages', slug, false), ['page', slug], { tags: ['pages'], revalidate: 3600 })()

export const getServiceBySlug = (slug: string, draft = false) =>
  draft ? findBySlug<Service>('services', slug, true, 3) : unstable_cache(() => findBySlug<Service>('services', slug, false, 3), ['service', slug], { tags: ['services', 'products', 'projects'], revalidate: 3600 })()

export const getProjectBySlug = (slug: string, draft = false) =>
  draft ? findBySlug<Project>('projects', slug, true) : unstable_cache(() => findBySlug<Project>('projects', slug, false), ['project', slug], { tags: ['projects'], revalidate: 3600 })()

export const getPostBySlug = (slug: string, draft = false) =>
  draft ? findBySlug<Post>('posts', slug, true) : unstable_cache(() => findBySlug<Post>('posts', slug, false), ['post', slug], { tags: ['posts'], revalidate: 3600 })()

export const getServices = unstable_cache(
  async (): Promise<Service[]> => {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({ collection: 'services', where: published, sort: 'sortOrder', limit: 50, depth: 1, draft: false, overrideAccess: false })
    return docs
  },
  ['services-all'],
  { tags: ['services'], revalidate: 3600 },
)

export type ProjectQuery = { category?: string; service?: string; district?: string; page?: number; featured?: boolean; limit?: number; ids?: number[] }

export async function findProjects(q: ProjectQuery = {}) {
  const payload = await getPayloadClient()
  const and: Where[] = [published]
  if (q.ids?.length) and.push({ id: { in: q.ids } })
  if (q.featured) and.push({ featured: { equals: true } })
  if (q.district) and.push({ 'location.district': { equals: q.district } }, { 'location.showLocation': { equals: true } })
  if (q.category) {
    const { docs } = await payload.find({ collection: 'project-categories', where: { slug: { equals: q.category } }, limit: 1, depth: 0 })
    and.push({ categories: { in: docs.map((d) => d.id).concat(-1) } })
  }
  if (q.service) {
    const { docs } = await payload.find({ collection: 'services', where: { slug: { equals: q.service } }, limit: 1, depth: 0, overrideAccess: false })
    and.push({ services: { in: docs.map((d) => d.id).concat(-1) } })
  }
  return payload.find({
    collection: 'projects',
    where: { and },
    sort: ['-featured', '-completedAt'],
    limit: q.limit ?? 12,
    page: q.page ?? 1,
    depth: 1,
    draft: false,
    overrideAccess: false,
    select: { title: true, slug: true, summary: true, coverImage: true, categories: true, location: true, completedAt: true, isDemo: true, featured: true },
  })
}

export const getProjectCategories = unstable_cache(
  async () => {
    const payload = await getPayloadClient()
    return (await payload.find({ collection: 'project-categories', sort: 'sortOrder', limit: 100, depth: 0 })).docs
  },
  ['project-categories'],
  { tags: ['projects'], revalidate: 3600 },
)

export async function findPosts(q: { type?: string; page?: number; limit?: number; ids?: number[] } = {}) {
  const payload = await getPayloadClient()
  const and: Where[] = [published]
  if (q.type) and.push({ type: { equals: q.type } })
  if (q.ids?.length) and.push({ id: { in: q.ids } })
  return payload.find({
    collection: 'posts',
    where: { and },
    sort: '-publishedAt',
    limit: q.limit ?? 12,
    page: q.page ?? 1,
    depth: 1,
    draft: false,
    overrideAccess: false,
    select: { title: true, slug: true, excerpt: true, heroImage: true, type: true, publishedAt: true, isDemo: true },
  })
}

/** Approved, consented testimonials only (enforced by collection access). */
export async function getTestimonials(ids?: number[]): Promise<Testimonial[]> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'testimonials',
    where: ids?.length ? { id: { in: ids } } : {},
    limit: 12,
    depth: 1,
    overrideAccess: false,
  })
  return docs
}

export async function getFaqs(where: Where = {}): Promise<Faq[]> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'faqs', where, sort: 'sortOrder', limit: 50, depth: 0, overrideAccess: false })
  return docs
}
