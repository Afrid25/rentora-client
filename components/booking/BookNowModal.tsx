"use client"

import { useState, useTransition, type ChangeEvent, type ReactNode } from "react"
import { Dialog } from "@base-ui/react/dialog"
import { AlertCircle, CalendarCheck, CheckCircle2, CreditCard, Loader2, X } from "lucide-react"
import { toast } from "sonner"

import { buttonVariants } from "@/components/ui/button"
import { checkAvailability } from "@/lib/actions/bookings"
import {
  EMPTY_BOOKING_FORM,
  MAX_NOTES_LENGTH,
  previewTotal,
  todayInputValue,
  validateBooking,
  type BookingErrors,
  type BookingForm,
} from "@/lib/booking"
import { formatCurrency } from "@/lib/format"
import { fieldClass, textareaClass } from "@/lib/styles"
import { cn } from "@/lib/utils"
import type { AvailabilityResult } from "@/types/equipment"

type Props = {
  equipmentId: string
  name: string
  price: number
  rentalType: string
  availableQuantity: number
  /** Why this user cannot book (wrong role, nothing left). The button still responds and explains. */
  blockedReason?: string | null
}

const triggerClass = cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full")

type FieldProps = { label: string; htmlFor: string; error?: string; className?: string; children: ReactNode }

const UNIT_LABEL: Record<string, string> = { Daily: "day", Weekly: "week", Monthly: "month" }

const invalidClass = "aria-invalid:border-danger aria-invalid:focus:ring-danger/30"

function plural(count: number, word: string): string {
  return `${count} ${word}${count === 1 ? "" : "s"}`
}

// Label + input + the error message under it
function Field({ label, htmlFor, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium">{label}</label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-xs font-medium text-danger">{error}</p>
      )}
    </div>
  )
}

