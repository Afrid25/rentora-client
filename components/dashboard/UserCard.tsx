"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { LogIn, LogOut } from "lucide-react"

import StatusBadge from "@/components/dashboard/StatusBadge"
import { buttonVariants } from "@/components/ui/button"
import { signOut, useSession } from "@/lib/auth-client"
import { toRole } from "@/lib/roles"
import { sidebarExitClass } from "@/lib/styles"

// Reads the session for display only; route protection lives in the dashboard layout
export default function UserCard() {
  const router = useRouter()
  const { data: session, isPending } = useSession()

  async function handleLogout() {
    await signOut()
    router.push("/")
    router.refresh()
  }

  if (isPending) {
    return (
      <div className="flex items-center gap-3 px-3 py-2" aria-label="Loading account">
        <span className="size-9 animate-pulse rounded-full bg-on-primary/10" />
        <span className="h-3 flex-1 animate-pulse rounded bg-on-primary/10" />
      </div>
    )
  }

  if (!session) {
    return (
      <div className="space-y-3 rounded-lg bg-on-primary/5 p-3">
        <p className="text-sm text-on-primary/75">Sign in to see your rentals</p>
        <Link href="/login" className={buttonVariants({ className: "w-full" })}>
          <LogIn /> Login
        </Link>
      </div>
    )
  }

  const { name, image, role } = session.user

  return (
    <div className="space-y-1">
      <div className="flex items-center gap-3 rounded-lg px-3 py-2">
        {image ? (
          <Image src={image} alt="" width={36} height={36} unoptimized className="size-9 rounded-full object-cover" />
        ) : (
          <span className="grid size-9 place-items-center rounded-full bg-accent text-sm font-semibold text-on-accent">
            {name.charAt(0).toUpperCase()}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{name}</p>
          <StatusBadge status={toRole(role)} />
        </div>
      </div>

      <button type="button" onClick={handleLogout} className={sidebarExitClass}>
        <LogOut className="size-4" /> Logout
      </button>
    </div>
  )
}
