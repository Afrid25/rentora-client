import Image from "next/image"
import Link from "next/link"
import { MapPin } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { formatCurrency } from "@/lib/format"
import { canOptimizeImage } from "@/lib/images"
import { cn } from "@/lib/utils"
import type { Equipment } from "@/types/equipment"

// Reused on the home page and the All Equipment page.
// The details page is private: a logged-out visitor is sent to login there
// and comes back to the same details page afterwards.
export default function EquipmentCard({ equipment }: { equipment: Equipment }) {
  const { _id, name, category, image, price, rentalType, location, quantity } = equipment
  const isAvailable = quantity > 0
  const availability = isAvailable ? "Available" : "Unavailable"

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border bg-surface transition-colors hover:border-accent">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-2">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(min-width: 1024px) 33vw, 50vw"
          unoptimized={!canOptimizeImage(image)}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute top-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-md bg-surface px-2 py-0.5 text-[11px] font-medium sm:top-3 sm:left-3 sm:text-xs">
          {category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h3 className="line-clamp-2 min-h-[2lh] text-sm leading-snug sm:line-clamp-1 sm:min-h-0 sm:text-lg">{name}</h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-muted sm:text-sm">
          <MapPin className="size-3.5 shrink-0 sm:size-4" />
          <span className="truncate">{location}</span>
        </p>

        <div className="mt-3 mb-4 flex flex-wrap items-end justify-between gap-x-2 gap-y-1 sm:mt-4 sm:mb-5">
          <p className="leading-tight">
            <span className="font-heading text-base font-semibold sm:text-2xl">{formatCurrency(price)}</span>
            <span className="text-xs text-muted sm:text-sm"> / {rentalType}</span>
          </p>
          <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium sm:text-sm", isAvailable ? "text-success" : "text-danger")}>
            <span className={cn("size-1.5 rounded-full", isAvailable ? "bg-success" : "bg-danger")} aria-hidden />
            {availability}
          </span>
        </div>

        <Link
          href={`/equipment/${_id}`}
          className={cn(buttonVariants({ variant: "secondary" }), "mt-auto w-full max-sm:h-9 max-sm:text-xs")}
        >
          View Details
        </Link>
      </div>
    </article>
  )
}
