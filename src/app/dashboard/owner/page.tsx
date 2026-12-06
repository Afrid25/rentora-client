import { Suspense } from "react"
import Link from "next/link"
import { CircleDollarSign, Package, PackageCheck, PackagePlus } from "lucide-react"

import ApiNotice from "@/components/dashboard/ApiNotice"
import MonthlyChart from "@/components/dashboard/MonthlyChart"
import OverviewSkeleton from "@/components/dashboard/OverviewSkeleton"
import PageHeader from "@/components/dashboard/PageHeader"
import RentalsTable from "@/components/dashboard/RentalsTable"
import StatCard from "@/components/dashboard/StatCard"
import { buttonVariants } from "@/components/ui/button"
import { requireRole } from "@/lib/dal"
import { fillLastMonths, formatCurrency } from "@/lib/format"
import { apiGet } from "@/lib/server-api"
import type { Booking, OwnerStats } from "@/types/dashboard"

export const metadata = { title: "Owner Overview | Rentora" }

const RECENT_RENTALS = 5
const STAT_GRID = "sm:grid-cols-3"

const EMPTY_STATS: OwnerStats = {
  listedEquipment: 0,
  equipmentByStatus: { Pending: 0, Approved: 0, Rejected: 0 },
  completedRentals: 0,
  totalEarnings: 0,
  monthlyEarnings: [],
}

// "2 approved · 1 pending" (only the statuses the owner actually has)
function describeListings({ listedEquipment, equipmentByStatus }: OwnerStats): string {
  if (listedEquipment === 0) return "Add your first equipment to start earning"
  return Object.entries(equipmentByStatus)
    .filter(([, count]) => count > 0)
    .map(([status, count]) => `${count} ${status.toLowerCase()}`)
    .join(" · ")
}

// Loads after the header, so the skeleton shows while the API answers
async function OwnerStatsSection() {
  const [stats, rentals] = await Promise.all([
    apiGet<OwnerStats>("/owner/stats", EMPTY_STATS),
    apiGet<Booking[]>("/owner/rentals", []),
  ])
  const { listedEquipment, completedRentals, totalEarnings, monthlyEarnings } = stats.data

  return (
    <>
      <ApiNotice error={stats.error ?? rentals.error} />

      <div className={`mb-6 grid gap-4 ${STAT_GRID}`}>
        <StatCard label="Total earnings" value={formatCurrency(totalEarnings)} icon={CircleDollarSign} hint="From paid rentals" isHighlighted />
        <StatCard label="Listed equipment" value={listedEquipment} icon={Package} hint={describeListings(stats.data)} />
        <StatCard label="Completed rentals" value={completedRentals} icon={PackageCheck} hint="Paid rentals whose end date has passed" />
      </div>

      <div className="mb-6">
        <MonthlyChart
          title="Monthly earnings"
          description="Paid rental income per month"
          data={fillLastMonths(monthlyEarnings)}
          valueLabel="Earnings"
          isCurrency
          emptyText="No earnings yet. Paid rentals of your equipment will show here."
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

export default async function OwnerPage() {
  const user = await requireRole("owner")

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
      <Suspense fallback={<OverviewSkeleton cards={3} gridClass={STAT_GRID} />}>
        <OwnerStatsSection />
      </Suspense>
    </>
  )
}
