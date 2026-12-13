/**
 * Measurement conversion. Everything is converted to millimetres (length) and
 * square millimetres (area) internally using exact international definitions:
 *   1 in = 25.4 mm, 1 ft = 304.8 mm.
 */

export const LENGTH_UNITS = ['mm', 'cm', 'm', 'in', 'ft'] as const
export type LengthUnit = (typeof LENGTH_UNITS)[number]

export const AREA_UNITS = ['sqft', 'sqm'] as const
export type AreaUnit = (typeof AREA_UNITS)[number]

const MM_PER: Record<LengthUnit, number> = {
  mm: 1,
  cm: 10,
  m: 1000,
  in: 25.4,
  ft: 304.8,
}

export const MM2_PER_SQFT = 304.8 * 304.8 // 92 903.04
export const MM2_PER_SQM = 1_000_000

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'Millimetres (mm)',
  cm: 'Centimetres (cm)',
  m: 'Metres (m)',
  in: 'Inches (in)',
  ft: 'Feet (ft)',
}

export function isLengthUnit(value: unknown): value is LengthUnit {
  return typeof value === 'string' && (LENGTH_UNITS as readonly string[]).includes(value)
}

export function toMm(value: number, unit: LengthUnit): number {
  if (!Number.isFinite(value) || value < 0) throw new RangeError('Length must be a non-negative number')
  return value * MM_PER[unit]
}

export function fromMm(mm: number, unit: LengthUnit): number {
  return mm / MM_PER[unit]
}

/** Feet + inches (e.g. 10' 6") → mm. */
export function feetInchesToMm(feet: number, inches = 0): number {
  return toMm(feet, 'ft') + toMm(inches, 'in')
}

export function mm2ToSqft(mm2: number): number {
  return mm2 / MM2_PER_SQFT
}

export function mm2ToSqm(mm2: number): number {
  return mm2 / MM2_PER_SQM
}

export function areaFromMm2(mm2: number, unit: AreaUnit): number {
  return unit === 'sqft' ? mm2ToSqft(mm2) : mm2ToSqm(mm2)
}

export function areaToMm2(value: number, unit: AreaUnit): number {
  return unit === 'sqft' ? value * MM2_PER_SQFT : value * MM2_PER_SQM
}

/** Round for display to n decimals (presentation only – never for money). */
export function round(value: number, decimals = 2): number {
  const f = 10 ** decimals
  return Math.round((value + Number.EPSILON) * f) / f
}

/**
 * Ceil that tolerates floating-point noise: 9.0000000001 → 9, 9.01 → 10.
 * Used for "how many pieces" questions after unit conversion.
 */
export function safeCeil(value: number, tolerance = 1e-6): number {
  const r = Math.round(value)
  return Math.abs(value - r) < tolerance ? r : Math.ceil(value)
}

/** Sri Lankan nominal panel lengths are usually sold in feet. */
export function describeLength(mm: number): string {
  const ft = fromMm(mm, 'ft')
  return Math.abs(ft - Math.round(ft)) < 0.01 ? `${Math.round(ft)} ft (${Math.round(mm)} mm)` : `${Math.round(mm)} mm`
}
