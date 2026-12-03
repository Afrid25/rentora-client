"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Menu, X } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { signOut, useSession } from "@/lib/auth-client"
import { NAV_LINKS } from "@/lib/data/home"
import Logo from "./Logo"
import ThemeToggle from "./ThemeToggle"

// Navy-tinted glass: stays readable over photos AND over white sections,
// in both light and dark mode
const glassClass =
  "border border-on-primary/15 bg-primary/75 shadow-lg shadow-primary/20 backdrop-blur-xl"

const textLinkClass =
  "rounded-full px-4 py-2 text-sm font-medium text-on-primary transition-colors hover:bg-on-primary/10 hover:text-accent"

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { data: session } = useSession()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  const handleLogout = async () => {
    await signOut()
    closeMenu()
    router.push("/")
  }

  // Page links: the active one is amber on a soft glass chip
  const pageLinks = NAV_LINKS.map((link) => {
    const isActive = pathname === link.href
    return (
      <Link
        key={link.href}
        href={link.href}
        onClick={closeMenu}
        className={`${textLinkClass} ${isActive ? "bg-on-primary/10 text-accent" : ""}`}
      >
        {link.label}
      </Link>
    )
  })

  // Login/Register for guests, Dashboard/Logout for signed-in users
  const authLinks = session ? (
    <>
      {/* Photo + role, so users always see who they are logged in as */}
      <Link href="/dashboard" onClick={closeMenu} className="flex items-center gap-2 rounded-full py-1 pr-3 pl-1 hover:bg-on-primary/10">
        {session.user.image ? (
          <Image src={session.user.image} alt="" width={32} height={32} unoptimized className="size-8 rounded-full object-cover" />
        ) : (
          <span className="grid size-8 place-items-center rounded-full bg-accent text-sm font-semibold text-on-accent">
            {session.user.name.charAt(0).toUpperCase()}
          </span>
        )}
        <span className="rounded-full bg-on-primary/10 px-2 py-0.5 text-xs font-semibold text-accent capitalize">
          {session.user.role}
        </span>
      </Link>
      <Link href="/dashboard" onClick={closeMenu} className={buttonVariants()}>
        Dashboard
      </Link>
      <button type="button" onClick={handleLogout} className={textLinkClass}>
        Logout
      </button>
    </>
  ) : (
    <>
      <Link href="/login" onClick={closeMenu} className={textLinkClass}>
        Login
      </Link>
      <Link href="/register" onClick={closeMenu} className={buttonVariants()}>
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
        <div className="hidden items-center gap-1 md:flex">{pageLinks}</div>
        <div className="hidden items-center gap-1 md:flex">
          <ThemeToggle />
          {authLinks}
        </div>

        {/* Mobile buttons */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="grid size-10 place-items-center rounded-full text-on-primary transition-colors hover:bg-on-primary/10"
          >
            {isMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu: same glass, drops below the bar */}
      {isMenuOpen && (
        <div className={`mx-auto mt-2 flex max-w-7xl flex-col gap-1 rounded-2xl p-3 md:hidden ${glassClass}`}>
          {pageLinks}
          <div className="mt-2 flex items-center gap-2 border-t border-on-primary/15 pt-3">
            {authLinks}
          </div>
        </div>
      )}
    </header>
  )
}
