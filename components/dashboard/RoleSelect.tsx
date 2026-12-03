"use client"

import { useTransition } from "react"
import { toast } from "sonner"

import { changeUserRole } from "@/lib/actions/users"
import type { Role } from "@/lib/roles"
import { cn } from "@/lib/utils"

type Props = { userId: string; role: Role; isSelf: boolean }

// Admin changes a user's role straight from the table row
export default function RoleSelect({ userId, role, isSelf }: Props) {
  const [isPending, startTransition] = useTransition()

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const next = event.target.value
    if (next === "admin" && !window.confirm("Give this user full admin access?")) {
      event.target.value = role
      return
    }

    startTransition(async () => {
      const result = await changeUserRole(userId, next)
      if (result.ok) toast.success(result.message)
      else {
        toast.error(result.message)
        event.target.value = role
      }
    })
  }

  return (
    <select
      aria-label="Change role"
      defaultValue={role}
      onChange={handleChange}
      disabled={isSelf || isPending}
      title={isSelf ? "You cannot change your own role" : undefined}
      className={cn(
        "h-8 rounded-lg border bg-surface px-2 text-xs font-medium capitalize outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 disabled:opacity-50",
        isPending && "animate-pulse"
      )}
    >
      <option value="customer">Customer</option>
      <option value="owner">Owner</option>
      <option value="admin">Admin</option>
    </select>
  )
}
