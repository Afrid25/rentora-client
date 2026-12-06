"use server"

import { revalidatePath } from "next/cache"

import { requireRole } from "@/lib/dal"
import { apiSend } from "@/lib/server-api"
import type { ActionResult } from "@/types/dashboard"

const FAVORITES_PATH = "/dashboard/client/favorites"
const OBJECT_ID_PATTERN = /^[a-f\d]{24}$/i

const INVALID_ID: ActionResult = { ok: false, message: "Invalid equipment" }

// Customers save an approved item. Saving it twice is fine: the API returns the existing one.
export async function addFavorite(equipmentId: string): Promise<ActionResult> {
  await requireRole("customer")
  if (!OBJECT_ID_PATTERN.test(equipmentId)) return INVALID_ID

  const result = await apiSend("/favorites", "POST", { equipmentId }, "Added to favorites")
  if (result.ok) revalidatePath(FAVORITES_PATH)
  return result
}

// Removes the item from this customer's favorites (the API only touches their own list)
export async function removeFavorite(equipmentId: string): Promise<ActionResult> {
  await requireRole("customer")
  if (!OBJECT_ID_PATTERN.test(equipmentId)) return INVALID_ID

  const result = await apiSend(`/favorites/${equipmentId}`, "DELETE", undefined, "Removed from favorites")
  if (result.ok) revalidatePath(FAVORITES_PATH)
  return result
}
