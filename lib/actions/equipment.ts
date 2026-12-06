"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"

import { getSession, requireRole } from "@/lib/dal"
import { apiSend } from "@/lib/server-api"
import {
  CATEGORY_OPTIONS,
  CONDITION_OPTIONS,
  RENTAL_TYPE_OPTIONS,
  type ActionResult,
  type EquipmentInput,
} from "@/types/dashboard"

const equipmentSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters").max(80),
  description: z.string().trim().min(20, "Description must be at least 20 characters").max(1500),
  category: z.enum(CATEGORY_OPTIONS, "Choose a category"),
  location: z.string().trim().min(2, "Location is required").max(80),
  price: z.number("Price must be a number").positive("Price must be more than 0").max(1_000_000),
  rentalType: z.enum(RENTAL_TYPE_OPTIONS, "Choose a rental type"),
  quantity: z.number().int("Quantity must be a whole number").min(1, "Quantity must be at least 1").max(1000),
  condition: z.enum(CONDITION_OPTIONS, "Choose a condition"),
  brand: z.string().trim().min(1, "Brand is required").max(60),
  model: z.string().trim().min(1, "Model is required").max(60),
  image: z.url({ protocol: /^https?$/, error: "Add an equipment photo" }),
  terms: z.string().trim().min(10, "Terms must be at least 10 characters").max(1500),
})

function firstIssue(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Please check the form"
}

// Owner: new listings always start as Pending until an admin approves them
export async function createEquipment(input: EquipmentInput): Promise<ActionResult> {
  const owner = await requireRole("owner")
  const parsed = equipmentSchema.safeParse(input)
  if (!parsed.success) return { ok: false, message: firstIssue(parsed.error) }

  const result = await apiSend(
    "/equipment",
    "POST",
    {
      ...parsed.data,
      status: "Pending",
      owner: { id: owner.id, name: owner.name, email: owner.email, image: owner.image ?? "" },
    },
    "Equipment submitted. It will go live after admin approval."
  )
  if (result.ok) revalidatePath("/dashboard/owner/equipment")
  return result
}

// Owner: editing a listing sends it back to Pending for re-approval
export async function updateEquipment(id: string, input: EquipmentInput): Promise<ActionResult> {
  await requireRole("owner")
  const parsed = equipmentSchema.safeParse(input)
  if (!parsed.success) return { ok: false, message: firstIssue(parsed.error) }

  const result = await apiSend(
    `/equipment/${encodeURIComponent(id)}`,
    "PATCH",
    { ...parsed.data, status: "Pending" },
    "Equipment updated, waiting for approval"
  )
  if (result.ok) {
    revalidatePath("/dashboard/owner/equipment")
    revalidatePath(`/dashboard/owner/equipment/${id}/edit`)
  }
  return result
}

// Admin edits any listing; the API keeps its current status (no re-approval)
export async function adminUpdateEquipment(id: string, input: EquipmentInput): Promise<ActionResult> {
  await requireRole("admin")
  const parsed = equipmentSchema.safeParse(input)
  if (!parsed.success) return { ok: false, message: firstIssue(parsed.error) }

  const result = await apiSend(`/admin/equipment/${encodeURIComponent(id)}`, "PATCH", parsed.data, "Equipment updated")
  if (result.ok) {
    revalidatePath("/dashboard/admin/equipment")
    revalidatePath(`/dashboard/admin/equipment/${id}/edit`)
    revalidatePath(`/equipment/${id}`)
  }
  return result
}

// Owner deletes their own listing (the API checks ownership); admin deletes any
export async function deleteEquipment(id: string): Promise<ActionResult> {
  const session = await getSession()
  const role = session?.user.role
  if (role !== "owner" && role !== "admin") return { ok: false, message: "Not allowed" }

  const result = await apiSend(`/equipment/${encodeURIComponent(id)}`, "DELETE", undefined, "Equipment deleted")
  if (result.ok) {
    revalidatePath("/dashboard/owner/equipment")
    revalidatePath("/dashboard/admin/equipment")
  }
  return result
}

// The API takes lowercase review values: PATCH /admin/equipment/:id/status { status }
const statusSchema = z.enum(["approved", "rejected"])

export async function setEquipmentStatus(id: string, status: "approved" | "rejected"): Promise<ActionResult> {
  await requireRole("admin")
  const parsed = statusSchema.safeParse(status)
  if (!parsed.success) return { ok: false, message: "Invalid status" }

  const result = await apiSend(
    `/admin/equipment/${encodeURIComponent(id)}/status`,
    "PATCH",
    { status: parsed.data },
    `Equipment ${parsed.data}`
  )
  if (result.ok) revalidatePath("/dashboard/admin/equipment")
  return result
}
