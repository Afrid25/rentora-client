"use client"

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

import { formatCurrency } from "@/lib/format"
import type { MonthlyPoint } from "@/types/dashboard"

type Props = {
  title: string
  description: string
  data: MonthlyPoint[]
  /** Label shown in the tooltip, e.g. "Bookings" or "Earnings" */
  valueLabel: string
  isCurrency?: boolean
  /** Shown over the empty chart when every month is 0 */
  emptyText: string
}

function formatValue(value: number, isCurrency: boolean) {
  return isCurrency ? formatCurrency(value) : value.toLocaleString("en-US")
}

// Single-series bar chart in the first chart colour (amber).
// Axis/grid colours come from the theme tokens, so it works in dark mode.
// Tooltip heading: "Dec 2026" (the year tells two Decembers apart across a year boundary)
function formatMonthLabel(label: unknown, payload: readonly { payload?: MonthlyPoint }[]) {
  const year = payload[0]?.payload?.year
  return year ? `${String(label)} ${year}` : String(label)
}

export default function MonthlyChart({ title, description, data, valueLabel, isCurrency = false, emptyText }: Props) {
  const total = data.reduce((sum, point) => sum + point.value, 0)
  const isEmpty = total === 0

  return (
    <section className="h-full rounded-xl border bg-surface p-5">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg">{title}</h2>
          <p className="text-sm text-muted">{description}</p>
        </div>
        <p className="text-right">
          <span className="block font-heading text-2xl font-semibold">{formatValue(total, isCurrency)}</span>
          <span className="text-xs text-muted">last 12 months</span>
        </p>
      </div>

      <div className="relative h-72">
        {isEmpty && (
          <p className="absolute inset-x-0 top-1/3 z-10 mx-auto w-fit max-w-[80%] rounded-lg border bg-surface px-4 py-2 text-center text-sm text-muted">
            {emptyText}
          </p>
        )}
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -12 }}>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "var(--muted)", fontSize: 12 }} />
            <YAxis
              allowDecimals={false}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--muted)", fontSize: 12 }}
              tickFormatter={(value: number) => (isCurrency ? formatCurrency(value) : String(value))}
            />
            <Tooltip
              cursor={{ fill: "var(--surface-2)" }}
              contentStyle={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 8,
                color: "var(--text)",
                fontSize: 13,
              }}
              labelFormatter={formatMonthLabel}
              formatter={(value) => [formatValue(Number(value), isCurrency), valueLabel]}
            />
            <Bar dataKey="value" fill="var(--chart-1)" radius={[6, 6, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
