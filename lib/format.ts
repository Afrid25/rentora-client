const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
const date = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", year: "numeric" })

export function formatCurrency(amount: number): string {
  return currency.format(amount)
}

export function formatDate(value: string | Date): string {
  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? "—" : date.format(parsed)
}

// Whole days between two dates, at least 1 (a same-day rental counts as 1 day)
export function rentalDays(start: string, end: string): number {
  const ms = new Date(end).getTime() - new Date(start).getTime()
  return Math.max(1, Math.ceil(ms / 86_400_000))
}

// Jan..Dec with zeros, so a chart keeps its shape before any data exists
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

export function fillMonths(points: { month: string; value: number }[]) {
  return MONTHS.map((month) => ({ month, value: points.find((p) => p.month === month)?.value ?? 0 }))
}
