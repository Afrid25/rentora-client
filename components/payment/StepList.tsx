import type { LucideIcon } from "lucide-react"

export type Step = { title: string; text: string; icon: LucideIcon }

// Numbered list of short "what now" steps with an icon each
export default function StepList({ title, steps }: { title: string; steps: Step[] }) {
  return (
    <section aria-label={title}>
      <h2 className="text-lg">{title}</h2>
      <ol className="mt-4 grid gap-3 sm:grid-cols-3">
        {steps.map(({ title: stepTitle, text, icon: Icon }, index) => (
          <li key={stepTitle} className="rounded-lg border bg-bg p-4">
            <div className="flex items-center justify-between">
              <span className="grid size-9 place-items-center rounded-lg bg-surface-2 text-text">
                <Icon className="size-4" aria-hidden />
              </span>
              <span className="font-heading text-sm font-semibold text-muted">0{index + 1}</span>
            </div>
            <p className="mt-3 text-sm font-semibold">{stepTitle}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
