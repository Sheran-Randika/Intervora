/** Sri Lanka's 9 provinces and 25 administrative districts. */
export const PROVINCES = [
  { value: 'western', label: 'Western', districts: ['colombo', 'gampaha', 'kalutara'] },
  { value: 'central', label: 'Central', districts: ['kandy', 'matale', 'nuwara-eliya'] },
  { value: 'southern', label: 'Southern', districts: ['galle', 'matara', 'hambantota'] },
  { value: 'northern', label: 'Northern', districts: ['jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu'] },
  { value: 'eastern', label: 'Eastern', districts: ['batticaloa', 'ampara', 'trincomalee'] },
  { value: 'north-western', label: 'North Western', districts: ['kurunegala', 'puttalam'] },
  { value: 'north-central', label: 'North Central', districts: ['anuradhapura', 'polonnaruwa'] },
  { value: 'uva', label: 'Uva', districts: ['badulla', 'monaragala'] },
  { value: 'sabaragamuwa', label: 'Sabaragamuwa', districts: ['ratnapura', 'kegalle'] },
] as const

export type Province = (typeof PROVINCES)[number]['value']

const DISTRICT_LABELS: Record<string, string> = {
  colombo: 'Colombo', gampaha: 'Gampaha', kalutara: 'Kalutara', kandy: 'Kandy', matale: 'Matale',
  'nuwara-eliya': 'Nuwara Eliya', galle: 'Galle', matara: 'Matara', hambantota: 'Hambantota', jaffna: 'Jaffna',
  kilinochchi: 'Kilinochchi', mannar: 'Mannar', vavuniya: 'Vavuniya', mullaitivu: 'Mullaitivu',
  batticaloa: 'Batticaloa', ampara: 'Ampara', trincomalee: 'Trincomalee', kurunegala: 'Kurunegala',
  puttalam: 'Puttalam', anuradhapura: 'Anuradhapura', polonnaruwa: 'Polonnaruwa', badulla: 'Badulla',
  monaragala: 'Monaragala', ratnapura: 'Ratnapura', kegalle: 'Kegalle',
}

export const DISTRICTS = PROVINCES.flatMap((p) =>
  p.districts.map((d) => ({ value: d, label: DISTRICT_LABELS[d], province: p.value })),
)

export type District = (typeof DISTRICTS)[number]['value']

export const DISTRICT_VALUES = DISTRICTS.map((d) => d.value) as [string, ...string[]]

export function districtLabel(value?: string | null): string {
  return (value && DISTRICT_LABELS[value]) || value || ''
}

export function provinceForDistrict(district: string): Province | undefined {
  return PROVINCES.find((p) => (p.districts as readonly string[]).includes(district))?.value
}

/** Payload select options. */
export const districtOptions = DISTRICTS.map(({ value, label }) => ({ value, label }))
export const provinceOptions = PROVINCES.map(({ value, label }) => ({ value, label }))

/**
 * Normalise Sri Lankan phone numbers to E.164 (+94XXXXXXXXX).
 * Accepts 07XXXXXXXX, 7XXXXXXXX, 0094…, +94…, spaces/dashes.
 */
export function normaliseSriLankanPhone(input: string): string | null {
  const digits = input.replace(/[\s\-().]/g, '')
  let national: string | null = null
  if (/^\+94\d{9}$/.test(digits)) national = digits.slice(3)
  else if (/^0094\d{9}$/.test(digits)) national = digits.slice(4)
  else if (/^94\d{9}$/.test(digits)) national = digits.slice(2)
  else if (/^0\d{9}$/.test(digits)) national = digits.slice(1)
  else if (/^\d{9}$/.test(digits)) national = digits
  if (!national || national.startsWith('0')) return null
  return `+94${national}`
}

/** +94771234567 → +94 77 123 4567 */
export function formatSriLankanPhone(e164: string): string {
  const n = normaliseSriLankanPhone(e164)
  if (!n) return e164
  const national = n.slice(3)
  return `+94 ${national.slice(0, 2)} ${national.slice(2, 5)} ${national.slice(5)}`
}

/** wa.me requires digits only, no "+". */
export function whatsappLink(phone: string, message?: string): string | null {
  const n = normaliseSriLankanPhone(phone)
  if (!n) return null
  const base = `https://wa.me/${n.slice(1)}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
