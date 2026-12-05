import { NextResponse } from "next/server"
import { z } from "zod"

import { MAX_NOTES_LENGTH } from "@/lib/booking"
import { getSession } from "@/lib/dal"
import { apiGet, apiPost } from "@/lib/server-api"
import { getStripe } from "@/lib/stripe"
import { PHONE_PATTERN } from "@/lib/validation"
import type { AvailabilityResult, EquipmentDetails } from "@/types/equipment"

const DATE = /^\d{4}-\d{2}-\d{2}$/
const CURRENCY = "bdt"
// Stripe metadata values can be at most 500 characters
const MAX_ADDRESS_LENGTH = 500

const checkoutSchema = z.object({
  equipmentId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid equipment"),
  startDate: z.string().regex(DATE, "Choose a start date"),
  endDate: z.string().regex(DATE, "Choose an end date"),
  quantity: z.number().int().min(1, "Quantity must be at least 1"),
  phone: z.string().trim().regex(PHONE_PATTERN, "Enter a valid phone number"),
  address: z.string().trim().min(1, "Delivery address is required").max(MAX_ADDRESS_LENGTH),
  notes: z.string().trim().max(MAX_NOTES_LENGTH).default(""),
})

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status })
}

// POST /api/checkout_sessions  body: the Book Now form
// Returns { url } of a Stripe Checkout page; the modal sends the browser there.
export async function POST(request: Request) {
  const session = await getSession()
  if (!session) return jsonError("Please log in to book equipment.", 401)
  if (session.user.role !== "customer") return jsonError("Only customer accounts can book equipment.", 403)

  const parsed = checkoutSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return jsonError(parsed.error.issues[0]?.message ?? "Please check the form", 400)
  const booking = parsed.data

  // Price and availability always come from the API, never from the browser
  const [availability, details] = await Promise.all([
    apiPost<AvailabilityResult>("/bookings/check-availability", {
      equipmentId: booking.equipmentId,
      startDate: booking.startDate,
      endDate: booking.endDate,
      quantity: booking.quantity,
    }),
    apiGet<EquipmentDetails | null>(`/equipment/${booking.equipmentId}`, null),
  ])

  const check = availability.data
  const equipment = details.data
  if (!check) return jsonError(availability.error ?? "Could not check availability.", 502)
  if (!equipment) return jsonError(details.error ?? "Equipment not found.", 404)
  if (!check.available) return jsonError(`Only ${check.availableQuantity} available for these dates.`, 409)

  const origin = new URL(request.url).origin

  try {
    const checkout = await getStripe().checkout.sessions.create({
      mode: "payment",
      customer_email: session.user.email,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: CURRENCY,
            unit_amount: Math.round(check.totalAmount * 100), // taka -> poisha
            product_data: {
              name: equipment.name,
              description: `${booking.startDate} to ${booking.endDate} · quantity ${booking.quantity}`,
              images: [equipment.image],
            },
          },
        },
      ],
      // Everything needed to save the booking after payment
      metadata: {
        equipmentId: booking.equipmentId,
        customerId: session.user.id,
        startDate: booking.startDate,
        endDate: booking.endDate,
        quantity: String(booking.quantity),
        phone: booking.phone,
        address: booking.address,
        notes: booking.notes,
      },
      success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/payment/cancel?equipment=${booking.equipmentId}`,
    })

    if (!checkout.url) return jsonError("Stripe did not return a checkout page.", 502)
    return NextResponse.json({ url: checkout.url })
  } catch (err) {
    console.error("Stripe checkout failed:", err instanceof Error ? err.message : err)
    return jsonError("Could not start the payment. Please try again.", 500)
  }
}
