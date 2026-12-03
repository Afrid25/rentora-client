import Link from "next/link"
import { CircleDollarSign, Package, PackageCheck, PackagePlus } from "lucide-react"

import ApiNotice from "@/components/dashboard/ApiNotice"
import MonthlyChart from "@/components/dashboard/MonthlyChart"
import PageHeader from "@/components/dashboard/PageHeader"
import RentalsTable from "@/components/dashboard/RentalsTable"
import StatCard from "@/components/dashboard/StatCard"
import { buttonVariants } from "@/components/ui/button"
import { requireRole } from "@/lib/dal"
import { fillMonths, formatCurrency } from "@/lib/format"
import { apiGet } from "@/lib/server-api"
import type { Booking, OwnerStats } from "@/types/dashboard"

export const metadata = { title: "Owner Overview | Rentora" }

const RECENT_RENTALS = 5

const EMPTY_STATS: OwnerStats = { listedEquipment: 0, completedRentals: 0, totalEarnings: 0, monthlyEarnings: [] }

export default async function OwnerPage() {
  const user = await requireRole("owner")
  const [stats, rentals] = await Promise.all([
    apiGet<OwnerStats>("/owner/stats", EMPTY_STATS),
    apiGet<Booking[]>("/owner/rentals", []),
  ])
  const { listedEquipment, completedRentals, totalEarnings, monthlyEarnings } = stats.data

  return (
    <>
      <PageHeader
        eyebrow="Owner dashboard"
        title={`Welcome back, ${user.name.split(" ")[0]}`}
        description="How your equipment is performing."
        action={
          <Link href="/dashboard/owner/add-equipment" className={buttonVariants()}>
            <PackagePlus /> Add equipment
          </Link>
        }
      />
      <ApiNotice error={stats.error ?? rentals.error} />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Total earnings" value={formatCurrency(totalEarnings)} icon={CircleDollarSign} hint="From paid rentals" isHighlighted />
        <StatCard label="Listed equipment" value={listedEquipment} icon={Package} />
        <StatCard label="Completed rentals" value={completedRentals} icon={PackageCheck} />
      </div>

      <div className="mb-6">
        <MonthlyChart
          title="Monthly earnings"
          description="Paid rental income per month"
          data={fillMonths(monthlyEarnings)}
          valueLabel="Earnings"
          isCurrency
        />
      </div>

      <RentalsTable
        view="owner"
        title="Latest rentals"
        bookings={rentals.data.slice(0, RECENT_RENTALS)}
        emptyText="Once customers book your approved equipment, their rentals appear here."
      />
    </>
  )
}
