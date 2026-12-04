"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowLeft, X } from "lucide-react"

import SidebarLink from "@/components/dashboard/SidebarLink"
import UserCard from "@/components/dashboard/UserCard"
import Logo from "@/components/navbar/Logo"
import ThemeToggle from "@/components/navbar/ThemeToggle"
import type { MenuItem } from "@/lib/dashboardMenu"
import { sidebarExitClass } from "@/lib/styles"

type Props = {
  links: MenuItem[]
  roleLabel: string
  onClose: () => void
}

export default function Sidebar({ links, roleLabel, onClose }: Props) {
  const pathname = usePathname()

  // The longest matching href wins, so "/dashboard/client" is not active on "/dashboard/client/favorites"
  const activeHref = links
    .filter((link) => pathname === link.href || pathname.startsWith(`${link.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href

  function isActive(href: string) {
    return href === activeHref
  }

  return (
    <div className="flex h-full flex-col bg-primary text-on-primary">
      <div className="flex h-20 items-center justify-between px-6">
        <Logo />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="grid size-9 place-items-center rounded-lg hover:bg-on-primary/10 lg:hidden"
        >
          <X className="size-5" />
        </button>
      </div>

      <p className="px-6 pt-2 pb-3 text-xs font-semibold tracking-widest text-on-primary/50 uppercase">{roleLabel}</p>

      <nav aria-label="Dashboard" className="flex-1 space-y-1 overflow-y-auto px-3">
        {links.map((item) => (
          <SidebarLink key={item.href} item={item} isActive={isActive(item.href)} onNavigate={onClose} />
        ))}
      </nav>

      <div className="space-y-1 border-t border-on-primary/10 p-3">
        <UserCard />
        <div className="flex items-center justify-between gap-2">
          <Link href="/" onClick={onClose} className={sidebarExitClass}>
            <ArrowLeft className="size-4" /> Back to home
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </div>
  )
}