export default function BookNowModal({ equipmentId, name, price, rentalType, availableQuantity, blockedReason }: Props) {
  const [form, setForm] = useState<BookingForm>(EMPTY_BOOKING_FORM)
  const [errors, setErrors] = useState<BookingErrors>({})
  const [result, setResult] = useState<AvailabilityResult | null>(null)
  const [serverError, setServerError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const [isRedirecting, setIsRedirecting] = useState(false)

  const today = todayInputValue()
  const unit = UNIT_LABEL[rentalType] ?? "day"
  const preview = previewTotal(form, rentalType, price)

  // Any edit makes the last availability answer out of date
  function updateField(field: keyof BookingForm) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target
      setForm((previous) => ({ ...previous, [field]: value }))
      setErrors((previous) => ({ ...previous, [field]: undefined }))
      setResult(null)
      setServerError(null)
    }
  }

  // Shared props for an input: its error state and the id of its message
  function fieldState(field: keyof BookingForm) {
    return {
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `booking-${field}-error` : undefined,
    }
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateBooking(form, availableQuantity, today)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    startTransition(async () => {
      const response = await checkAvailability({
        equipmentId,
        startDate: form.startDate,
        endDate: form.endDate,
        quantity: Number(form.quantity),
      })
      if (response.ok) setResult(response.result)
      else setServerError(response.message)
    })
  }

  // The server re-checks the dates and price, creates the Stripe Checkout page
  // and returns its link. The button keeps spinning while the browser leaves.
  async function handleProceedToPayment() {
    setServerError(null)
    setIsRedirecting(true)

    try {
      const res = await fetch("/api/checkout_sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          equipmentId,
          startDate: form.startDate,
          endDate: form.endDate,
          quantity: Number(form.quantity),
          phone: form.phone.trim(),
          address: form.address.trim(),
          notes: form.notes.trim(),
        }),
      })
      const json = (await res.json().catch(() => null)) as { url?: string; error?: string } | null

      if (!res.ok || !json?.url) throw new Error(json?.error ?? "Could not start the payment. Please try again.")
      window.location.assign(json.url)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not start the payment. Please try again."
      setServerError(message)
      toast.error(message)
      setIsRedirecting(false)
    }
  }

  const isAvailable = result?.available === true

  // Not a customer, or fully booked: no form, but a click explains why
  if (blockedReason) {
    return (
      <button type="button" onClick={() => toast.info(blockedReason)} className={triggerClass}>
        <CalendarCheck /> Book Now
      </button>
    )
  }

  return (
    <Dialog.Root>
      <Dialog.Trigger className={triggerClass}>
        <CalendarCheck /> Book Now
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-primary/60 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 flex max-h-[92dvh] w-[calc(100vw-1.5rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-xl border bg-surface text-text transition-[scale,opacity] duration-150 data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0">
          <div className="flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <Dialog.Title className="truncate text-xl">Book {name}</Dialog.Title>
              <Dialog.Description className="mt-0.5 text-sm text-muted">
                {formatCurrency(price)} per {unit} · {availableQuantity} available
              </Dialog.Description>
            </div>
            <Dialog.Close aria-label="Close" className="grid size-9 shrink-0 place-items-center rounded-lg text-muted transition-colors outline-none hover:bg-surface-2 hover:text-text focus-visible:ring-2 focus-visible:ring-accent">
              <X className="size-4" />
            </Dialog.Close>
          </div>

          <form id="booking-form" onSubmit={handleSubmit} noValidate className="grid gap-4 overflow-y-auto px-5 py-5 sm:grid-cols-2 sm:px-6">
            <Field label="Rental start date" htmlFor="booking-startDate" error={errors.startDate}>
              <input id="booking-startDate" type="date" min={today} value={form.startDate} onChange={updateField("startDate")} {...fieldState("startDate")} className={cn(fieldClass, invalidClass)} />
            </Field>
            <Field label="Rental end date" htmlFor="booking-endDate" error={errors.endDate}>
              <input id="booking-endDate" type="date" min={form.startDate || today} value={form.endDate} onChange={updateField("endDate")} {...fieldState("endDate")} className={cn(fieldClass, invalidClass)} />
            </Field>
            <Field label="Required quantity" htmlFor="booking-quantity" error={errors.quantity}>
              <input id="booking-quantity" type="number" inputMode="numeric" min={1} max={availableQuantity} step={1} value={form.quantity} onChange={updateField("quantity")} {...fieldState("quantity")} className={cn(fieldClass, invalidClass)} />
            </Field>
            <Field label="Contact number" htmlFor="booking-phone" error={errors.phone}>
              <input id="booking-phone" type="tel" autoComplete="tel" placeholder="+880 1XXX-XXXXXX" value={form.phone} onChange={updateField("phone")} {...fieldState("phone")} className={cn(fieldClass, invalidClass)} />
            </Field>
            <Field label="Delivery address" htmlFor="booking-address" error={errors.address} className="sm:col-span-2">
              <textarea id="booking-address" rows={2} autoComplete="street-address" placeholder="House, road, area, city" value={form.address} onChange={updateField("address")} {...fieldState("address")} className={cn(textareaClass, "min-h-20", invalidClass)} />
            </Field>
            <Field label="Additional notes (optional)" htmlFor="booking-notes" error={errors.notes} className="sm:col-span-2">
              <textarea id="booking-notes" rows={2} maxLength={MAX_NOTES_LENGTH} placeholder="Delivery time, site access, operator needed..." value={form.notes} onChange={updateField("notes")} {...fieldState("notes")} className={cn(textareaClass, "min-h-20", invalidClass)} />
            </Field>

            <div className="rounded-lg bg-surface-2 p-4 sm:col-span-2" aria-live="polite">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm text-muted">{isAvailable ? "Total (confirmed by server)" : "Estimated total"}</span>
                <span className="font-heading text-2xl font-semibold">
                  {formatCurrency(isAvailable ? result.totalAmount : (preview?.total ?? 0))}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">
                {preview
                  ? `${plural(preview.days, "day")} → ${plural(isAvailable ? result.rentalUnits : preview.units, unit)} × ${formatCurrency(price)} × ${preview.quantity}`
                  : "Pick your dates to see the total."}
              </p>
            </div>

            {serverError && (
              <p role="alert" className="flex items-start gap-2 rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger sm:col-span-2">
                <AlertCircle className="mt-0.5 size-4 shrink-0" /> {serverError}
              </p>
            )}
            {result && !result.available && (
              <p role="alert" className="flex items-start gap-2 rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger sm:col-span-2">
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                Not available for these dates. Only {plural(result.availableQuantity, "unit")} free in that period — try fewer units or other dates.
              </p>
            )}
            {isAvailable && (
              <p className="flex items-start gap-2 rounded-lg border border-success/30 bg-success/10 px-4 py-3 text-sm text-success sm:col-span-2">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" /> Available for your dates. Review the total, then continue to payment.
              </p>
            )}
          </form>

          <div className="flex flex-col-reverse gap-3 border-t px-5 py-4 sm:flex-row sm:items-center sm:justify-end sm:px-6">
            <Dialog.Close disabled={isRedirecting} className={buttonVariants({ variant: "secondary" })}>Cancel</Dialog.Close>
            {isAvailable ? (
              <div className="flex flex-col items-stretch gap-1 sm:items-end">
                <button type="button" onClick={handleProceedToPayment} disabled={isRedirecting} className={buttonVariants({ variant: "primary" })}>
                  {isRedirecting ? <Loader2 className="animate-spin" /> : <CreditCard />}
                  {isRedirecting ? "Opening Stripe..." : "Proceed to payment"}
                </button>
                <span className="text-center text-xs text-muted sm:text-right">Secure checkout by Stripe</span>
              </div>
            ) : (
              <button type="submit" form="booking-form" disabled={isPending} className={buttonVariants({ variant: "primary" })}>
                {isPending ? <Loader2 className="animate-spin" /> : <CalendarCheck />}
                {isPending ? "Checking..." : "Confirm booking"}
              </button>
            )}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
