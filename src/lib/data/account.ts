import 'server-only'

import type { CollectionSlug, Where } from 'payload'

import { getCustomer, getPayloadClient } from './payload'

/**
 * Account reads always run as the signed-in customer with overrideAccess: false,
 * so collection access rules (owner-only) decide what is returned.
 */
export async function asCustomer() {
  const customer = await getCustomer()
  if (!customer) throw new Error('UNAUTHENTICATED')
  return { payload: await getPayloadClient(), customer, user: { ...customer, collection: 'customers' as const } }
}

export async function findOwn<T>(collection: CollectionSlug, opts: { where?: Where; limit?: number; page?: number; sort?: string; depth?: number } = {}) {
  const { payload, user } = await asCustomer()
  const res = await payload.find({ collection, where: opts.where, limit: opts.limit ?? 20, page: opts.page ?? 1, sort: opts.sort ?? '-createdAt', depth: opts.depth ?? 0, overrideAccess: false, user })
  return res as unknown as { docs: T[]; totalDocs: number; totalPages: number; page: number }
}
