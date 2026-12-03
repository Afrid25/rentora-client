import Link from "next/link"
import { CalendarCheck, CalendarClock, Wallet } from "lucide-react"

import ApiNotice from "@/components/dashboard/ApiNotice"
import PageHeader from "@/components/dashboard/PageHeader"
import RentalsTable from "@/components/dashboard/RentalsTable"
import StatCard from "@/components/dashboard/StatCard"
import { buttonVariants } from "@/components/ui/button"
import { requireRole } from "@/lib/dal"
import { formatCurrency } from "@/lib/format"
import { apiGet } from "@/lib/server-api"
import type { Booking } from "@/types/dashboard"

export const metadata = { title: "My Rentals | Rentora" }

// "client" folder = the customer dashboard. Its home page is My Rentals.
export default async function ClientPage() {
  const user = await requireRole("customer")
  const { data: bookings, error } = await apiGet<Booking[]>("/bookings/me", [])

  const activeCount = bookings.filter((b) => b.bookingStatus === "Confirmed").length
  const totalSpent = bookings
    .filter((b) => b.paymentStatus === "Paid")
    .reduce((sum, b) => sum + b.totalAmount, 0)

  const browseButton = (
    <Link href="/equipment" className={buttonVariants()}>
      Browse equipment
    </Link>
  )

  return (
    <>
      <PageHeader
        eyebrow="Customer dashboard"
        title={`Hi, ${user.name.split(" ")[0]}`}
        description="Track every booking, its payment and its status in one place."
        action={browseButton}
      />
      <ApiNotice error={error} />

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <StatCard label="Total rentals" value={bookings.length} icon={CalendarClock} />
        <StatCard label="Active rentals" value={activeCount} icon={CalendarCheck} hint="Confirmed and in progress" />
        <StatCard label="Total spent" value={formatCurrency(totalSpent)} icon={Wallet} isHighlighted />
      </div>

      <RentalsTable
        view="customer"
        title="My Rentals"
        bookings={bookings}
        emptyText="When you book equipment, it will show up here with its payment and booking status."
        emptyAction={browseButton}
      />
    </>
  )
}
