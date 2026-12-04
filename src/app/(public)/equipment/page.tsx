import { PackageSearch } from "lucide-react"

import EquipmentCard from "@/components/equipment/EquipmentCard"
import EquipmentFilters from "@/components/equipment/EquipmentFilters"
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

export default async function AllEquipmentPage({ searchParams }: { searchParams: SearchParams }) {
  const query = toQuery(await searchParams)
  const { data, error } = await getEquipmentList(query)

  return (
    <Section>
      <SectionHeading
        eyebrow="All equipment"
        title="Find the right gear to rent"
        description="Approved listings from verified owners. Search by name or location and narrow it down with filters."
      />

      <EquipmentFilters query={query} />

      <p className="mt-8 mb-6 text-sm text-muted" aria-live="polite">
        {error ? error : `${data.total} item${data.total === 1 ? "" : "s"} found`}
      </p>

      {data.items.length === 0 ? (
        <div className="flex flex-col items-center rounded-xl border bg-surface p-12 text-center">
          <PackageSearch className="size-10 text-muted" />
          <h3 className="mt-4 text-lg">No equipment matches</h3>
          <p className="mt-1 text-sm text-muted">Try a different search or reset the filters.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item) => (
            <EquipmentCard key={item._id} equipment={item} />
          ))}
        </div>
      )}

      <Pagination query={query} page={data.page} totalPages={data.totalPages} />
    </Section>
  )
}
