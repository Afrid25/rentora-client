"use server"

import { revalidatePath } from "next/cache"
import { ObjectId } from "mongodb"
import { z } from "zod"

import { db } from "@/lib/mongo"
import { requireRole } from "@/lib/dal"
import type { ActionResult } from "@/types/dashboard"

// Users live in the BetterAuth "user" collection, so the admin manages them here.
// Raw Mongo updates skip the BetterAuth hook that blocks self-service role changes.

const roleSchema = z.enum(["customer", "owner", "admin"])

function toObjectId(id: string): ObjectId | null {
  return ObjectId.isValid(id) ? new ObjectId(id) : null
}

export async function changeUserRole(userId: string, role: string): Promise<ActionResult> {
  const admin = await requireRole("admin")

  const parsedRole = roleSchema.safeParse(role)
  const _id = toObjectId(userId)
  if (!parsedRole.success || !_id) return { ok: false, message: "Invalid user or role" }
  if (userId === admin.id) return { ok: false, message: "You cannot change your own role" }

  const result = await db
    .collection("user")
    .updateOne({ _id }, { $set: { role: parsedRole.data, updatedAt: new Date() } })

  if (result.matchedCount === 0) return { ok: false, message: "User not found" }

  revalidatePath("/dashboard/admin/users")
  return { ok: true, message: `Role changed to ${parsedRole.data}` }
}

export async function deleteUser(userId: string): Promise<ActionResult> {
  const admin = await requireRole("admin")

  const _id = toObjectId(userId)
  if (!_id) return { ok: false, message: "Invalid user" }
  if (userId === admin.id) return { ok: false, message: "You cannot delete your own account" }

  const result = await db.collection("user").deleteOne({ _id })
  if (result.deletedCount === 0) return { ok: false, message: "User not found" }

  // Log them out everywhere and remove their login methods
  const owned = { userId: { $in: [_id, userId] } }
  await Promise.all([db.collection("session").deleteMany(owned), db.collection("account").deleteMany(owned)])

  revalidatePath("/dashboard/admin/users")
  return { ok: true, message: "User deleted" }
}
