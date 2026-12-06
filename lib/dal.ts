import "server-only"

import { cache } from "react"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/lib/auth"
import { connectMongo } from "@/lib/mongo"
import { DASHBOARD_PATHS, getDashboardPath, type Role } from "@/lib/roles"

// Server-only helpers for checking who is logged in.
// cache() makes sure the session is read once per request.

export const getSession = cache(async () => {
  await connectMongo()
  return auth.api.getSession({ headers: await headers() })
})

// Use at the top of every private page:
//   const user = await requireRole("admin")
// - not logged in  -> login page (and come back here afterwards)
// - wrong role     -> their own dashboard
export async function requireRole(role: Role) {
  const session = await getSession()

  if (!session) {
    redirect(`/login?redirect=${DASHBOARD_PATHS[role]}`)
  }

  if (session.user.role !== role) {
    redirect(getDashboardPath(session.user.role))
  }

  return session.user
}

// For pages every logged-in role can open (e.g. My Profile)
export async function requireUser(returnTo = "/dashboard") {
  const session = await getSession()
  if (!session) redirect(`/login?redirect=${returnTo}`)
  return session.user
}
