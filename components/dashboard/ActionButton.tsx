"use client"

import { useState, useTransition, type ReactNode } from "react"
import { AlertDialog } from "@base-ui/react/alert-dialog"
import { AlertTriangle, Loader2 } from "lucide-react"
import { toast } from "sonner"

import { buttonVariants } from "@/components/ui/button"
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
  /** Ask in a confirmation dialog before running (for destructive actions) */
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
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  // Runs the server action; the page revalidates, so the row updates or disappears
  function runAction() {
    startTransition(async () => {
      const result = await action()
      setIsConfirmOpen(false)
      if (result.ok) toast.success(result.message)
      else toast.error(result.message)
    })
  }

  // Keep the dialog open while the action is running
  function handleOpenChange(open: boolean) {
    if (!isPending) setIsConfirmOpen(open)
  }

  const buttonClass = cn(rowButtonClass, TONE_CLASS[tone])
  const buttonContent = (
    <>
      {isPending ? (
        <Loader2 className="size-3.5 animate-spin" />
      ) : (
        <span className="inline-flex [&>svg]:size-3.5">{icon}</span>
      )}
      {label}
    </>
  )

  if (!confirmText) {
    return (
      <button type="button" onClick={runAction} disabled={isPending} className={buttonClass}>
        {buttonContent}
      </button>
    )
  }

  return (
    <AlertDialog.Root open={isConfirmOpen} onOpenChange={handleOpenChange}>
      <AlertDialog.Trigger disabled={isPending} className={buttonClass}>
        {buttonContent}
      </AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-50 bg-primary/60 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <AlertDialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border bg-surface p-6 text-text transition-[scale,opacity] duration-150 data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0">
          <div className="flex gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-danger/10 text-danger">
              <AlertTriangle className="size-5" />
            </span>
            <div className="min-w-0">
              <AlertDialog.Title className="text-lg leading-snug">{confirmText}</AlertDialog.Title>
              <AlertDialog.Description className="mt-1 text-sm text-muted">
                This action is permanent.
              </AlertDialog.Description>
            </div>
          </div>
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <AlertDialog.Close disabled={isPending} className={buttonVariants({ variant: "secondary" })}>
              Cancel
            </AlertDialog.Close>
            <button type="button" onClick={runAction} disabled={isPending} className={buttonVariants({ variant: "primary" })}>
              {isPending && <Loader2 className="animate-spin" />}
              {label}
            </button>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}
