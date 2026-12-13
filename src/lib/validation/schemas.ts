import { z } from 'zod'

import { normaliseSriLankanPhone } from '@/lib/localisation/sri-lanka'
import { DISTRICT_VALUES } from '@/lib/localisation/sri-lanka'

/** Shared by client forms (React Hook Form) and server actions. */

export const phoneSchema = z
  .string()
  .trim()
  .min(1, 'Enter a phone number')
  .refine((v) => normaliseSriLankanPhone(v) !== null, 'Enter a valid Sri Lankan phone number, e.g. 077 123 4567')
  .transform((v) => normaliseSriLankanPhone(v)!)

export const emailSchema = z.string().trim().toLowerCase().email('Enter a valid email address').max(160)
export const nameSchema = z.string().trim().min(2, 'Enter your name').max(120)
export const districtSchema = z.enum(DISTRICT_VALUES, { message: 'Choose a district' })
const optionalText = (max: number) => z.string().trim().max(max).optional().or(z.literal('').transform(() => undefined))

export const preferredContactSchema = z.enum(['phone', 'whatsapp', 'email'])

export const contactSchema = z.object({
  name: nameSchema,
  companyName: optionalText(160),
  email: emailSchema,
  phone: phoneSchema,
  preferredContact: preferredContactSchema.default('phone'),
})
export type ContactInput = z.input<typeof contactSchema>

export const inquirySchema = z.object({
  type: z.enum(['general', 'product', 'service', 'bulk-pricing', 'installation', 'price-request']),
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema.optional().or(z.literal('').transform(() => undefined)),
  companyName: optionalText(160),
  message: z.string().trim().min(10, 'Tell us a little more (at least 10 characters)').max(4000),
  productId: z.coerce.number().int().positive().optional(),
  variantId: z.coerce.number().int().positive().optional(),
  serviceId: z.coerce.number().int().positive().optional(),
  quantity: optionalText(120),
  district: districtSchema.optional().or(z.literal('').transform(() => undefined)),
  sourcePath: optionalText(300),
})
export type InquiryInput = z.input<typeof inquirySchema>

export const CUSTOMER_TYPE_VALUES = ['homeowner', 'business', 'architect', 'contractor', 'developer', 'other'] as const
export const PROPERTY_TYPE_VALUES = ['house', 'apartment', 'office', 'retail', 'restaurant', 'hotel', 'industrial', 'other'] as const
export const BUDGET_VALUES = ['lt-250k', '250k-500k', '500k-1m', '1m-5m', 'gt-5m', 'unknown'] as const
export const SCOPE_VALUES = ['supply', 'install', 'supply-install'] as const

export const quoteRequestSchema = z.object({
  customerType: z.enum(CUSTOMER_TYPE_VALUES, { message: 'Choose who you are' }),
  services: z.array(z.coerce.number().int().positive()).max(20).default([]),
  otherServices: optionalText(300),
  items: z
    .array(z.object({ productId: z.number().int().positive(), variantId: z.number().int().positive().optional(), quantity: optionalText(60) }))
    .max(50)
    .default([]),
  project: z.object({
    propertyType: z.enum(PROPERTY_TYPE_VALUES, { message: 'Choose a property type' }),
    district: districtSchema,
    city: z.string().trim().min(2, 'Enter a city or town').max(80),
    dimensions: optionalText(1000),
    budget: z.enum(BUDGET_VALUES).optional().or(z.literal('').transform(() => undefined)),
    expectedCompletion: optionalText(10),
    materialPreferences: optionalText(1000),
    scope: z.enum(SCOPE_VALUES, { message: 'Choose supply, installation or both' }),
    details: optionalText(4000),
  }),
  contact: contactSchema,
})
export type QuoteRequestInput = z.input<typeof quoteRequestSchema>

export const inspectionSchema = z.object({
  contact: contactSchema,
  district: districtSchema,
  city: z.string().trim().min(2, 'Enter a city or town').max(80),
  address: z.string().trim().min(5, 'Enter the site address').max(400),
  services: z.array(z.coerce.number().int().positive()).max(20).default([]),
  requirements: optionalText(4000),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose a date')
    .refine((d) => new Date(`${d}T23:59:59+05:30`) > new Date(), 'Choose a future date'),
  preferredTime: z.enum(['morning', 'afternoon', 'evening']),
  quoteRequestReference: optionalText(40),
})
export type InspectionInput = z.input<typeof inspectionSchema>

export const SPECIALISATION_VALUES = ['ceiling-panels', 'grid-ceilings', 'gypsum', 'wall-panels', 'glass', 'aluminium', 'office-fitout', 'electrical', 'finishing'] as const

