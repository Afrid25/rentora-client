"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { ArrowLeft, LogOut, Menu, X } from "lucide-react"

import Logo from "@/components/navbar/Logo"
import ThemeToggle from "@/components/navbar/ThemeToggle"
import { signOut } from "@/lib/auth-client"
import { DASHBOARD_NAV, ROLE_LABELS } from "@/lib/dashboard-nav"
import type { Role } from "@/lib/roles"
import { cn } from "@/lib/utils"

type Props = {
  user: { name: string; email: string; image?: string | null; role: Role }
  children: React.ReactNode
}

const SIDEBAR_WIDTH = "w-64"

export default function DashboardShell({ user, children }: Props) {
  const pathname = usePathname()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  const links = DASHBOARD_NAV[user.role]
  // The longest matching href wins, so "/dashboard/owner" is not active on its sub-pages
  const activeHref = links
    .filter((link) => pathname === link.href || pathname.startsWith(`${link.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href

  async function handleLogout() {
    await signOut()
    router.push("/")
    router.refresh()
  }

  const sidebar = (
    <div className="flex h-full flex-col bg-primary text-on-primary">
      <div className="flex h-20 items-center justify-between px-6">
        <Logo />
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close menu"
          className="grid size-9 place-items-center rounded-lg hover:bg-on-primary/10 lg:hidden"
        >
          <X className="size-5" />
        </button>
      </div>

      <p className="px-6 pt-2 pb-3 text-xs font-semibold tracking-widest text-on-primary/50 uppercase">
        {ROLE_LABELS[user.role]}
      </p>

      <nav aria-label="Dashboard" className="flex-1 space-y-1 overflow-y-auto px-3">
        {links.map(({ label, href, icon: Icon }) => {
          const isActive = href === activeHref
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent",
                isActive ? "bg-on-primary/10 text-accent" : "text-on-primary/75 hover:bg-on-primary/5 hover:text-on-primary"
              )}
            >
              {isActive && <span className="absolute inset-y-2 left-0 w-1 rounded-r bg-accent" />}
              <Icon className="size-[18px] shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Who is logged in + exits */}
      <div className="space-y-1 border-t border-on-primary/10 p-3">
        <div className="flex items-center gap-3 rounded-lg px-3 py-2">
          {user.image ? (
            <Image src={user.image} alt="" width={36} height={36} unoptimized className="size-9 rounded-full object-cover" />
          ) : (
            <span className="grid size-9 place-items-center rounded-full bg-accent text-sm font-semibold text-on-accent">
              {user.name.charAt(0).toUpperCase()}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="truncate text-xs text-on-primary/60">{user.email}</p>
          </div>
          <ThemeToggle />
        </div>

        <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-on-primary/75 hover:bg-on-primary/5 hover:text-on-primary">
          <ArrowLeft className="size-4" /> Back to site
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-on-primary/75 hover:bg-on-primary/5 hover:text-on-primary"
        >
          <LogOut className="size-4" /> Logout
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-bg">
      {/* Desktop sidebar */}
      <aside className={cn("fixed inset-y-0 left-0 z-40 hidden lg:block", SIDEBAR_WIDTH)}>{sidebar}</aside>

      {/* Mobile: navy top bar + slide-in drawer */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-primary px-4 lg:hidden">
        <Logo />
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            aria-expanded={isOpen}
            className="grid size-10 place-items-center rounded-full text-on-primary hover:bg-on-primary/10"
          >
            <Menu className="size-6" />
          </button>
        </div>
      </header>

      <div
        onClick={() => setIsOpen(false)}
        aria-hidden
        className={cn(
          "fixed inset-0 z-40 bg-primary/60 transition-opacity lg:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 transition-transform duration-200 lg:hidden",
          SIDEBAR_WIDTH,
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {sidebar}
      </aside>

      <main className="lg:pl-64">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">{children}</div>
      </main>
    </div>
  )
}
