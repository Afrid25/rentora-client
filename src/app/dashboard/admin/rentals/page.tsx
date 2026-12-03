import ApiNotice from "@/components/dashboard/ApiNotice"
import PageHeader from "@/components/dashboard/PageHeader"
import RentalsTable from "@/components/dashboard/RentalsTable"
import { requireRole } from "@/lib/dal"
import { apiGet } from "@/lib/server-api"
import type { Booking } from "@/types/dashboard"

export const metadata = { title: "All Rentals | Rentora" }

export default async function AdminRentalsPage() {
  await requireRole("admin")
  const { data: bookings, error } = await apiGet<Booking[]>("/admin/rentals", [])

  return (
    <>
      <PageHeader eyebrow="Admin dashboard" title="All rentals" description="Every booking on the platform, with its customer, owner and payment." />
      <ApiNotice error={error} />
      <RentalsTable view="admin" title="Bookings" bookings={bookings} emptyText="Bookings appear here once customers pay through Stripe." />
    </>
  )
}
