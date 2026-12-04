import Link from "next/link"
import { Search } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { fieldClass, inputClass, inputIconClass } from "@/lib/styles"
import { cn } from "@/lib/utils"
import { CATEGORY_OPTIONS, RENTAL_TYPE_OPTIONS } from "@/types/dashboard"
import type { EquipmentQuery } from "@/types/equipment"

type Props = {
  query: EquipmentQuery
  /** The form is rendered twice (sidebar + mobile sheet), so ids need a prefix */
  idPrefix: string
}

const SORT_OPTIONS = [
  { value: "newest", label: "Recently added" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
]

const RENTAL_CHOICES = [{ value: "", label: "Any" }, ...RENTAL_TYPE_OPTIONS.map((type) => ({ value: type, label: type }))]

const groupTitleClass = "mb-2.5 block text-xs font-semibold tracking-widest text-muted uppercase"

// A plain GET form: submitting puts the filters in the URL, the page reads them
// and asks the server for matching items. Works without client JavaScript.
export default function EquipmentFilters({ query, idPrefix }: Props) {
  const id = (name: string) => `${idPrefix}-${name}`

  return (
    <form action="/equipment" className="space-y-6">
      <div>
        <label htmlFor={id("search")} className={groupTitleClass}>Search</label>
        <div className="relative">
          <Search className={inputIconClass} />
          <input
            id={id("search")}
            name="search"
            type="search"
            maxLength={80}
            defaultValue={query.search}
            placeholder="Name or location"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={id("category")} className={groupTitleClass}>Category</label>
        <select id={id("category")} name="category" defaultValue={query.category ?? ""} className={fieldClass}>
          <option value="">All categories</option>
          {CATEGORY_OPTIONS.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className={groupTitleClass}>Rental type</legend>
        <div className="grid grid-cols-4 gap-1 rounded-lg border bg-surface-2 p-1">
          {RENTAL_CHOICES.map((choice) => (
            <label key={choice.label} className="cursor-pointer">
              <input
                type="radio"
                name="rentalType"
                value={choice.value}
                defaultChecked={(query.rentalType ?? "") === choice.value}
                className="peer sr-only"
              />
              <span className="block rounded-md py-1.5 text-center text-xs font-medium text-muted transition-colors peer-checked:bg-surface peer-checked:text-text peer-checked:shadow-sm peer-focus-visible:ring-2 peer-focus-visible:ring-accent hover:text-text">
                {choice.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={groupTitleClass}>Price range (৳)</legend>
        <div className="flex items-center gap-2">
          <label htmlFor={id("minPrice")} className="sr-only">Minimum price</label>
          <input id={id("minPrice")} name="minPrice" type="number" min={0} inputMode="numeric" defaultValue={query.minPrice} placeholder="Min" className={fieldClass} />
          <span className="text-muted" aria-hidden>–</span>
          <label htmlFor={id("maxPrice")} className="sr-only">Maximum price</label>
          <input id={id("maxPrice")} name="maxPrice" type="number" min={0} inputMode="numeric" defaultValue={query.maxPrice} placeholder="Max" className={fieldClass} />
        </div>
      </fieldset>

      <div>
        <span className={groupTitleClass}>Availability</span>
        <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border bg-surface px-3.5 py-3 text-sm font-medium">
          Available only
          <input
            type="checkbox"
            name="available"
            value="true"
            defaultChecked={query.available === "true"}
            className="size-4 accent-accent"
          />
        </label>
      </div>

      <div>
        <label htmlFor={id("sort")} className={groupTitleClass}>Sort by</label>
        <select id={id("sort")} name="sort" defaultValue={query.sort ?? "newest"} className={fieldClass}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3 border-t pt-5">
        <Link href="/equipment" className={buttonVariants({ variant: "secondary" })}>Reset</Link>
        <button type="submit" className={cn(buttonVariants({ variant: "primary" }))}>Apply</button>
      </div>
    </form>
  )
}
