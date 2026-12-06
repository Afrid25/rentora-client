import { Suspense } from "react"
import Link from "next/link"
import {
  CalendarRange,
  CircleDollarSign,
  ClipboardCheck,
  Hourglass,
  Package,
  Users,
} from "lucide-react"

import ApiNotice from "@/components/dashboard/ApiNotice"
import MonthlyChart from "@/components/dashboard/MonthlyChart"
import OverviewSkeleton from "@/components/dashboard/OverviewSkeleton"
import PageHeader from "@/components/dashboard/PageHeader"
import StatCard from "@/components/dashboard/StatCard"
import { buttonVariants } from "@/components/ui/button"
import { requireRole } from "@/lib/dal"
import { fillLastMonths, formatCurrency } from "@/lib/format"
import type { Role } from "@/lib/roles"
import { apiGet } from "@/lib/server-api"
import type { AdminStats } from "@/types/dashboard"

export const metadata = { title: "Admin Overview | Rentora" }

const EMPTY_STATS: AdminStats = {
  totalUsers: 0,
  usersByRole: { customer: 0, owner: 0, admin: 0 },
  totalEquipment: 0,
  totalBookings: 0,
  pendingApprovals: 0,
  completedRentals: 0,
  totalRevenue: 0,
  monthlyBookings: [],
}

const STAT_GRID = "sm:grid-cols-2 xl:grid-cols-3"

const ROLE_ROWS: { role: Role; label: string; barClass: string }[] = [
  { role: "customer", label: "Customers", barClass: "bg-primary dark:bg-muted" },
  { role: "owner", label: "Owners", barClass: "bg-accent" },
  { role: "admin", label: "Admins", barClass: "bg-muted" },
]

function UsersByRole({ usersByRole, totalUsers }: Pick<AdminStats, "usersByRole" | "totalUsers">) {
  return (
    <section className="flex h-full flex-col rounded-xl border bg-surface p-5">
      <h2 className="text-lg">Users by role</h2>
      <p className="text-sm text-muted">{totalUsers} registered accounts</p>

      <ul className="mt-6 space-y-5">
        {ROLE_ROWS.map(({ role, label, barClass }) => {
          const count = usersByRole[role]
          const percent = totalUsers ? Math.round((count / totalUsers) * 100) : 0
          return (
            <li key={role}>
              <div className="mb-1.5 flex justify-between text-sm">
                <span className="font-medium">{label}</span>
                <span className="text-muted">
                  {count} · {percent}%
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-surface-2">
                <div className={`h-full rounded-full ${barClass}`} style={{ width: `${percent}%` }} />
              </div>
            </li>
          )
        })}
      </ul>

      <Link href="/dashboard/admin/users" className={`${buttonVariants({ variant: "secondary" })} mt-6 w-full lg:mt-auto`}>
        Manage users
      </Link>
    </section>
  )
}

// Loads after the header, so the skeleton shows while the API answers
async function AdminStatsSection() {
  const { data: stats, error } = await apiGet<AdminStats>("/admin/stats", EMPTY_STATS)

  return (
    <>
      <ApiNotice error={error} />

      <div className={`mb-6 grid gap-4 ${STAT_GRID}`}>
        <StatCard label="Total revenue" value={formatCurrency(stats.totalRevenue)} icon={CircleDollarSign} hint="All paid bookings" isHighlighted />
        <StatCard label="Total users" value={stats.totalUsers} icon={Users} />
        <StatCard label="Total equipment" value={stats.totalEquipment} icon={Package} />
        <StatCard label="Total bookings" value={stats.totalBookings} icon={CalendarRange} />
        <StatCard
          label="Pending approvals"
          value={stats.pendingApprovals}
          icon={Hourglass}
          hint={stats.pendingApprovals ? "Listings waiting for review" : "Nothing waiting for review"}
        />
        <StatCard label="Completed rentals" value={stats.completedRentals} icon={ClipboardCheck} hint="Paid rentals whose end date has passed" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MonthlyChart
            title="Monthly bookings"
            description="Bookings created per month"
            data={fillLastMonths(stats.monthlyBookings)}
            valueLabel="Bookings"
            emptyText="No bookings in the last 12 months yet."
          />
        </div>
        <UsersByRole usersByRole={stats.usersByRole} totalUsers={stats.totalUsers} />
      </div>
    </>
  )
}

export default async function AdminPage() {
  await requireRole("admin")

  return (
    <>
      <PageHeader
        eyebrow="Admin dashboard"
        title="Platform overview"
        description="Users, listings, bookings and revenue across Rentora."
        action={
          <Link href="/dashboard/admin/equipment" className={buttonVariants()}>
            <Hourglass /> Review listings
          </Link>
        }
      />
      <Suspense fallback={<OverviewSkeleton cards={6} gridClass={STAT_GRID} />}>
        <AdminStatsSection />
      </Suspense>
    </>
  )
}
