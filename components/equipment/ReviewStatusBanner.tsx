import Link from "next/link"
import { Clock, XCircle } from "lucide-react"

import type { EquipmentStatus } from "@/types/dashboard"

type Props = {
  status: Exclude<EquipmentStatus, "Approved">
  editHref: string | null
}

// Shown to the owner/admin on a listing that is not public yet
export default function ReviewStatusBanner({ status, editHref }: Props) {
  const isRejected = status === "Rejected"
  const Icon = isRejected ? XCircle : Clock
  const title = isRejected ? "Rejected — edit and resubmit" : "Pending approval"
  const text = isRejected
    ? "An admin rejected this listing. Update the details to send it for review again."
    : "Only you and admins can see this page until an admin approves it."

  return (
    <div
      role="status"
      className={
        isRejected
          ? "mb-8 flex items-start gap-3 rounded-xl border border-danger/30 bg-danger/10 p-4"
          : "mb-8 flex items-start gap-3 rounded-xl border border-warning/30 bg-warning/10 p-4"
      }
    >
      <Icon className={isRejected ? "mt-0.5 size-5 shrink-0 text-danger" : "mt-0.5 size-5 shrink-0 text-warning"} />
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{title}</p>
        <p className="mt-0.5 text-sm text-muted">{text}</p>
      </div>
      {isRejected && editHref && (
        <Link href={editHref} className="shrink-0 self-center text-sm font-semibold text-link hover:underline">
          Edit listing
        </Link>
      )}
    </div>
  )
}
