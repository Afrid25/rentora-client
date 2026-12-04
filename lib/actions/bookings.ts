"use server"

import { z } from "zod"

import { getSession } from "@/lib/dal"
import { apiPost } from "@/lib/server-api"
import type { AvailabilityResult } from "@/types/equipment"

const DATE = /^\d{4}-\d{2}-\d{2}$/

const availabilitySchema = z.object({
  equipmentId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid equipment"),
  startDate: z.string().regex(DATE, "Choose a start date"),
  endDate: z.string().regex(DATE, "Choose an end date"),
  quantity: z.number().int().min(1, "Quantity must be at least 1"),
})

export type AvailabilityInput = z.infer<typeof availabilitySchema>

type AvailabilityResponse =
  | { ok: true; result: AvailabilityResult }
  | { ok: false; message: string }

// Customer asks the API whether the dates/quantity are free and what it costs
export async function checkAvailability(input: AvailabilityInput): Promise<AvailabilityResponse> {
  const session = await getSession()
  if (!session) return { ok: false, message: "Please log in again to book." }
  if (session.user.role !== "customer") return { ok: false, message: "Only customer accounts can book equipment." }

  const parsed = availabilitySchema.safeParse(input)
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Please check the form" }

  const { data, error } = await apiPost<AvailabilityResult>("/bookings/check-availability", parsed.data)
  if (!data) return { ok: false, message: error ?? "Could not check availability." }
  return { ok: true, result: data }
}
