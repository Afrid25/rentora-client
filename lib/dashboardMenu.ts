import { CalendarClock, Heart, type LucideIcon, UserCircle } from "lucide-react"

export type MenuItem = { label: string; href: string; icon: LucideIcon }

// Customer sidebar links. Order = order in the sidebar.
export const customerMenu: MenuItem[] = [
  { label: "My Rentals", href: "/dashboard/client", icon: CalendarClock },
  { label: "Favorites", href: "/dashboard/client/favorites", icon: Heart },
  { label: "Profile", href: "/dashboard/profile", icon: UserCircle },
]
