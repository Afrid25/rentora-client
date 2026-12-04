"use client"

import { useTransition, type ReactNode } from "react"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"

import { rowButtonClass } from "@/lib/styles"
import { cn } from "@/lib/utils"
import type { ActionResult } from "@/types/dashboard"

type Props = {
  /** A server action with its arguments already bound, e.g. deleteEquipment.bind(null, id) */
  action: () => Promise<ActionResult>
  label: string
  /** A rendered icon element, e.g. <Trash2 />. Must be an element, not the component itself,
   *  because component functions can't be passed from Server to Client Components. */
  icon: ReactNode
  tone?: "neutral" | "success" | "danger"
  /** Ask before running (for destructive actions) */
  confirmText?: string
}

const TONE_CLASS = {
  neutral: "hover:border-text hover:text-text",
  success: "hover:border-success hover:text-success",
  danger: "hover:border-danger hover:text-danger",
}

// Small icon+label button used in table rows (Approve, Reject, Delete, Remove ...)
export default function ActionButton({ action, label, icon, tone = "neutral", confirmText }: Props) {
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    if (confirmText && !window.confirm(confirmText)) return

    startTransition(async () => {
      const result = await action()
      if (result.ok) toast.success(result.message)
      else toast.error(result.message)
    })
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className={cn(
        rowButtonClass,
        TONE_CLASS[tone]
      )}
    >
      {isPending ? (
        <Loader2 className="size-3.5 animate-spin" />
      ) : (
        <span className="inline-flex [&>svg]:size-3.5">{icon}</span>
      )}
      {label}
    </button>
  )
}
