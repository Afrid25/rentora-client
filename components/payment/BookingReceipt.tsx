import Image from "next/image"

import StatusBadge from "@/components/dashboard/StatusBadge"
import { formatCurrency, formatDate, rentalDays } from "@/lib/format"
import { canOptimizeImage } from "@/lib/images"
import type { Booking } from "@/types/dashboard"

// Summary of a paid booking, shown on the payment success page
export default function BookingReceipt({ booking }: { booking: Booking }) {
  const { equipment, startDate, endDate, quantity, totalAmount, paymentStatus, createdAt } = booking
  const days = rentalDays(startDate, endDate)

  const rows = [
    { label: "Rental period", value: `${formatDate(startDate)} – ${formatDate(endDate)} (${days} ${days === 1 ? "day" : "days"})` },
    { label: "Quantity", value: String(quantity) },
    { label: "Booked on", value: formatDate(createdAt) },
  ]

  return (
    <section aria-label="Booking summary" className="rounded-lg border">
      <div className="flex items-center gap-4 border-b p-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-lg border bg-surface-2">
          <Image
            src={equipment.image}
            alt={equipment.name}
            fill
            sizes="80px"
            unoptimized={!canOptimizeImage(equipment.image)}
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted">{equipment.category}</p>
          <p className="mt-0.5 truncate font-heading text-lg font-semibold">{equipment.name}</p>
          <div className="mt-1.5">
            <StatusBadge status={paymentStatus} />
          </div>
        </div>
      </div>

      <dl className="px-4">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-4 border-b py-3 text-sm">
            <dt className="text-muted">{label}</dt>
            <dd className="text-right font-medium">{value}</dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-4 py-4">
          <dt className="font-medium">Total paid</dt>
          <dd className="font-heading text-2xl font-semibold">{formatCurrency(totalAmount)}</dd>
        </div>
      </dl>
    </section>
  )
}
