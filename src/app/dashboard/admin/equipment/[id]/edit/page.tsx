import { notFound } from "next/navigation"
import { Mail } from "lucide-react"

import ApiNotice from "@/components/dashboard/ApiNotice"
import EquipmentForm from "@/components/dashboard/EquipmentForm"
import PageHeader from "@/components/dashboard/PageHeader"
import StatusBadge from "@/components/dashboard/StatusBadge"
import UserAvatar from "@/components/shared/UserAvatar"
import { adminUpdateEquipment } from "@/lib/actions/equipment"
import { requireRole } from "@/lib/dal"
import { apiGet } from "@/lib/server-api"
import type { EquipmentInput } from "@/types/dashboard"
import type { EquipmentDetails } from "@/types/equipment"

export const metadata = { title: "Update Equipment | Rentora" }

const HEADER = { eyebrow: "Admin dashboard", title: "Update equipment" }

// Who listed it. Read-only: an admin can change the listing, never its owner.
function OwnerSummary({ owner, status }: { owner: EquipmentDetails["owner"]; status: string }) {
  return (
    <section className="mb-6 flex flex-col gap-4 rounded-xl border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <UserAvatar name={owner.name} image={owner.image} className="size-11 bg-primary font-heading text-on-primary" />
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-widest text-muted uppercase">Listed by</p>
          <p className="truncate font-medium">{owner.name}</p>
          <p className="flex items-center gap-1.5 truncate text-sm text-muted">
            <Mail className="size-3.5 shrink-0" /> {owner.email}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 text-sm text-muted">
        Current status <StatusBadge status={status} />
      </div>
    </section>
  )
}

export default async function AdminEditEquipmentPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("admin")
  const { id } = await params
  // Admins can read a listing in any status here (Pending / Approved / Rejected)
  const { data: item, error, status } = await apiGet<EquipmentDetails | null>(`/equipment/${encodeURIComponent(id)}`, null)

  if (status === 400 || status === 404) notFound()
  if (!item) {
    return (
      <>
        <PageHeader {...HEADER} />
        <ApiNotice error={error ?? "Could not load this equipment."} />
      </>
    )
  }

  const initial: EquipmentInput = {
    name: item.name,
    description: item.description,
    category: item.category,
    location: item.location,
    price: item.price,
    rentalType: item.rentalType,
    quantity: item.quantity,
    condition: item.condition ?? "",
    brand: item.brand ?? "",
    model: item.model ?? "",
    image: item.image,
    terms: item.terms,
  }

  return (
    <>
      <PageHeader {...HEADER} description={`Editing “${item.name}”. The listing keeps its current status.`} />
      <OwnerSummary owner={item.owner} status={item.status} />
      <EquipmentForm
        saveAction={adminUpdateEquipment.bind(null, item._id)}
        initial={initial}
        submitLabel="Save changes"
        redirectTo="/dashboard/admin/equipment"
        footerNote="Admin edits keep the current status. The owner can't be changed."
      />
    </>
  )
}
