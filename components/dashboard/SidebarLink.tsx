import Link from "next/link"

import type { MenuItem } from "@/lib/dashboardMenu"
import { cn } from "@/lib/utils"

type Props = {
  item: MenuItem
  isActive: boolean
  onNavigate: () => void
}

export default function SidebarLink({ item, isActive, onNavigate }: Props) {
  const { label, href, icon: Icon } = item

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-accent",
        isActive ? "bg-on-primary/10 text-accent" : "text-on-primary/75 hover:bg-on-primary/5 hover:text-on-primary"
      )}
    >
      {/* Amber bar on the left edge of the active link */}
      {isActive && <span className="absolute inset-y-2 left-0 w-1 rounded-r bg-accent" />}
      <Icon className="size-[18px] shrink-0" />
      {label}
    </Link>
  )
}
