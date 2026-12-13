export const BUSINESS_TIMEZONE = 'Asia/Colombo'

export function formatDate(value: string | Date | null | undefined, opts: Intl.DateTimeFormatOptions = {}): string {
  if (!value) return ''
  const d = typeof value === 'string' ? new Date(value) : value
  if (Number.isNaN(d.getTime())) return ''
  // Intl rejects dateStyle combined with individual fields (month, year …), so
  // the default style applies only when no explicit fields are requested.
  const hasFields = ['weekday', 'era', 'year', 'month', 'day', 'hour', 'minute', 'second'].some((k) => k in opts)
  const base: Intl.DateTimeFormatOptions = hasFields || opts.timeStyle ? {} : { dateStyle: 'medium' }
  return new Intl.DateTimeFormat('en-LK', { timeZone: BUSINESS_TIMEZONE, ...base, ...opts }).format(d)
}

export function formatDateTime(value: string | Date | null | undefined): string {
  return formatDate(value, { dateStyle: 'medium', timeStyle: 'short' })
}

/**
 * Interpret a local Colombo date + time ("2026-12-20", "10:30") as a UTC Date.
 * Sri Lanka has used a fixed +05:30 offset without DST since 2006.
 */
export function colomboLocalToUtc(date: string, time = '09:00'): Date {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) throw new RangeError('Invalid date or time')
  const d = new Date(`${date}T${time}:00+05:30`)
  if (Number.isNaN(d.getTime())) throw new RangeError('Invalid date or time')
  return d
}

/** Today's date in Colombo as YYYY-MM-DD. */
export function colomboToday(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: BUSINESS_TIMEZONE }).format(now)
}
