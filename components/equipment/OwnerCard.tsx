import Image from "next/image"
import { Mail } from "lucide-react"

import type { EquipmentDetails } from "@/types/equipment"

// "Listed by" box on the details page
export default function OwnerCard({ owner }: { owner: EquipmentDetails["owner"] }) {
  const initial = owner.name.trim().charAt(0).toUpperCase() || "?"

  return (
    <div className="flex items-center gap-4 rounded-xl border bg-surface p-4">
      {owner.image ? (
        <Image src={owner.image} alt="" width={48} height={48} unoptimized className="size-12 rounded-full object-cover" />
      ) : (
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary font-heading text-lg font-semibold text-on-primary">
          {initial}
        </span>
      )}
      <div className="min-w-0">
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">Listed by</p>
        <p className="truncate font-medium">{owner.name}</p>
        <a href={`mailto:${owner.email}`} className="flex items-center gap-1.5 truncate text-sm text-link hover:underline">
          <Mail className="size-3.5 shrink-0" /> {owner.email}
        </a>
      </div>
    </div>
  )
}
