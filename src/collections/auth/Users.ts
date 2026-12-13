import type { CollectionConfig } from 'payload'

import { fieldSuperAdmin, isStaff, isUser, selfOrRoles, STAFF_ROLES, superAdmin } from '@/access'
import { auditFields } from '@/hooks/audit'

/** Staff and contractor accounts. The only collection that can use /admin. */
export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Staff user', plural: 'Staff users' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'roles', 'updatedAt'],
    group: 'Settings',
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    tokenExpiration: 60 * 60 * 8,
    cookies: {
      sameSite: 'Lax',
      secure: process.env.NODE_ENV === 'production',
    },
  },
  access: {
    // Contractors can log in to see their assignments; customers never reach /admin.
    admin: ({ req: { user } }) => isUser(user) && user.collection === 'users' && (user.roles ?? []).length > 0,
    // Staff can see colleagues (needed for assignment pickers); contractors only themselves.
    read: (args) => isStaff(args.req.user) || selfOrRoles('users', 'super-admin')(args),
    create: superAdmin,
    update: selfOrRoles('users', 'super-admin'),
    delete: superAdmin,
    unlock: superAdmin,
  },
  hooks: {
    afterChange: [auditFields('users', ['roles', 'email'])],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      required: true,
      saveToJWT: true,
      options: [...STAFF_ROLES],
      defaultValue: ['content-manager'],
      // Only super admins may grant or remove roles – including on their own account.
      access: { create: fieldSuperAdmin, update: fieldSuperAdmin },
      admin: { position: 'sidebar' },
    },
    { name: 'phone', type: 'text' },
    {
      name: 'contractor',
      type: 'relationship',
      relationTo: 'contractors',
      admin: {
        condition: (data) => Array.isArray(data?.roles) && data.roles.includes('contractor'),
        description: 'Links a contractor login to its approved contractor profile.',
      },
      access: { update: fieldSuperAdmin, create: fieldSuperAdmin },
    },
  ],
  timestamps: true,
}
