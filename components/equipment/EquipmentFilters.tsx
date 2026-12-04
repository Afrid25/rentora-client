import Link from "next/link"
import { Search } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { fieldClass, inputClass, inputIconClass } from "@/lib/styles"
import { CATEGORY_OPTIONS, RENTAL_TYPE_OPTIONS } from "@/types/dashboard"
import type { EquipmentQuery } from "@/types/equipment"

const SORT_OPTIONS = [
  { value: "newest", label: "Recently added" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
]

const labelClass = "mb-1.5 block text-sm font-medium"

// A plain GET form: submitting puts the filters in the URL, the page reads them
// and asks the server for matching items. Works without client JavaScript.
export default function EquipmentFilters({ query }: { query: EquipmentQuery }) {
  return (
    <form action="/equipment" className="rounded-xl border bg-surface p-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <label htmlFor="search" className={labelClass}>Search</label>
          <div className="relative">
            <Search className={inputIconClass} />
            <input
              id="search"
              name="search"
              type="search"
              maxLength={80}
              defaultValue={query.search}
              placeholder="Equipment name or location"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="category" className={labelClass}>Category</label>
          <select id="category" name="category" defaultValue={query.category ?? ""} className={fieldClass}>
            <option value="">All categories</option>
            {CATEGORY_OPTIONS.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rentalType" className={labelClass}>Rental type</label>
          <select id="rentalType" name="rentalType" defaultValue={query.rentalType ?? ""} className={fieldClass}>
            <option value="">Any period</option>
            {RENTAL_TYPE_OPTIONS.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="minPrice" className={labelClass}>Min price (৳)</label>
          <input id="minPrice" name="minPrice" type="number" min={0} defaultValue={query.minPrice} placeholder="0" className={fieldClass} />
        </div>

        <div>
          <label htmlFor="maxPrice" className={labelClass}>Max price (৳)</label>
          <input id="maxPrice" name="maxPrice" type="number" min={0} defaultValue={query.maxPrice} placeholder="Any" className={fieldClass} />
        </div>

        <div>
          <label htmlFor="sort" className={labelClass}>Sort by</label>
          <select id="sort" name="sort" defaultValue={query.sort ?? "newest"} className={fieldClass}>
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>

        <label className="flex h-11 items-center gap-2.5 self-end text-sm font-medium">
          <input
            type="checkbox"
            name="available"
            value="true"
            defaultChecked={query.available === "true"}
            className="size-4 accent-accent"
          />
          Available only
        </label>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button type="submit" className={buttonVariants({ variant: "primary" })}>
          Apply filters
        </button>
        <Link href="/equipment" className={buttonVariants({ variant: "secondary" })}>
          Reset
        </Link>
      </div>
    </form>
  )
}
