import { PackageSearch } from "lucide-react"

import ActiveFilters, { countActiveFilters } from "@/components/equipment/ActiveFilters"
import EquipmentCard from "@/components/equipment/EquipmentCard"
import EquipmentFilters from "@/components/equipment/EquipmentFilters"
import FiltersSheet from "@/components/equipment/FiltersSheet"
import Pagination from "@/components/equipment/Pagination"
import Section from "@/components/shared/Section"
import SectionHeading from "@/components/shared/SectionHeading"
import { getEquipmentList } from "@/lib/api/equipment"
import type { EquipmentQuery } from "@/types/equipment"

export const metadata = { title: "All Equipment | Rentora" }

type SearchParams = Promise<Record<string, string | string[] | undefined>>

const QUERY_KEYS = [
  "search", "location", "category", "rentalType", "minPrice", "maxPrice", "available", "sort", "page",
] as const satisfies readonly (keyof EquipmentQuery)[]

// Keep only the filters we know, one string each (?a=1&a=2 -> "1")
function toQuery(params: Awaited<SearchParams>): EquipmentQuery {
  const query: EquipmentQuery = {}
  QUERY_KEYS.forEach((key) => {
    const value = params[key]
    const text = (Array.isArray(value) ? value[0] : value)?.trim()
    if (text) query[key] = text
  })
  return query
}

function resultLabel(total: number, error: string | null): string {
  if (error) return error
  return `${total} item${total === 1 ? "" : "s"} found`
}

export default async function AllEquipmentPage({ searchParams }: { searchParams: SearchParams }) {
  const query = toQuery(await searchParams)
  const { data, error } = await getEquipmentList(query)
  const activeCount = countActiveFilters(query)

  return (
    <Section>
      <SectionHeading
        eyebrow="All equipment"
        title="Find the right gear to rent"
        description="Approved listings from verified owners. Search by name or location and narrow it down with filters."
      />

      <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-[calc(var(--nav-h)+1.5rem)] rounded-xl border bg-surface p-5">
            <h2 className="mb-5 text-lg">Filters</h2>
            <EquipmentFilters query={query} idPrefix="sidebar" />
          </div>
        </aside>

        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted" aria-live="polite">{resultLabel(data.total, error)}</p>
            <FiltersSheet activeCount={activeCount}>
              <EquipmentFilters query={query} idPrefix="sheet" />
            </FiltersSheet>
          </div>

          {activeCount > 0 && (
            <div className="mb-6">
              <ActiveFilters query={query} />
            </div>
          )}

          {data.items.length === 0 ? (
            <div className="flex flex-col items-center rounded-xl border bg-surface p-12 text-center">
              <PackageSearch className="size-10 text-muted" />
              <h3 className="mt-4 text-lg">No equipment matches</h3>
              <p className="mt-1 text-sm text-muted">Try a different search or clear the filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
              {data.items.map((item) => (
                <EquipmentCard key={item._id} equipment={item} />
              ))}
            </div>
          )}

          <Pagination query={query} page={data.page} totalPages={data.totalPages} />
        </div>
      </div>
    </Section>
  )
}
