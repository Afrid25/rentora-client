import "server-only"

import type { ObjectId } from "mongodb"

import { db } from "@/lib/mongo"
import { DEFAULT_ROLE, type Role } from "@/lib/roles"
import type { UserRow } from "@/types/dashboard"

// Reads from the BetterAuth "user" collection (admin pages only)

type UserDoc = {
  _id: ObjectId
  name: string
  email: string
  image?: string | null
  role?: string
  createdAt?: Date
}

const ROLES: Role[] = ["customer", "owner", "admin"]

export async function getAllUsers(): Promise<UserRow[]> {
  const docs = await db
    .collection<UserDoc>("user")
    .find({}, { projection: { name: 1, email: 1, image: 1, role: 1, createdAt: 1 } })
    .sort({ createdAt: -1 })
    .toArray()

  return docs.map((doc) => ({
    id: doc._id.toString(),
    name: doc.name,
    email: doc.email,
    image: doc.image ?? undefined,
    role: ROLES.includes(doc.role as Role) ? (doc.role as Role) : DEFAULT_ROLE,
    createdAt: (doc.createdAt ?? new Date()).toISOString(),
  }))
}
