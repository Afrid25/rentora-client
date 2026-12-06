type Props = {
  /** Number of stat cards to draw (admin 6, owner 3) */
  cards: number
  /** Grid classes matching the real stat card grid */
  gridClass: string
}

const block = "animate-pulse rounded-lg bg-surface-2 motion-reduce:animate-none"

// Placeholder while the overview stats load: stat cards + chart, same sizes as the real ones
export default function OverviewSkeleton({ cards, gridClass }: Props) {
  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">Loading stats</span>
      <div className={`mb-6 grid gap-4 ${gridClass}`}>
        {Array.from({ length: cards }, (_, index) => (
          <div key={index} className="rounded-xl border bg-surface p-5">
            <div className="flex items-start justify-between">
              <div className={`${block} h-4 w-24`} />
              <div className={`${block} size-10`} />
            </div>
            <div className={`${block} mt-3 h-8 w-20`} />
          </div>
        ))}
      </div>
      <div className="rounded-xl border bg-surface p-5">
        <div className={`${block} h-5 w-40`} />
        <div className={`${block} mt-2 h-4 w-56`} />
        <div className={`${block} mt-6 h-72 w-full`} />
      </div>
    </div>
  )
}
