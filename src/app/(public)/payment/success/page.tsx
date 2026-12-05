import Link from "next/link"
import { CalendarCheck, ClipboardList, Truck } from "lucide-react"

import BookingReceipt from "@/components/payment/BookingReceipt"
import PaymentResult from "@/components/payment/PaymentResult"
import StepList, { type Step } from "@/components/payment/StepList"
import { buttonVariants } from "@/components/ui/button"
import { requireUser } from "@/lib/dal"
import type { Booking } from "@/types/dashboard"

export const metadata = { title: "Payment Successful | Rentora" }

type Props = { searchParams: Promise<{ session_id?: string | string[] }> }

const NEXT_STEPS: Step[] = [
  { title: "Booking confirmed", text: "Your dates are reserved and the owner has been notified.", icon: CalendarCheck },
  { title: "Owner gets it ready", text: "The equipment is prepared for pickup or delivery to your address.", icon: Truck },
  { title: "Track it anytime", text: "See dates, totals and status in My Rentals on your dashboard.", icon: ClipboardList },
]

// Stripe step: ask the API to confirm this Checkout session and return the saved booking.
// That route does not exist yet, so for now there is no receipt to show.
async function getPaidBooking(sessionId: string | null): Promise<Booking | null> {
  if (!sessionId) return null
  return null
}

// "cs_test_a1B2c3...XyZ9" -> "…C3XYZ9" (short, easy to read out to support)
function shortReference(sessionId: string): string {
  return `…${sessionId.slice(-10).toUpperCase()}`
}

export default async function PaymentSuccessPage({ searchParams }: Props) {
  await requireUser("/payment/success")
  const { session_id } = await searchParams
  const sessionId = typeof session_id === "string" ? session_id : null
  const booking = await getPaidBooking(sessionId)

  const description = booking
    ? `Your booking for ${booking.equipment.name} is confirmed. A copy is saved in My Rentals.`
    : "Thanks for renting with Rentora. Your booking is confirmed and saved in My Rentals."

  return (
    <PaymentResult
      tone="success"
      eyebrow="Payment received"
      title="You're all set!"
      description={description}
      actions={
        <>
          <Link href="/equipment" className={buttonVariants({ variant: "secondary" })}>
            Browse more equipment
          </Link>
          <Link href="/dashboard/client" className={buttonVariants()}>
            View my rentals
          </Link>
        </>
      }
    >
      {booking && <BookingReceipt booking={booking} />}

      {sessionId && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-surface-2 px-4 py-3 text-sm">
          <span className="text-muted">Payment reference</span>
          <span className="font-mono font-medium">{shortReference(sessionId)}</span>
        </div>
      )}

      <StepList title="What happens next" steps={NEXT_STEPS} />
    </PaymentResult>
  )
}
