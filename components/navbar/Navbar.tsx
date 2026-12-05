"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Menu, X } from "lucide-react"
import { toast } from "sonner"

import { buttonVariants } from "@/components/ui/button"
import { signOut, useSession } from "@/lib/auth-client"
import { NAV_LINKS } from "@/lib/data/home"
import { getDashboardPath } from "@/lib/roles"
import { cn } from "@/lib/utils"
import Logo from "./Logo"
import MobileMenu from "./MobileMenu"
import { activeNavLinkClass, glassClass, navLinkClass, navSecondaryButtonClass } from "./shared"
import ThemeToggle from "./ThemeToggle"
import UserMenu from "./UserMenu"

// Body classes that stop the page scrolling behind the open mobile menu
// (lg:overflow-auto frees it again if the window grows to desktop size)
const SCROLL_LOCK_CLASSES = ["overflow-hidden", "lg:overflow-auto"]

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { data: session, isPending } = useSession()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const user = session?.user ?? null
  const dashboardHref = getDashboardPath(user?.role)
  const links = user ? [...NAV_LINKS, { label: "Dashboard", href: dashboardHref }] : NAV_LINKS

  // Lock page scroll and listen for Escape while the mobile menu is open
  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false)
    }

    document.body.classList.add(...SCROLL_LOCK_CLASSES)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.classList.remove(...SCROLL_LOCK_CLASSES)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)
  const toggleMenu = () => setIsMenuOpen((open) => !open)

  const isActive = (href: string) =>
    href.startsWith("/dashboard") ? pathname.startsWith("/dashboard") : pathname === href

  const handleLogout = async () => {
    closeMenu()
    const { error } = await signOut()
    if (error) {
      toast.error(error.message ?? "Could not log out. Please try again.")
      return
    }
    toast.success("Logged out. See you again soon!")
    router.push("/")
    router.refresh()
  }

  const pageLinks = links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={closeMenu}
      aria-current={isActive(link.href) ? "page" : undefined}
      className={cn(navLinkClass, isActive(link.href) && activeNavLinkClass)}
    >
      {link.label}
    </Link>
  ))

  // While the session loads, keep the space so the bar does not jump
  const desktopAccount = isPending ? (
    <span className="size-11 animate-pulse rounded-full bg-on-primary/10" aria-hidden />
  ) : user ? (
    <UserMenu user={user} dashboardHref={dashboardHref} onLogout={handleLogout} />
  ) : (
    <>
      <Link href="/login" className={cn(buttonVariants({ variant: "secondary" }), navSecondaryButtonClass)}>
        Login
      </Link>
      <Link href="/register" className={buttonVariants()}>
        Register
      </Link>
    </>
  )

  return (
    // Fixed so the banner photo shows through the glass.
    // Its height is --nav-h in globals.css.
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3">
      <nav
        aria-label="Main navigation"
        className={`relative mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full pr-2 pl-5 md:pr-3 md:pl-6 ${glassClass}`}
      >
        {/* Glossy highlight along the top edge */}
        <span className="pointer-events-none absolute inset-x-1/6 top-0 h-px bg-linear-to-r from-transparent via-on-primary/50 to-transparent" />

        <Logo />

        {/* Desktop */}
        <div className="hidden items-center gap-1 lg:flex">{pageLinks}</div>
        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          {desktopAccount}
        </div>

        {/* Phones and tablets */}
        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="grid size-10 place-items-center rounded-full text-on-primary transition-colors outline-none hover:bg-on-primary/10 focus-visible:ring-2 focus-visible:ring-accent"
          >
            {isMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <MobileMenu
          links={pageLinks}
          user={isPending ? null : user}
          dashboardHref={dashboardHref}
          onClose={closeMenu}
          onLogout={handleLogout}
        />
      )}
    </header>
  )
}
