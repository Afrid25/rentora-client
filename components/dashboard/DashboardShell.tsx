"use client"

import { useEffect, useState } from "react"

import MobileTopbar from "@/components/dashboard/MobileTopbar"
import Sidebar from "@/components/dashboard/Sidebar"
import { DASHBOARD_NAV, ROLE_LABELS } from "@/lib/dashboard-nav"
import type { Role } from "@/lib/roles"
import { cn } from "@/lib/utils"

type Props = {
  role: Role
  children: React.ReactNode
}

const SIDEBAR_WIDTH = "w-[260px]"

export default function DashboardShell({ role, children }: Props) {
  const [isOpen, setIsOpen] = useState(false)

  function openDrawer() {
    setIsOpen(true)
  }

  function closeDrawer() {
    setIsOpen(false)
  }

  // While the drawer is open: lock page scroll and close it on Escape
  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen])

  const sidebar = <Sidebar links={DASHBOARD_NAV[role]} roleLabel={ROLE_LABELS[role]} onClose={closeDrawer} />

  return (
    <div className="min-h-screen bg-bg">
      {/* Desktop sidebar */}
      <aside className={cn("fixed inset-y-0 left-0 z-40 hidden lg:block", SIDEBAR_WIDTH)}>{sidebar}</aside>

      {/* Mobile / tablet: top bar + slide-in drawer */}
      <MobileTopbar isOpen={isOpen} onOpen={openDrawer} />

      <div
        onClick={closeDrawer}
        aria-hidden
        className={cn(
          "fixed inset-0 z-40 bg-primary/60 transition-opacity duration-200 lg:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />
      <aside
        id="dashboard-drawer"
        inert={!isOpen}
        className={cn(
          "fixed inset-y-0 left-0 z-50 transition-transform duration-200 lg:hidden",
          SIDEBAR_WIDTH,
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {sidebar}
      </aside>

      <main className="lg:pl-[260px]">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">{children}</div>
      </main>
    </div>
  )
}
