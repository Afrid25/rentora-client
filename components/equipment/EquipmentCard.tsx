import Image from "next/image"
import Link from "next/link"
import { MapPin } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import type { Equipment } from "@/types/equipment"

// Reused on the home page and the All Equipment page.
// The details page is private, so logged-out users are sent to login there.
export default function EquipmentCard({ equipment }: { equipment: Equipment }) {
  const { _id, name, category, image, price, rentalType, location, quantity } =
    equipment
  const isAvailable = quantity > 0

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border bg-surface transition-colors hover:border-accent">
      <div className="relative aspect-[4/3]">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute top-3 left-3 rounded-md bg-surface px-2 py-1 text-xs font-medium">
          {category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-1 text-lg">{name}</h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted">
          <MapPin className="size-4" /> {location}
        </p>

        <div className="mt-4 flex items-end justify-between">
          <p>
            <span className="font-heading text-2xl font-semibold">${price}</span>
            <span className="text-sm text-muted"> / {rentalType}</span>
          </p>
          <span className={`text-sm font-medium ${isAvailable ? "text-success" : "text-danger"}`}>
            {isAvailable ? `${quantity} available` : "Unavailable"}
          </span>
        </div>

        <Link
          href={`/equipment/${_id}`}
          className={`${buttonVariants({ variant: "secondary" })} mt-5 w-full`}
        >
          View Details
        </Link>
      </div>
    </article>
  )
}
