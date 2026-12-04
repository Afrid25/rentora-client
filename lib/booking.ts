import { rentalDays, rentalUnits } from "@/lib/format"
import { PHONE_PATTERN } from "@/lib/validation"

export interface BookingForm {
  startDate: string
  endDate: string
  quantity: string
  phone: string
  address: string
  notes: string
}

export type BookingErrors = Partial<Record<keyof BookingForm, string>>

export const EMPTY_BOOKING_FORM: BookingForm = {
  startDate: "",
  endDate: "",
  quantity: "1",
  phone: "",
  address: "",
  notes: "",
}

export const MAX_NOTES_LENGTH = 500

// Today in the visitor's own timezone as "YYYY-MM-DD" (what <input type="date"> uses)
export function todayInputValue(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const day = String(now.getDate()).padStart(2, "0")
  return `${now.getFullYear()}-${month}-${day}`
}

// Errors keyed by field, shown under each input. Empty object = valid.
export function validateBooking(form: BookingForm, availableQuantity: number, today: string): BookingErrors {
  const errors: BookingErrors = {}
  const quantity = Number(form.quantity)

  if (!form.startDate) errors.startDate = "Choose a start date"
  else if (form.startDate < today) errors.startDate = "Start date cannot be in the past"

  if (!form.endDate) errors.endDate = "Choose an end date"
  else if (form.startDate && form.endDate < form.startDate) errors.endDate = "End date cannot be before the start date"

  if (!Number.isInteger(quantity) || quantity < 1) errors.quantity = "Quantity must be at least 1"
  else if (quantity > availableQuantity) errors.quantity = `Only ${availableQuantity} available`

  if (!form.phone.trim()) errors.phone = "Contact number is required"
  else if (!PHONE_PATTERN.test(form.phone.trim())) errors.phone = "Enter a valid phone number"

  if (!form.address.trim()) errors.address = "Delivery address is required"
  if (form.notes.length > MAX_NOTES_LENGTH) errors.notes = `Keep notes under ${MAX_NOTES_LENGTH} characters`

  return errors
}

// Live preview only; the server works out the real total
export function previewTotal(form: BookingForm, rentalType: string, price: number) {
  const quantity = Number(form.quantity)
  if (!form.startDate || !form.endDate || form.endDate < form.startDate) return null
  if (!Number.isInteger(quantity) || quantity < 1) return null

  const days = rentalDays(form.startDate, form.endDate)
  const units = rentalUnits(rentalType, days)
  return { days, units, quantity, total: units * price * quantity }
}
