import type { Access, CollectionConfig, Where } from 'payload'

import { fieldRoles, hasRole, isContractorUser, nobody, OPERATIONS, PROJECTS, roles, superAdmin } from '@/access'
import { districtOptions } from '@/lib/localisation/sri-lanka'
import { generateReference } from '@/lib/utils/reference'
import { demoField, moneyField } from '@/fields'
import { auditFields } from '@/hooks/audit'
import { contactGroup } from '../shared/address'

export const SPECIALISATIONS = [
  { label: 'Ceiling (UPVC / PVC / i-Panel)', value: 'ceiling-panels' },
  { label: 'Suspended / grid ceilings', value: 'grid-ceilings' },
  { label: 'Gypsum ceilings & partitions', value: 'gypsum' },
  { label: 'Wall panels & cladding', value: 'wall-panels' },
  { label: 'Glass doors & partitions', value: 'glass' },
  { label: 'Aluminium fabrication', value: 'aluminium' },
  { label: 'Office fit-out', value: 'office-fitout' },
  { label: 'Electrical (lighting integration)', value: 'electrical' },
  { label: 'Painting & finishing', value: 'finishing' },
]

const contractorIdOf = (user: unknown): number | null => {
  const c = (user as { contractor?: number | { id: number } | null } | null)?.contractor
  return c == null ? null : typeof c === 'object' ? c.id : c
}

export const Contracts: CollectionConfig = {
  slug: 'contracts',
  admin: {
    group: 'Quotations and contracts',
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'title', 'status', 'valueMinor', 'startDate', 'projectManager'],
  },
  access: { read: roles(...OPERATIONS), create: roles(...OPERATIONS), update: roles(...OPERATIONS), delete: superAdmin },
  hooks: {
    beforeChange: [
      ({ data, operation }) => {
        if (operation === 'create' && !data.reference) data.reference = generateReference('CT')
        return data
      },
    ],
    afterChange: [auditFields('contracts', ['status', 'valueMinor'])],
  },
  fields: [
    { name: 'reference', type: 'text', unique: true, index: true, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'title', type: 'text', required: true },
    {
      name: 'type',
      type: 'select',
      defaultValue: 'direct',
      options: [
        { label: 'Direct contract', value: 'direct' },
        { label: 'Subcontract (we are the subcontractor)', value: 'subcontract' },
      ],
    },
    { name: 'quotation', type: 'relationship', relationTo: 'quotations', index: true },
    { name: 'quoteRequest', type: 'relationship', relationTo: 'quote-requests' },
    { name: 'subcontractOpportunity', type: 'relationship', relationTo: 'subcontract-opportunities' },
    { name: 'customer', type: 'relationship', relationTo: 'customers', index: true },
    contactGroup('client'),
    moneyField('valueMinor', { label: 'Contract value', required: true }),
    {
      type: 'row',
      fields: [
        { name: 'startDate', type: 'date' },
        { name: 'endDate', type: 'date' },
      ],
    },
    { name: 'scope', type: 'textarea' },
    {
      name: 'site',
      type: 'group',
      fields: [
        { name: 'district', type: 'select', options: districtOptions },
        { name: 'city', type: 'text' },
        { name: 'address', type: 'textarea' },
      ],
    },
    { name: 'documents', type: 'relationship', relationTo: 'private-documents', hasMany: true },
    { name: 'projectManager', type: 'relationship', relationTo: 'users' },
    {
      name: 'paymentSchedule',
      type: 'array',
      fields: [
        { name: 'milestone', type: 'text', required: true },
        moneyField('amountMinor', { label: 'Amount', required: true }),
        { name: 'dueDate', type: 'date' },
        { name: 'paid', type: 'checkbox', defaultValue: false },
      ],
    },
    { name: 'assignments', type: 'join', collection: 'project-assignments', on: 'contract' },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      index: true,
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Active', value: 'active' },
        { label: 'On hold', value: 'on-hold' },
        { label: 'Completed', value: 'completed' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'notes', type: 'textarea' },
    demoField,
  ],
}

