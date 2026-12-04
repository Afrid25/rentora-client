// Prices are in Bangladeshi Taka. Intl prints "BDT 1,000" in English locales, so the ৳ sign is added by hand.
const TAKA = "৳"
const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 })
const date = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", year: "numeric" })

// 18000 -> "৳18,000" (shared by every dashboard page, table and chart)
export function formatCurrency(amount: number): string {
  return `${TAKA}${number.format(amount)}`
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

// How many price periods a rental covers (same rule as the server):
// Daily = days, Weekly = started weeks, Monthly = started 30-day months
export function rentalUnits(rentalType: string, days: number): number {
  if (rentalType === "Weekly") return Math.ceil(days / 7)
  if (rentalType === "Monthly") return Math.ceil(days / 30)
  return days
}
