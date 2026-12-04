import Link from "next/link"
import { Eye, PackageOpen, PackagePlus, Pencil, Trash2 } from "lucide-react"

import ActionButton from "@/components/dashboard/ActionButton"
import ApiNotice from "@/components/dashboard/ApiNotice"
import { CellMedia, EmptyState, Table, TableCard, Td, Th, Tr } from "@/components/dashboard/DataTable"
import PageHeader from "@/components/dashboard/PageHeader"
import StatusBadge from "@/components/dashboard/StatusBadge"
import { buttonVariants } from "@/components/ui/button"
import { deleteEquipment } from "@/lib/actions/equipment"
import { requireRole } from "@/lib/dal"
import { formatCurrency } from "@/lib/format"
import { apiGet } from "@/lib/server-api"
import { rowButtonClass } from "@/lib/styles"
import type { OwnerEquipment } from "@/types/dashboard"

export const metadata = { title: "My Equipment | Rentora" }

const rowLinkClass = `${rowButtonClass} hover:border-text hover:text-text`

export default async function MyEquipmentPage() {
  await requireRole("owner")
  const { data: items, error } = await apiGet<OwnerEquipment[]>("/owner/equipment", [])

  const addButton = (
    <Link href="/dashboard/owner/add-equipment" className={buttonVariants()}>
      <PackagePlus /> Add equipment
    </Link>
  )

  return (
    <>
      <PageHeader eyebrow="Owner dashboard" title="My equipment" description="Everything you have listed, with its approval status." action={addButton} />
      <ApiNotice error={error} />

      <TableCard title="Listings" count={items.length}>
        {items.length === 0 ? (
          <EmptyState icon={PackageOpen} title="No equipment listed" description="Add your first item. It goes live as soon as an admin approves it." action={addButton} />
        ) : (
          <Table>
            <thead>
              <tr>
                <Th>Equipment Name</Th>
                <Th>Category</Th>
                <Th className="text-right">Rental Price</Th>
                <Th className="text-right">Available Quantity</Th>
                <Th>Status</Th>
                <Th className="text-right">Actions</Th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <Tr key={item._id}>
                  <Td>
                    <CellMedia image={item.image} title={item.name} subtitle={`${item.brand} · ${item.model}`} />
                  </Td>
                  <Td className="text-muted">{item.category}</Td>
                  <Td className="text-right whitespace-nowrap">
                    <span className="font-semibold">{formatCurrency(item.price)}</span>
                    <span className="text-xs text-muted"> / {item.rentalType}</span>
                  </Td>
                  <Td className="text-right">{item.quantity}</Td>
                  <Td>
                    <StatusBadge status={item.status} />
                  </Td>
                  <Td>
                    <div className="flex justify-end gap-2">
                      {/* Only approved items are public, so only they have a details page */}
                      {item.status === "Approved" ? (
                        <Link href={`/equipment/${item._id}`} className={rowLinkClass}>
                          <Eye className="size-3.5" /> View Details
                        </Link>
                      ) : (
                        <button type="button" disabled title="Available after admin approval" className={rowButtonClass}>
                          <Eye className="size-3.5" /> View Details
                        </button>
                      )}
                      <Link href={`/dashboard/owner/equipment/${item._id}/edit`} className={rowLinkClass}>
                        <Pencil className="size-3.5" /> Update
                      </Link>
                      <ActionButton
                        action={deleteEquipment.bind(null, item._id)}
                        label="Delete"
                        icon={<Trash2 />}
                        tone="danger"
                        confirmText={`Delete ${item.name}? This can't be undone.`}
                      />
                    </div>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        )}
      </TableCard>
    </>
  )
}