export const ContractorApplications: CollectionConfig = {
  slug: 'contractor-applications',
  admin: {
    group: 'Contractors and trade',
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'name', 'applicantType', 'status', 'createdAt'],
  },
  access: { read: roles(...PROJECTS), create: nobody, update: roles(...PROJECTS), delete: superAdmin },
  hooks: {
    afterChange: [
      auditFields('contractor-applications', ['status']),
      async ({ doc, previousDoc, operation, req }) => {
        if (operation !== 'update' || doc.status === previousDoc?.status) return doc
        const { onContractorApplicationStatus } = await import('@/lib/contractors/server')
        await onContractorApplicationStatus(req, doc)
        return doc
      },
    ],
  },
  fields: [
    { name: 'reference', type: 'text', unique: true, index: true, admin: { readOnly: true, position: 'sidebar' } },
    {
      name: 'applicantType',
      type: 'select',
      required: true,
      options: [
        { label: 'Individual installer', value: 'individual' },
        { label: 'Installation company / team', value: 'company' },
      ],
    },
    { name: 'name', type: 'text', required: true, label: 'Name / company name' },
    { name: 'contactPerson', type: 'text' },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text', required: true },
    { name: 'district', type: 'select', options: districtOptions, required: true },
    { name: 'serviceAreas', type: 'select', hasMany: true, options: districtOptions },
    { name: 'specialisations', type: 'select', hasMany: true, required: true, options: SPECIALISATIONS },
    { name: 'yearsExperience', type: 'number', min: 0, max: 60 },
    { name: 'teamSize', type: 'number', min: 1, max: 500 },
    { name: 'pastProjects', type: 'textarea' },
    { name: 'qualifications', type: 'textarea' },
    { name: 'documents', type: 'relationship', relationTo: 'private-documents', hasMany: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      index: true,
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Under review', value: 'under-review' },
        { label: 'Approved', value: 'approved' },
        { label: 'Rejected', value: 'rejected' },
        { label: 'Suspended', value: 'suspended' },
      ],
      admin: { position: 'sidebar', description: 'Applications are never approved automatically.' },
    },
    { name: 'contractor', type: 'relationship', relationTo: 'contractors', admin: { readOnly: true, position: 'sidebar' } },
    { name: 'staffNotes', type: 'textarea' },
  ],
}

const contractorSelf: Access = ({ req: { user } }) => {
  if (hasRole(user, ...PROJECTS)) return true
  if (isContractorUser(user)) {
    const id = contractorIdOf(user)
    return id ? ({ id: { equals: id } } as Where) : false
  }
  return false
}

export const Contractors: CollectionConfig = {
  slug: 'contractors',
  admin: { group: 'Contractors and trade', useAsTitle: 'name', defaultColumns: ['name', 'phone', 'specialisations', 'status'] },
  access: { read: contractorSelf, create: roles(...PROJECTS), update: roles(...PROJECTS), delete: superAdmin },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'contactPerson', type: 'text' },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text', required: true },
    { name: 'serviceAreas', type: 'select', hasMany: true, options: districtOptions },
    { name: 'specialisations', type: 'select', hasMany: true, options: SPECIALISATIONS },
    { name: 'application', type: 'relationship', relationTo: 'contractor-applications' },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'active',
      index: true,
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Suspended', value: 'suspended' },
      ],
    },
    { name: 'internalNotes', type: 'textarea', access: { read: fieldRoles(...PROJECTS) } },
    { name: 'assignments', type: 'join', collection: 'project-assignments', on: 'contractor' },
  ],
}

const assignmentRead: Access = ({ req: { user } }) => {
  if (hasRole(user, ...OPERATIONS)) return true
  if (isContractorUser(user)) {
    const id = contractorIdOf(user)
    return id ? ({ and: [{ contractor: { equals: id } }, { status: { not_equals: 'draft' } }] } as Where) : false
  }
  return false
}

