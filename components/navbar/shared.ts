import { toRole, type Role } from "@/lib/roles"

// The logged-in user as the navbar needs it (from useSession)
export type NavUser = {
  name: string
  email: string
  image?: string | null
  role?: string | null
}

// Shared /dashboard/profile page (every role uses the same one)
export const PROFILE_HREF = "/dashboard/profile"

const ROLE_LABELS: Record<Role, string> = {
  customer: "Customer",
  owner: "Owner",
  admin: "Admin",
}

export const getRoleLabel = (role: string | null | undefined): string => ROLE_LABELS[toRole(role)]

// Navy-tinted glass: stays readable over photos AND over white sections,
// in both light and dark mode
export const glassClass =
  "border border-on-primary/15 bg-primary/75 shadow-lg shadow-primary/20 backdrop-blur-xl"

export const navLinkClass =
  "rounded-full px-4 py-2 text-sm font-medium text-on-primary transition-colors outline-none hover:bg-on-primary/10 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent"

export const activeNavLinkClass = "bg-on-primary/10 text-accent"

// The secondary button sits on the navy bar, so its outline uses the
// on-primary colour (same look the secondary button already has in dark mode)
export const navSecondaryButtonClass =
  "border-on-primary text-on-primary hover:bg-on-primary hover:text-primary"
