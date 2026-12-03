"use server"

import { revalidatePath } from "next/cache"

import { requireRole } from "@/lib/dal"
import { apiSend } from "@/lib/server-api"
import type { ActionResult } from "@/types/dashboard"

export async function removeFavorite(favoriteId: string): Promise<ActionResult> {
  await requireRole("customer")

  const result = await apiSend(
    `/favorites/${encodeURIComponent(favoriteId)}`,
    "DELETE",
    undefined,
    "Removed from favorites"
  )
  if (result.ok) revalidatePath("/dashboard/client/favorites")
  return result
}
