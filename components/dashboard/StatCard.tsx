import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type Props = {
  label: string
  value: string | number
  icon: LucideIcon
  hint?: string
  /** Amber icon tile: use for the single most important number on the page */
  isHighlighted?: boolean
}

export default function StatCard({ label, value, icon: Icon, hint, isHighlighted = false }: Props) {
  return (
    <div className="flex h-full flex-col rounded-xl border bg-surface p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-muted">{label}</p>
        <span
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-lg",
            isHighlighted ? "bg-accent text-on-accent" : "bg-surface-2 text-text"
          )}
        >
          <Icon className="size-5" />
        </span>
      </div>
      <p className="mt-3 font-heading text-3xl font-semibold tracking-tight">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  )
}