export const contractorApplicationSchema = z.object({
  applicantType: z.enum(['individual', 'company']),
  name: nameSchema,
  contactPerson: optionalText(120),
  email: emailSchema,
  phone: phoneSchema,
  district: districtSchema,
  serviceAreas: z.array(districtSchema).min(1, 'Choose at least one district').max(25),
  specialisations: z.array(z.enum(SPECIALISATION_VALUES)).min(1, 'Choose at least one specialisation'),
  yearsExperience: z.coerce.number().int().min(0).max(60),
  teamSize: z.coerce.number().int().min(1).max(500),
  pastProjects: z.string().trim().min(20, 'Describe a few recent projects (at least 20 characters)').max(4000),
  qualifications: optionalText(2000),
  consent: z.literal(true, { message: 'Please confirm the information is accurate' }),
})
export type ContractorApplicationInput = z.input<typeof contractorApplicationSchema>

export const subcontractSchema = z.object({
  companyName: z.string().trim().min(2).max(160),
  companyRegistration: optionalText(60),
  projectTitle: z.string().trim().min(3, 'Enter a project title').max(160),
  projectDescription: z.string().trim().min(20, 'Describe the work (at least 20 characters)').max(6000),
  district: districtSchema,
  city: optionalText(80),
  requiredServices: z.array(z.coerce.number().int().positive()).max(20).default([]),
  expectedQuantities: optionalText(3000),
  deadline: optionalText(10),
  contact: contactSchema,
})
export type SubcontractInput = z.input<typeof subcontractSchema>

export const tradeApplicationSchema = z.object({
  companyName: z.string().trim().min(2).max(160),
  registrationNumber: optionalText(60),
  businessType: z.enum(['contractor', 'architect', 'interior-designer', 'developer', 'retailer', 'installer', 'other']),
  website: optionalText(200),
  address: z.string().trim().min(5).max(400),
  district: districtSchema,
  contactPerson: z.object({ name: nameSchema, position: optionalText(80), phone: phoneSchema, email: emailSchema }),
  expectedMonthlyVolume: z.enum(['lt-250k', '250k-1m', '1m-5m', 'gt-5m']),
  preferredCategories: z.array(z.coerce.number().int().positive()).max(30).default([]),
})
export type TradeApplicationInput = z.input<typeof tradeApplicationSchema>

export const passwordSchema = z
  .string()
  .min(10, 'Use at least 10 characters')
  .max(128)
  .refine((v) => /[a-zA-Z]/.test(v) && /\d/.test(v), 'Use letters and at least one number')

export const registerSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema.optional().or(z.literal('').transform(() => undefined)),
  password: passwordSchema,
  marketingConsent: z.boolean().default(false),
})
export type RegisterInput = z.input<typeof registerSchema>

export const loginSchema = z.object({ email: emailSchema, password: z.string().min(1, 'Enter your password').max(128) })

export const addressSchema = z.object({
  fullName: nameSchema,
  phone: phoneSchema,
  line1: z.string().trim().min(3, 'Enter the street address').max(200),
  line2: optionalText(200),
  city: z.string().trim().min(2, 'Enter a city').max(80),
  district: districtSchema,
  postalCode: optionalText(10),
})
export type AddressInput = z.input<typeof addressSchema>

export const checkoutSchema = z
  .object({
    contact: z.object({ name: nameSchema, email: emailSchema, phone: phoneSchema, companyName: optionalText(160) }),
    fulfilmentMethod: z.enum(['delivery', 'pickup']),
    shippingAddress: addressSchema.optional(),
    billingSameAsShipping: z.boolean().default(true),
    billingAddress: addressSchema.optional(),
    paymentMethod: z.enum(['bank-transfer', 'cod', 'payhere', 'pay-at-pickup']),
    customerNotes: optionalText(1000),
    acceptTerms: z.literal(true, { message: 'Please accept the terms to place your order' }),
  })
  .superRefine((v, ctx) => {
    if (v.fulfilmentMethod === 'delivery' && !v.shippingAddress) ctx.addIssue({ code: 'custom', path: ['shippingAddress'], message: 'Enter a delivery address' })
    if (!v.billingSameAsShipping && !v.billingAddress) ctx.addIssue({ code: 'custom', path: ['billingAddress'], message: 'Enter a billing address' })
    if (v.fulfilmentMethod === 'pickup' && v.paymentMethod === 'cod') ctx.addIssue({ code: 'custom', path: ['paymentMethod'], message: 'Cash on delivery is not available for pickup' })
    if (v.fulfilmentMethod === 'delivery' && v.paymentMethod === 'pay-at-pickup') ctx.addIssue({ code: 'custom', path: ['paymentMethod'], message: 'Pay at pickup is only available for store pickup' })
  })
export type CheckoutInput = z.input<typeof checkoutSchema>

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = issue.path.join('.')
    if (!out[key]) out[key] = issue.message
  }
  return out
}
