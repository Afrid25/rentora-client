import { notFound } from "next/navigation"

import ApiNotice from "@/components/dashboard/ApiNotice"
import EquipmentForm from "@/components/dashboard/EquipmentForm"
import PageHeader from "@/components/dashboard/PageHeader"
import { updateEquipment } from "@/lib/actions/equipment"
import { requireRole } from "@/lib/dal"
import { apiGet } from "@/lib/server-api"
import type { EquipmentInput, OwnerEquipment } from "@/types/dashboard"

export const metadata = { title: "Update Equipment | Rentora" }

export default async function EditEquipmentPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("owner")
  const { id } = await params
  // Read from the owner's own list: it has every status (the public
  // GET /equipment/:id only returns approved items) and only this owner's items.
  const { data: items, error } = await apiGet<OwnerEquipment[]>("/owner/equipment", [])
  const item = items.find((equipment) => equipment._id === id)

  if (error) {
    return (
      <>
        <PageHeader eyebrow="Owner dashboard" title="Update equipment" />
        <ApiNotice error={error} />
      </>
    )
  }
  if (!item) notFound()

  const initial: EquipmentInput = {
    name: item.name,
    description: item.description,
    category: item.category,
    location: item.location,
    price: item.price,
    rentalType: item.rentalType,
    quantity: item.quantity,
    condition: item.condition,
    brand: item.brand,
    model: item.model,
    image: item.image,
    terms: item.terms,
  }

  return (
    <>
      <PageHeader eyebrow="Owner dashboard" title="Update equipment" description={`Editing “${item.name}”. Saving sends it back for admin approval.`} />
      <EquipmentForm saveAction={updateEquipment.bind(null, item._id)} initial={initial} submitLabel="Save changes" />
    </>
  )
}
