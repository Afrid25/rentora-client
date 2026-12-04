// Skeleton while the details page loads (same layout as the real page)
export default function EquipmentDetailsLoading() {
  const block = "animate-pulse rounded-lg bg-surface-2"

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16" aria-busy="true" aria-label="Loading equipment">
      <div className={`${block} mb-8 h-4 w-32`} />
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className={`${block} aspect-[4/3] w-full rounded-xl`} />
        <div className="space-y-5">
          <div className={`${block} h-6 w-28`} />
          <div className={`${block} h-12 w-4/5`} />
          <div className={`${block} h-5 w-1/2`} />
          <div className={`${block} h-24 w-full rounded-xl`} />
          <div className="grid grid-cols-2 gap-3">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className={`${block} h-16`} />
            ))}
          </div>
          <div className="flex gap-3">
            <div className={`${block} h-12 flex-1`} />
            <div className={`${block} h-12 flex-1`} />
          </div>
        </div>
      </div>
    </div>
  )
}
