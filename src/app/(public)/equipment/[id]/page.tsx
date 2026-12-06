import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, CalendarClock, MapPin, Package, ShieldCheck, Tag, Wrench } from "lucide-react"

import BookNowModal from "@/components/booking/BookNowModal"
import ApiNotice from "@/components/dashboard/ApiNotice"
import FavoriteButton from "@/components/equipment/FavoriteButton"
import OwnerCard from "@/components/equipment/OwnerCard"
import ReviewStatusBanner from "@/components/equipment/ReviewStatusBanner"
import { requireUser } from "@/lib/dal"
import { formatCurrency } from "@/lib/format"
import { canOptimizeImage } from "@/lib/images"
import { apiGet } from "@/lib/server-api"
import { cn } from "@/lib/utils"
import type { EquipmentDetails } from "@/types/equipment"

export const metadata = { title: "Equipment Details | Rentora" }

type Props = { params: Promise<{ id: string }> }

// Small label/value tiles under the price
function getFacts(equipment: EquipmentDetails) {
  const facts = [
    { label: "Rental type", value: equipment.rentalType, icon: CalendarClock },
    { label: "Available quantity", value: String(equipment.quantity), icon: Package },
    { label: "Condition", value: equipment.condition, icon: ShieldCheck },
    { label: "Brand", value: equipment.brand, icon: Tag },
    { label: "Model", value: equipment.model, icon: Wrench },
  ]
  return facts.filter((fact) => fact.value)
}

export default async function EquipmentDetailsPage({ params }: Props) {
  const { id } = await params
  // Private page: guests go to login and come back here afterwards.
  // The session cookie is read on the server, so a reload keeps the user here.
  const user = await requireUser(`/equipment/${id}`)
  const { data: equipment, error, status } = await apiGet<EquipmentDetails | null>(
    `/equipment/${encodeURIComponent(id)}`,
    null
  )

  if (status === 400 || status === 404) notFound()

  if (!equipment) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <ApiNotice error={error ?? "Could not load this equipment."} />
      </div>
    )
  }

  const isAvailable = equipment.quantity > 0
  const isCustomer = user.role === "customer"
  // Only customers have favorites; if the check fails the button simply starts as "not saved"
  const { data: favorite } = isCustomer
    ? await apiGet<{ saved: boolean }>(`/favorites/check/${equipment._id}`, { saved: false })
    : { data: { saved: false } }
  const facts = getFacts(equipment)
  // Pending/Rejected items only reach the owner or an admin (the API returns 404 to others)
  const reviewStatus = equipment.status === "Approved" ? null : equipment.status
  const editHref = user.role === "owner" ? `/dashboard/owner/equipment/${equipment._id}/edit` : null
  const bookingNote = !isCustomer
    ? `Booking and favorites are for customer accounts. You're logged in as ${user.role === "admin" ? "an admin" : "an owner"}, so log in with a customer account to rent this.`
    : !isAvailable
      ? "This equipment is fully booked right now."
      : null

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
      <Link href="/equipment" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-text">
        <ArrowLeft className="size-4" /> All equipment
      </Link>

      {reviewStatus && <ReviewStatusBanner status={reviewStatus} editHref={editHref} />}

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:self-start">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border bg-surface-2">
            <Image
              src={equipment.image}
              alt={equipment.name}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              unoptimized={!canOptimizeImage(equipment.image)}
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-surface-2 px-2.5 py-1 text-xs font-semibold">{equipment.category}</span>
            <span className={cn("inline-flex items-center gap-1.5 text-sm font-medium", isAvailable ? "text-success" : "text-danger")}>
              <span className={cn("size-1.5 rounded-full", isAvailable ? "bg-success" : "bg-danger")} aria-hidden />
              {isAvailable ? "Available" : "Unavailable"}
            </span>
          </div>

          <h1 className="mt-4 text-4xl leading-tight md:text-5xl">{equipment.name}</h1>
          <p className="mt-3 flex items-center gap-1.5 text-muted">
            <MapPin className="size-4 shrink-0" /> {equipment.location}
          </p>

          <div className="mt-6 flex items-baseline gap-2 border-y py-5">
            <span className="font-heading text-4xl font-semibold">{formatCurrency(equipment.price)}</span>
            <span className="text-muted">/ {equipment.rentalType}</span>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {facts.map(({ label, value, icon: Icon }) => (
              <div key={label} className="rounded-lg border bg-surface p-3">
                <dt className="flex items-center gap-1.5 text-xs text-muted">
                  <Icon className="size-3.5" /> {label}
                </dt>
                <dd className="mt-1 truncate font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          {/* Booking and favorites only make sense once the listing is public */}
          {!reviewStatus && (
            <>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <BookNowModal
                  equipmentId={equipment._id}
                  name={equipment.name}
                  price={equipment.price}
                  rentalType={equipment.rentalType}
                  availableQuantity={equipment.quantity}
                  blockedReason={bookingNote}
                />
                <FavoriteButton equipmentId={equipment._id} isInitiallySaved={favorite.saved} canSave={isCustomer} />
              </div>
              {bookingNote && <p className="mt-3 text-sm text-muted">{bookingNote}</p>}
            </>
          )}

          <div className="mt-8">
            <OwnerCard owner={equipment.owner} />
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border bg-surface p-6">
          <h2 className="text-xl">Description</h2>
          <p className="mt-3 leading-relaxed whitespace-pre-line text-muted">{equipment.description}</p>
        </section>
        <section className="rounded-xl border bg-surface p-6">
          <h2 className="text-xl">Rental terms &amp; conditions</h2>
          <p className="mt-3 leading-relaxed whitespace-pre-line text-muted">{equipment.terms}</p>
        </section>
      </div>
    </div>
  )
}
