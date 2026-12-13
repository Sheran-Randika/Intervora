export const STAFF_ROLES = [
  { label: 'Super admin', value: 'super-admin' },
  { label: 'Content manager', value: 'content-manager' },
  { label: 'Sales manager', value: 'sales-manager' },
  { label: 'Inventory manager', value: 'inventory-manager' },
  { label: 'Project manager', value: 'project-manager' },
  { label: 'Contractor', value: 'contractor' },
] as const

export type StaffRole = (typeof STAFF_ROLES)[number]['value']

export const CUSTOMER_ROLES = [
  { label: 'Customer', value: 'customer' },
  { label: 'Trade customer', value: 'trade-customer' },
] as const

export type CustomerRole = (typeof CUSTOMER_ROLES)[number]['value']
export type Role = StaffRole | CustomerRole

/** Minimal shape shared by both auth collections. */
export type AuthUser = {
  id: number | string
  collection: 'users' | 'customers'
  roles?: (Role | null)[] | null
  email?: string
}

export function isUser(user: unknown): user is AuthUser {
  return Boolean(user && typeof user === 'object' && 'collection' in user)
}

export function hasRole(user: unknown, ...roles: Role[]): boolean {
  if (!isUser(user)) return false
  const userRoles = user.roles ?? []
  return userRoles.some((r) => r && (r === 'super-admin' || roles.includes(r)))
}

export function isStaff(user: unknown): boolean {
  return isUser(user) && user.collection === 'users' && (user.roles ?? []).some((r) => r && r !== 'contractor')
}

export function isCustomer(user: unknown): user is AuthUser & { collection: 'customers' } {
  return isUser(user) && user.collection === 'customers'
}

export function isTradeCustomer(user: unknown): boolean {
  return isCustomer(user) && (user.roles ?? []).includes('trade-customer')
}

export function isContractorUser(user: unknown): boolean {
  return isUser(user) && user.collection === 'users' && (user.roles ?? []).includes('contractor')
}
