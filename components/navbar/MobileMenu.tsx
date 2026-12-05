import type { ReactNode } from "react"
import Link from "next/link"
import { LayoutDashboard, LogOut, UserRound } from "lucide-react"

import UserAvatar from "@/components/shared/UserAvatar"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { getRoleLabel, glassClass, navLinkClass, navSecondaryButtonClass, PROFILE_HREF, type NavUser } from "./shared"

type Props = {
  /** Page links, already built by the navbar (same active state as desktop) */
  links: ReactNode
  user: NavUser | null
  dashboardHref: string
  onClose: () => void
  onLogout: () => void
}

const accountLinkClass = cn(navLinkClass, "flex items-center gap-3 rounded-lg [&_svg]:size-4")

// Panel under the bar on phones and tablets (< lg)
export default function MobileMenu({ links, user, dashboardHref, onClose, onLogout }: Props) {
  return (
    <div
      id="mobile-menu"
      className={`mx-auto mt-2 flex max-h-[calc(100dvh-var(--nav-h)-1rem)] max-w-7xl flex-col gap-1 overflow-y-auto rounded-2xl p-3 lg:hidden ${glassClass}`}
    >
      {links}

      <div className="mt-2 border-t border-on-primary/15 pt-3">
        {user ? (
          <div className="flex flex-col gap-1">
            <div className="mb-2 flex items-center gap-3 px-2">
              <UserAvatar name={user.name} image={user.image} className="size-10 bg-accent text-sm text-on-accent" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-on-primary">{user.name}</p>
                <p className="text-xs font-semibold text-accent">{getRoleLabel(user.role)}</p>
              </div>
            </div>
            <Link href={PROFILE_HREF} onClick={onClose} className={accountLinkClass}>
              <UserRound /> My Profile
            </Link>
            <Link href={dashboardHref} onClick={onClose} className={accountLinkClass}>
              <LayoutDashboard /> Dashboard
            </Link>
            <button type="button" onClick={onLogout} className={cn(accountLinkClass, "w-full text-left")}>
              <LogOut /> Logout
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <Link href="/login" onClick={onClose} className={cn(buttonVariants({ variant: "secondary" }), navSecondaryButtonClass)}>
              Login
            </Link>
            <Link href="/register" onClick={onClose} className={buttonVariants()}>
              Register
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
