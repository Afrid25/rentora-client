import Link from "next/link"
import { Eye, HeartOff, Trash2 } from "lucide-react"

import ActionButton from "@/components/dashboard/ActionButton"
import ApiNotice from "@/components/dashboard/ApiNotice"
import { CellMedia, EmptyState, Table, TableCard, Td, Th, Tr } from "@/components/dashboard/DataTable"
import PageHeader from "@/components/dashboard/PageHeader"
import { buttonVariants } from "@/components/ui/button"
import { removeFavorite } from "@/lib/actions/favorites"
import { requireRole } from "@/lib/dal"
import { formatCurrency } from "@/lib/format"
import { rowButtonClass } from "@/lib/styles"
import { apiGet } from "@/lib/server-api"
import type { Favorite } from "@/types/dashboard"

export const metadata = { title: "Favorites | Rentora" }

export default async function FavoritesPage() {
  await requireRole("customer")
  const { data: favorites, error } = await apiGet<Favorite[]>("/favorites/me", [])

  return (
    <>
      <PageHeader eyebrow="Customer dashboard" title="Favorites" description="Equipment you saved for later." />
      <ApiNotice error={error} />

      <TableCard title="Saved equipment" count={favorites.length}>
        {favorites.length === 0 ? (
          <EmptyState
            icon={HeartOff}
            title="No favorites yet"
            description="Tap “Add to favorites” on any equipment page to keep it here."
            action={
              <Link href="/equipment" className={buttonVariants()}>
                Browse equipment
              </Link>
            }
          />
        ) : (
          <Table>
            <thead>
              <tr>
                <Th>Equipment</Th>
                <Th>Category</Th>
                <Th className="text-right">Price</Th>
                <Th className="text-right">Actions</Th>
              </tr>
            </thead>
            <tbody>
              {favorites.map(({ _id, equipment }) => (
                <Tr key={_id}>
                  <Td>
                    <CellMedia image={equipment.image} title={equipment.name} subtitle={equipment.location} />
                  </Td>
                  <Td>
                    <span className="rounded-md bg-surface-2 px-2 py-0.5 text-xs font-semibold whitespace-nowrap">{equipment.category}</span>
                  </Td>
                  <Td className="text-right whitespace-nowrap">
                    <span className="font-semibold">{formatCurrency(equipment.price)}</span>
                    <span className="text-xs text-muted"> / {equipment.rentalType}</span>
                  </Td>
                  <Td>
                    <div className="flex justify-end gap-2">
                      <Link href={`/equipment/${equipment._id}`} className={`${rowButtonClass} hover:border-text hover:text-text`}>
                        <Eye className="size-3.5" /> View Details
                      </Link>
                      <ActionButton
                        action={removeFavorite.bind(null, equipment._id)}
                        label="Remove"
                        icon={<Trash2 />}
                        tone="danger"
                        confirmText={`Remove "${equipment.name}" from favorites?`}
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
