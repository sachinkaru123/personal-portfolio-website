const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

/**
 * Parses a date given as "MM/DD/YYYY" (e.g. "12/01/2025"), a Date, or anything
 * the Date constructor understands. Returns null for empty/invalid input.
 */
export function parseDate(value) {
  if (!value) return null
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value

  const slashed = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(value).trim())
  if (slashed) {
    const [, month, day, year] = slashed
    return new Date(Number(year), Number(month) - 1, Number(day))
  }

  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

/** "12/01/2025" -> "Dec 2025" */
export function formatMonthYear(value) {
  const date = parseDate(value)
  if (!date) return ""
  return `${MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

/**
 * Whole months between two dates, counted inclusively the way LinkedIn does:
 * Dec 2025 -> Aug 2026 is 9 mos. `end` defaults to today.
 */
export function monthsBetween(start, end) {
  const from = parseDate(start)
  const to = parseDate(end) || new Date()
  if (!from) return 0
  const months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth()) + 1
  return Math.max(months, 1)
}

/** 14 -> "1 yr 2 mos", 12 -> "1 yr", 9 -> "9 mos", 1 -> "1 mo" */
export function formatDuration(totalMonths) {
  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12
  const parts = []
  if (years) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`)
  if (months || !years) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`)
  return parts.join(" ")
}

/**
 * Builds a display period. Omit `end` for an ongoing role — the label reads
 * "Present" and the duration recalculates from the current month.
 *
 * formatPeriod("12/01/2025") -> "Dec 2025 - Present · 9 mos"
 * formatPeriod("01/01/2025", "02/01/2026") -> "Jan 2025 - Feb 2026 · 1 yr 2 mos"
 */
export function formatPeriod(start, end) {
  const startLabel = formatMonthYear(start)
  const endLabel = end ? formatMonthYear(end) : "Present"
  return `${startLabel} - ${endLabel} · ${formatDuration(monthsBetween(start, end))}`
}
