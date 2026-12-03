import ApiNotice from "@/components/dashboard/ApiNotice"
import PageHeader from "@/components/dashboard/PageHeader"
import RentalsTable from "@/components/dashboard/RentalsTable"
import { requireRole } from "@/lib/dal"
import { apiGet } from "@/lib/server-api"
import type { Booking } from "@/types/dashboard"

export const metadata = { title: "Equipment Rentals | Rentora" }

export default async function OwnerRentalsPage() {
  await requireRole("owner")
  const { data: bookings, error } = await apiGet<Booking[]>("/owner/rentals", [])

  return (
    <>
      <PageHeader eyebrow="Owner dashboard" title="Equipment rentals" description="Who rented your equipment, for how long, and whether they paid." />
      <ApiNotice error={error} />
      <RentalsTable
        view="owner"
        title="All rentals"
        bookings={bookings}
        emptyText="Once customers book your approved equipment, their rentals appear here."
      />
    </>
  )
}
