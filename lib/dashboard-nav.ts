import {
  CalendarClock,
  ClipboardList,
  Heart,
  LayoutDashboard,
  type LucideIcon,
  PackagePlus,
  Package,
  Receipt,
  UserCircle,
  Users,
} from "lucide-react"

import type { Role } from "@/lib/roles"

export type DashboardLink = { label: string; href: string; icon: LucideIcon }

const PROFILE_LINK: DashboardLink = { label: "My Profile", href: "/dashboard/profile", icon: UserCircle }

// Sidebar links for each role. Order = order in the sidebar.
export const DASHBOARD_NAV: Record<Role, DashboardLink[]> = {
  customer: [
    { label: "My Rentals", href: "/dashboard/client", icon: CalendarClock },
    { label: "Favorites", href: "/dashboard/client/favorites", icon: Heart },
    PROFILE_LINK,
  ],
  owner: [
    { label: "Overview", href: "/dashboard/owner", icon: LayoutDashboard },
    { label: "Add Equipment", href: "/dashboard/owner/add-equipment", icon: PackagePlus },
    { label: "My Equipment", href: "/dashboard/owner/equipment", icon: Package },
    { label: "Equipment Rentals", href: "/dashboard/owner/rentals", icon: Receipt },
    PROFILE_LINK,
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "All Users", href: "/dashboard/admin/users", icon: Users },
    { label: "All Equipment", href: "/dashboard/admin/equipment", icon: Package },
    { label: "All Rentals", href: "/dashboard/admin/rentals", icon: ClipboardList },
    PROFILE_LINK,
  ],
}

export const ROLE_LABELS: Record<Role, string> = {
  customer: "Customer",
  owner: "Equipment Owner",
  admin: "Administrator",
}
