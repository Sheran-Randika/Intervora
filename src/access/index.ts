import type { Access, FieldAccess, Where } from 'payload'

import { hasRole, isCustomer, isStaff, type Role } from './roles'

export * from './roles'

/**
 * Access building blocks. Every collection composes these – there is no
 * UI-only permission logic anywhere in the application.
 */

export const anyone: Access = () => true
export const nobody: Access = () => false

export const staff: Access = ({ req: { user } }) => isStaff(user)

export const roles =
  (...allowed: Role[]): Access =>
  ({ req: { user } }) =>
    hasRole(user, ...allowed)

export const superAdmin: Access = ({ req: { user } }) => hasRole(user, 'super-admin')

/** Published documents for the public, everything for the listed roles. */
export const publishedOr =
  (...allowed: Role[]): Access =>
  ({ req: { user } }) => {
    if (hasRole(user, ...allowed)) return true
    return { _status: { equals: 'published' } }
  }

/** Public read for documents flagged `isPublic`/`published` via a custom field. */
export const whereOr =
  (where: Where, ...allowed: Role[]): Access =>
  ({ req: { user } }) =>
    hasRole(user, ...allowed) ? true : where

/**
 * Staff with one of `allowed` roles see everything; a logged-in customer sees
 * only documents whose `field` relationship points at them.
 */
export const staffOrOwner =
  (field: string, ...allowed: Role[]): Access =>
  ({ req: { user } }) => {
    if (hasRole(user, ...allowed)) return true
    if (isCustomer(user)) return { [field]: { equals: user.id } } as Where
    return false
  }

/**
 * A user may operate on their own account document only. The auth collection is
 * compared too – IDs are per-table, so staff user #1 is not customer #1.
 */
export const selfOrRoles =
  (collection: 'users' | 'customers', ...allowed: Role[]): Access =>
  ({ req: { user }, id }) => {
    if (hasRole(user, ...allowed)) return true
    if (!user || user.collection !== collection) return false
    if (id !== undefined) return String(id) === String(user.id)
    return { id: { equals: user.id } }
  }

// ----- Field-level -----

export const fieldRoles =
  (...allowed: Role[]): FieldAccess =>
  ({ req: { user } }) =>
    hasRole(user, ...allowed)

export const fieldStaff: FieldAccess = ({ req: { user } }) => isStaff(user)

export const fieldSuperAdmin: FieldAccess = ({ req: { user } }) => hasRole(user, 'super-admin')

// ----- Role groups -----

export const CONTENT: Role[] = ['content-manager']
export const SALES: Role[] = ['sales-manager']
export const INVENTORY: Role[] = ['inventory-manager']
export const PROJECTS: Role[] = ['project-manager']
export const CATALOGUE: Role[] = ['content-manager', 'inventory-manager', 'sales-manager']
export const OPERATIONS: Role[] = ['sales-manager', 'project-manager']
