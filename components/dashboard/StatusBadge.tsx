import { cn } from "@/lib/utils"

const TONES = {
  success: "bg-badge-success-bg text-badge-success-fg",
  pending: "bg-badge-pending-bg text-badge-pending-fg",
  danger: "bg-badge-danger-bg text-badge-danger-fg",
  info: "bg-badge-info-bg text-badge-info-fg",
} as const

// Every status word in the app maps to one of the four badge colours
const STATUS_TONE: Record<string, keyof typeof TONES> = {
  approved: "success",
  paid: "success",
  completed: "success",
  pending: "pending",
  rejected: "danger",
  cancelled: "danger",
  failed: "danger",
  refunded: "info",
  confirmed: "info",
  admin: "danger",
  owner: "info",
  customer: "success",
}

export default function StatusBadge({ status }: { status: string }) {
  const tone = STATUS_TONE[status.toLowerCase()] ?? "info"
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize", TONES[tone])}>
      {status}
    </span>
  )
}