export const ProjectAssignments: CollectionConfig = {
  slug: 'project-assignments',
  admin: { group: 'Contractors and trade', useAsTitle: 'title', defaultColumns: ['title', 'contractor', 'status', 'startDate'] },
  access: { read: assignmentRead, create: roles(...PROJECTS), update: assignmentRead, delete: roles(...PROJECTS) },
  hooks: {
    beforeChange: [
      ({ data, originalDoc, req }) => {
        // Contractors may only update status (accept / progress / complete) and their own notes.
        if (!hasRole(req.user, ...OPERATIONS) && isContractorUser(req.user)) {
          const allowedStatus = ['accepted', 'in-progress', 'completed']
          const next = { ...originalDoc }
          if (data.status && allowedStatus.includes(data.status)) next.status = data.status
          if (typeof data.contractorNotes === 'string') next.contractorNotes = data.contractorNotes.slice(0, 5000)
          return next
        }
        return data
      },
    ],
    afterChange: [auditFields('project-assignments', ['status', 'contractor', 'agreedAmountMinor'])],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'contract', type: 'relationship', relationTo: 'contracts', index: true },
    { name: 'contractor', type: 'relationship', relationTo: 'contractors', required: true, index: true },
    { name: 'scope', type: 'textarea' },
    {
      name: 'site',
      type: 'group',
      fields: [
        { name: 'district', type: 'select', options: districtOptions },
        { name: 'city', type: 'text' },
        { name: 'address', type: 'textarea' },
        { name: 'siteContact', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'startDate', type: 'date' },
        { name: 'endDate', type: 'date' },
      ],
    },
    moneyField('agreedAmountMinor', { label: 'Agreed amount' }),
    {
      name: 'status',
      type: 'select',
      defaultValue: 'draft',
      index: true,
      options: [
        { label: 'Draft (not visible to contractor)', value: 'draft' },
        { label: 'Offered', value: 'offered' },
        { label: 'Accepted', value: 'accepted' },
        { label: 'In progress', value: 'in-progress' },
        { label: 'Completed', value: 'completed' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'contractorNotes', type: 'textarea' },
    { name: 'internalNotes', type: 'textarea', access: { read: fieldRoles(...OPERATIONS) } },
  ],
}

export const Notifications: CollectionConfig = {
  slug: 'notifications',
  admin: { group: 'Settings', useAsTitle: 'subject', defaultColumns: ['subject', 'to', 'status', 'attempts', 'createdAt'] },
  access: { read: roles('sales-manager', 'project-manager'), create: nobody, update: nobody, delete: superAdmin },
  fields: [
    { name: 'channel', type: 'select', defaultValue: 'email', options: ['email'] },
    { name: 'to', type: 'text', required: true, index: true },
    { name: 'subject', type: 'text', required: true },
    { name: 'template', type: 'text', index: true },
    { name: 'html', type: 'code', admin: { language: 'html' } },
    { name: 'text', type: 'textarea' },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'queued',
      index: true,
      options: ['queued', 'sent', 'retrying', 'failed'],
    },
    { name: 'attempts', type: 'number', defaultValue: 0 },
    { name: 'lastError', type: 'text' },
    { name: 'nextAttemptAt', type: 'date', index: true },
    { name: 'sentAt', type: 'date' },
    { name: 'relatedCollection', type: 'text' },
    { name: 'relatedId', type: 'text' },
  ],
}

export const AuditLogs: CollectionConfig = {
  slug: 'audit-logs',
  admin: { group: 'Settings', defaultColumns: ['collectionSlug', 'documentId', 'action', 'actorEmail', 'createdAt'] },
  access: { read: superAdmin, create: nobody, update: nobody, delete: nobody },
  fields: [
    { name: 'action', type: 'select', required: true, options: ['create', 'update', 'delete'], index: true },
    { name: 'collectionSlug', type: 'text', required: true, index: true },
    { name: 'documentId', type: 'text', required: true, index: true },
    { name: 'actorCollection', type: 'text' },
    { name: 'actorId', type: 'text' },
    { name: 'actorEmail', type: 'text', index: true },
    { name: 'changes', type: 'json' },
  ],
}

/** Internal fixed-window rate-limit buckets (see lib/security/rate-limit.ts). */
export const RateLimits: CollectionConfig = {
  slug: 'rate-limits',
  admin: { hidden: true },
  access: { read: nobody, create: nobody, update: nobody, delete: nobody },
  fields: [
    { name: 'key', type: 'text', required: true, unique: true, index: true },
    { name: 'count', type: 'number', required: true, defaultValue: 0 },
    { name: 'resetAt', type: 'date', required: true, index: true },
  ],
}
