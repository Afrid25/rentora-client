import EquipmentForm from "@/components/dashboard/EquipmentForm"
import PageHeader from "@/components/dashboard/PageHeader"
import { createEquipment } from "@/lib/actions/equipment"
import { requireRole } from "@/lib/dal"

export const metadata = { title: "Add Equipment | Rentora" }

export default async function AddEquipmentPage() {
  await requireRole("owner")

  return (
    <>
      <PageHeader
        eyebrow="Owner dashboard"
        title="Add equipment"
        description="List a machine or device for rent. An admin reviews it before it goes live."
      />
      <EquipmentForm saveAction={createEquipment} submitLabel="Submit for approval" />
    </>
  )
}
