import Link from "next/link"
import { CreditCard, RotateCcw, Search } from "lucide-react"

import PaymentResult from "@/components/payment/PaymentResult"
import StepList, { type Step } from "@/components/payment/StepList"
import { buttonVariants } from "@/components/ui/button"
import { requireUser } from "@/lib/dal"

export const metadata = { title: "Payment Cancelled | Rentora" }

type Props = { searchParams: Promise<{ equipment?: string | string[] }> }

const OBJECT_ID = /^[a-f\d]{24}$/i

const OPTIONS: Step[] = [
  { title: "Try again", text: "Open the equipment and press Book Now. Dates are only held once you pay.", icon: RotateCcw },
  { title: "Check your card", text: "Make sure it allows online payments, or use a different card.", icon: CreditCard },
  { title: "Pick another option", text: "Browse similar equipment if your dates are no longer free.", icon: Search },
]

export default async function PaymentCancelPage({ searchParams }: Props) {
  await requireUser("/payment/cancel")
  const { equipment } = await searchParams
  // Stripe's cancel URL can carry ?equipment=<id> so the customer goes straight back to it
  const equipmentHref = typeof equipment === "string" && OBJECT_ID.test(equipment) ? `/equipment/${equipment}` : null

  return (
    <PaymentResult
      tone="cancelled"
      eyebrow="Checkout cancelled"
      title="Payment not completed"
      description="You left the checkout before paying. No money was taken and no booking was made."
      actions={
        <>
          <Link href="/dashboard" className={buttonVariants({ variant: "secondary" })}>
            Go to dashboard
          </Link>
          <Link href={equipmentHref ?? "/equipment"} className={buttonVariants()}>
            {equipmentHref ? "Back to equipment" : "Browse equipment"}
          </Link>
        </>
      }
    >
      <StepList title="What you can do" steps={OPTIONS} />
    </PaymentResult>
  )
}
