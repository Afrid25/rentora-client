import type { ReactNode } from "react"
import { CircleCheck, CircleX, ShieldCheck } from "lucide-react"

import { cn } from "@/lib/utils"

type Props = {
  tone: "success" | "cancelled"
  eyebrow: string
  title: string
  description: string
  /** Receipt, next steps... shown under the heading */
  children?: ReactNode
  /** Buttons/links in the footer of the card */
  actions: ReactNode
}

const TONE_STYLES = {
  success: { icon: CircleCheck, circle: "bg-badge-success-bg text-badge-success-fg ring-badge-success-bg/40" },
  cancelled: { icon: CircleX, circle: "bg-badge-pending-bg text-badge-pending-fg ring-badge-pending-bg/40" },
} as const

// Shared card for the pages Stripe sends the customer back to
export default function PaymentResult({ tone, eyebrow, title, description, children, actions }: Props) {
  const { icon: Icon, circle } = TONE_STYLES[tone]

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-20">
      <article className="overflow-hidden rounded-xl border bg-surface">
        <header className="flex flex-col items-center px-6 pt-10 pb-8 text-center sm:px-10">
          <span className={cn("grid size-16 place-items-center rounded-full ring-8", circle)}>
            <Icon className="size-8" strokeWidth={2.25} aria-hidden />
          </span>
          <p className="mt-6 text-xs font-semibold tracking-widest text-muted uppercase">{eyebrow}</p>
          <h1 className="mt-2 text-4xl leading-tight md:text-5xl">{title}</h1>
          <p className="mt-3 max-w-md leading-relaxed text-muted">{description}</p>
        </header>

        {children && <div className="space-y-8 border-t px-6 py-8 sm:px-10">{children}</div>}

        <footer className="flex flex-col-reverse gap-3 border-t bg-surface-2/60 px-6 py-5 sm:flex-row sm:justify-center sm:px-10">
          {actions}
        </footer>
      </article>

      <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted">
        <ShieldCheck className="size-4 shrink-0" aria-hidden />
        Payments are processed securely by Stripe. Rentora never stores your card details.
      </p>
    </div>
  )
}
