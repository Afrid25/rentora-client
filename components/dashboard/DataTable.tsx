import type { LucideIcon } from "lucide-react"

import UserAvatar from "@/components/shared/UserAvatar"
import { cn } from "@/lib/utils"

// Small table kit so every dashboard table looks the same.
// Wide tables scroll sideways on phones instead of breaking the layout.

export function TableCard({ title, count, children }: { title?: string; count?: number; children: React.ReactNode }) {
  return (
    <section className="overflow-hidden rounded-xl border bg-surface">
      {title && (
        <header className="flex items-center justify-between border-b px-5 py-4">
          <h2 className="text-lg">{title}</h2>
          {count !== undefined && (
            <span className="rounded-full bg-surface-2 px-2.5 py-0.5 text-xs font-semibold text-muted">{count}</span>
          )}
        </header>
      )}
      <div className="overflow-x-auto">{children}</div>
    </section>
  )
}

export function Table({ children }: { children: React.ReactNode }) {
  return <table className="w-full min-w-[720px] text-left text-sm">{children}</table>
}

export function Th({ children, className }: { children?: React.ReactNode; className?: string }) {
  return (
    <th scope="col" className={cn("bg-surface-2 px-5 py-3 text-xs font-semibold tracking-wider text-muted uppercase", className)}>
      {children}
    </th>
  )
}

export function Tr({ children }: { children: React.ReactNode }) {
  return <tr className="border-t transition-colors hover:bg-surface-2/50">{children}</tr>
}

export function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={cn("px-5 py-4 align-middle", className)}>{children}</td>
}

// Picture + title + subtitle, used in the first column of most tables
export function CellMedia({ image, title, subtitle, isRound = false }: { image?: string; title: string; subtitle?: string; isRound?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      {isRound ? (
        <UserAvatar name={title} image={image} className="size-10 border bg-surface-2 text-sm" />
      ) : image ? (
        // eslint-disable-next-line @next/next/no-img-element -- images come from any host (imgbb, Google avatars, pasted links)
        <img src={image} alt="" className="size-10 shrink-0 rounded-lg border object-cover" />
      ) : (
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-surface-2 font-semibold">
          {title.charAt(0).toUpperCase()}
        </span>
      )}
      <div className="min-w-0">
        <p className="truncate font-medium">{title}</p>
        {subtitle && <p className="truncate text-xs text-muted">{subtitle}</p>}
      </div>
    </div>
  )
}

export function EmptyState({ icon: Icon, title, description, action }: { icon: LucideIcon; title: string; description: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-surface-2">
        <Icon className="size-6 text-muted" />
      </span>
      <h3 className="mt-4 text-lg">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
