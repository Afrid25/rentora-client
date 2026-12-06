import Link from "next/link"
import { Check, Eye, PackageOpen, Pencil, Trash2, X } from "lucide-react"

import ActionButton from "@/components/dashboard/ActionButton"
import ApiNotice from "@/components/dashboard/ApiNotice"
import { CellMedia, EmptyState, Table, TableCard, Td, Th, Tr } from "@/components/dashboard/DataTable"
import PageHeader from "@/components/dashboard/PageHeader"
import StatusBadge from "@/components/dashboard/StatusBadge"
import { deleteEquipment, setEquipmentStatus } from "@/lib/actions/equipment"
import { requireRole } from "@/lib/dal"
import { formatCurrency } from "@/lib/format"
import { apiGet } from "@/lib/server-api"
import { rowButtonClass } from "@/lib/styles"
import type { EquipmentStatus, OwnerEquipment } from "@/types/dashboard"

export const metadata = { title: "All Equipment | Rentora" }

// Pending first, so the admin's to-do list is at the top
const STATUS_ORDER: Record<EquipmentStatus, number> = { Pending: 0, Approved: 1, Rejected: 2 }

export default async function AdminEquipmentPage() {
  await requireRole("admin")
  const { data, error } = await apiGet<OwnerEquipment[]>("/admin/equipment", [])
  const items = [...data].sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status])
  const pendingCount = items.filter((item) => item.status === "Pending").length

  return (
    <>
      <PageHeader
        eyebrow="Admin dashboard"
        title="All equipment"
        description={`Approve, reject, update or delete listings. ${pendingCount} waiting for review.`}
      />
      <ApiNotice error={error} />

      <TableCard title="Listings" count={items.length}>
        {items.length === 0 ? (
          <EmptyState icon={PackageOpen} title="No equipment yet" description="Listings submitted by owners will appear here for review." />
        ) : (
          <Table>
            <thead>
              <tr>
                <Th>Equipment</Th>
                <Th>Owner</Th>
                <Th className="text-right">Price</Th>
                <Th className="text-right">Qty</Th>
                <Th>Status</Th>
                <Th className="text-right">Actions</Th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <Tr key={item._id}>
                  <Td>
                    <CellMedia image={item.image} title={item.name} subtitle={item.category} />
                  </Td>
                  <Td>
                    <p className="font-medium">{item.owner.name}</p>
                    <p className="text-xs text-muted">{item.owner.email}</p>
                  </Td>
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
                      {item.status !== "Approved" && (
                        <ActionButton action={setEquipmentStatus.bind(null, item._id, "approved")} label="Approve" icon={<Check />} tone="success" />
                      )}
                      {item.status !== "Rejected" && (
                        <ActionButton action={setEquipmentStatus.bind(null, item._id, "rejected")} label="Reject" icon={<X />} tone="danger" />
                      )}
                      <Link href={`/equipment/${item._id}`} className={`${rowButtonClass} hover:border-text hover:text-text`}>
                        <Eye className="size-3.5" /> View Details
                      </Link>
                      <Link href={`/dashboard/admin/equipment/${item._id}/edit`} className={`${rowButtonClass} hover:border-text hover:text-text`}>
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
