import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import type { EquipmentQuery } from "@/types/equipment"

type Props = { query: EquipmentQuery; page: number; totalPages: number }

const linkClass =
  "inline-flex size-10 items-center justify-center rounded-lg border bg-surface text-sm font-medium transition-colors hover:border-accent focus-visible:ring-2 focus-visible:ring-accent outline-none"

// Keeps the current filters in every page link
function pageHref(query: EquipmentQuery, page: number): string {
  const params = new URLSearchParams()
  Object.entries({ ...query, page: String(page) }).forEach(([key, value]) => {
    if (value) params.set(key, value)
  })
  return `/equipment?${params}`
}

export default function Pagination({ query, page, totalPages }: Props) {
  if (totalPages <= 1) return null
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && (
        <Link href={pageHref(query, page - 1)} className={linkClass} aria-label="Previous page">
          <ChevronLeft className="size-4" />
        </Link>
      )}
      {pages.map((number) => (
        <Link
          key={number}
          href={pageHref(query, number)}
          aria-current={number === page ? "page" : undefined}
          className={cn(linkClass, number === page && "border-accent bg-accent text-on-accent")}
        >
          {number}
        </Link>
      ))}
      {page < totalPages && (
        <Link href={pageHref(query, page + 1)} className={linkClass} aria-label="Next page">
          <ChevronRight className="size-4" />
        </Link>
      )}
    </nav>
  )
}
