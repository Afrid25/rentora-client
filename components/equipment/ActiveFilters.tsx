import Link from "next/link"
import { X } from "lucide-react"

import { formatCurrency } from "@/lib/format"
import type { EquipmentQuery } from "@/types/equipment"

type Chip = { label: string; remove: (keyof EquipmentQuery)[] }

// One chip per active filter (sort and page are not filters)
function getChips(query: EquipmentQuery): Chip[] {
  const chips: Chip[] = []
  if (query.search) chips.push({ label: `“${query.search}”`, remove: ["search"] })
  if (query.location) chips.push({ label: query.location, remove: ["location"] })
  if (query.category) chips.push({ label: query.category, remove: ["category"] })
  if (query.rentalType) chips.push({ label: query.rentalType, remove: ["rentalType"] })
  if (query.minPrice || query.maxPrice) {
    const min = query.minPrice ? formatCurrency(Number(query.minPrice)) : "Any"
    const max = query.maxPrice ? formatCurrency(Number(query.maxPrice)) : "Any"
    chips.push({ label: `${min} – ${max}`, remove: ["minPrice", "maxPrice"] })
  }
  if (query.available === "true") chips.push({ label: "Available only", remove: ["available"] })
  return chips
}

// Same URL without the removed filters; the page goes back to 1
function hrefWithout(query: EquipmentQuery, remove: (keyof EquipmentQuery)[]): string {
  const params = new URLSearchParams()
  Object.entries(query).forEach(([key, value]) => {
    if (value && key !== "page" && !remove.includes(key as keyof EquipmentQuery)) params.set(key, value)
  })
  const search = params.toString()
  return search ? `/equipment?${search}` : "/equipment"
}

export function countActiveFilters(query: EquipmentQuery): number {
  return getChips(query).length
}

export default function ActiveFilters({ query }: { query: EquipmentQuery }) {
  const chips = getChips(query)
  if (chips.length === 0) return null

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <Link
          key={chip.label}
          href={hrefWithout(query, chip.remove)}
          aria-label={`Remove filter ${chip.label}`}
          className="group inline-flex items-center gap-1.5 rounded-full border bg-surface py-1 pr-2 pl-3 text-xs font-medium transition-colors hover:border-text"
        >
          {chip.label}
          <X className="size-3.5 text-muted group-hover:text-text" />
        </Link>
      ))}
      <Link href={hrefWithout({ sort: query.sort }, [])} className="ml-1 text-xs font-semibold text-link hover:underline">
        Clear all
      </Link>
    </div>
  )
}
