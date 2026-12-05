"use client"

import Link from "next/link"
import { Menu } from "@base-ui/react/menu"
import { ChevronDown, LayoutDashboard, LogOut, UserRound } from "lucide-react"

import UserAvatar from "@/components/shared/UserAvatar"
import { getRoleLabel, PROFILE_HREF, type NavUser } from "./shared"

type Props = {
  user: NavUser
  dashboardHref: string
  onLogout: () => void
}

const itemClass =
  "flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-text outline-none select-none data-highlighted:bg-surface-2 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted"

// Red on light surfaces; in dark mode the pale badge red keeps AA contrast
const logoutItemClass =
  "flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium text-danger outline-none select-none dark:text-badge-danger-bg data-highlighted:bg-badge-danger-bg data-highlighted:text-badge-danger-fg [&_svg]:size-4 [&_svg]:shrink-0"

// Desktop account menu: click the avatar to open. Base UI handles outside
// click, Escape, arrow keys and focus return to the avatar button.
export default function UserMenu({ user, dashboardHref, onLogout }: Props) {
  const roleLabel = getRoleLabel(user.role)

  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={`Account menu for ${user.name}`}
        className="group flex items-center gap-1 rounded-full p-1 pr-2 text-on-primary transition-colors outline-none hover:bg-on-primary/10 focus-visible:ring-2 focus-visible:ring-accent data-popup-open:bg-on-primary/10"
      >
        <UserAvatar name={user.name} image={user.image} className="size-9 bg-accent text-sm text-on-accent" />
        <ChevronDown className="size-4 transition-transform duration-150 group-data-popup-open:rotate-180" />
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner sideOffset={12} align="end" className="z-60">
          <Menu.Popup className="w-72 origin-(--transform-origin) rounded-xl border bg-surface p-1.5 text-text shadow-md outline-none transition-[opacity,scale] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <div className="flex items-center gap-3 px-2.5 pt-2 pb-3">
              <UserAvatar name={user.name} image={user.image} className="size-11 bg-accent text-sm text-on-accent" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{user.name}</p>
                <p className="truncate text-xs text-muted">{user.email}</p>
                <span className="mt-1.5 inline-block rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-semibold">
                  {roleLabel}
                </span>
              </div>
            </div>

            <Menu.Separator className="mb-1.5 h-px bg-border" />

            <Menu.LinkItem render={<Link href={PROFILE_HREF} />} closeOnClick className={itemClass}>
              <UserRound /> My Profile
            </Menu.LinkItem>
            <Menu.LinkItem render={<Link href={dashboardHref} />} closeOnClick className={itemClass}>
              <LayoutDashboard /> Dashboard
            </Menu.LinkItem>

            <Menu.Separator className="my-1.5 h-px bg-border" />

            <Menu.Item onClick={onLogout} className={logoutItemClass}>
              <LogOut /> Logout
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
