import type { MonthlyPoint } from "@/types/dashboard"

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

const CHART_MONTHS = 12

// The last 12 calendar months (UTC, oldest first, same as the API), with 0 for
// any month the API did not send, so the chart always shows 12 bars.
export function fillLastMonths(points: MonthlyPoint[], now = new Date()): MonthlyPoint[] {
  return Array.from({ length: CHART_MONTHS }, (_, index) => {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (CHART_MONTHS - 1 - index), 1))
    const month = MONTHS[date.getUTCMonth()]
    const year = date.getUTCFullYear()
    const value = points.find((point) => point.month === month && point.year === year)?.value ?? 0
    return { month, year, value }
  })
}

// How many price periods a rental covers (same rule as the server):
// Daily = days, Weekly = started weeks, Monthly = started 30-day months
export function rentalUnits(rentalType: string, days: number): number {
  if (rentalType === "Weekly") return Math.ceil(days / 7)
  if (rentalType === "Monthly") return Math.ceil(days / 30)
  return days
}
