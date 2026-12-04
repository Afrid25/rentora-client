import { Mail } from "lucide-react"

import UserAvatar from "@/components/shared/UserAvatar"
import type { EquipmentDetails } from "@/types/equipment"

// "Listed by" box on the details page
export default function OwnerCard({ owner }: { owner: EquipmentDetails["owner"] }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border bg-surface p-4">
      <UserAvatar name={owner.name} image={owner.image} className="size-12 bg-primary font-heading text-base text-on-primary" />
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
