import "server-only"

import { headers } from "next/headers"

import { auth } from "@/lib/auth"
import { connectMongo } from "@/lib/mongo"
import type { ActionResult } from "@/types/dashboard"

// Talks to the Express API from the Next.js server (pages and server actions).
// Every request carries the user's JWT, so the API's verifyToken /
// verifyOwner / verifyAdmin middlewares know who is asking.
//
// Endpoints the dashboards expect from the Express server:
//   customer: GET /bookings/me, GET /favorites/me, DELETE /favorites/:id
//   owner:    GET /owner/stats, GET /owner/equipment, GET /owner/rentals,
//             POST /equipment, GET|PATCH|DELETE /equipment/:id
//   admin:    GET /admin/stats, GET /admin/equipment, GET /admin/rentals,
//             PATCH /admin/equipment/:id/status, DELETE /equipment/:id
//   any user: GET /equipment/:id; customer: POST /bookings/check-availability

const API_URL = process.env.NEXT_PUBLIC_API_URL

// status: the HTTP status from the API (0 when it could not be reached)
export type ApiResult<T> = { data: T; error: string | null; status: number }

async function authHeaders(): Promise<Record<string, string>> {
  await connectMongo()
  const { token } = await auth.api.getToken({ headers: await headers() })
  return { Authorization: `Bearer ${token}` }
}

async function readError(res: Response): Promise<string> {
  const json = (await res.json().catch(() => null)) as { message?: string } | null
  return json?.message ?? `Request failed (${res.status})`
}

// GET that never throws: on failure the page still renders with `fallback`
// and can show `error` in a small notice.
export async function apiGet<T>(path: string, fallback: T): Promise<ApiResult<T>> {
  if (!API_URL) return { data: fallback, error: "The API server is not connected yet (NEXT_PUBLIC_API_URL is missing).", status: 0 }

  try {
    const res = await fetch(`${API_URL}${path}`, { headers: await authHeaders(), cache: "no-store" })
    if (!res.ok) return { data: fallback, error: await readError(res), status: res.status }
    return { data: (await res.json()) as T, error: null, status: res.status }
  } catch {
    return { data: fallback, error: "Could not reach the API server. Showing no data for now.", status: 0 }
  }
}

// POST / PATCH / DELETE used by server actions
export async function apiSend(
  path: string,
  method: "POST" | "PATCH" | "DELETE",
  body?: unknown,
  successMessage = "Saved"
): Promise<ActionResult> {
  if (!API_URL) return { ok: false, message: "The API server is not connected yet (NEXT_PUBLIC_API_URL is missing)." }

  try {
    const res = await fetch(`${API_URL}${path}`, {
      method,
      headers: { ...(await authHeaders()), "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
    if (!res.ok) return { ok: false, message: await readError(res) }
    return { ok: true, message: successMessage }
  } catch {
    return { ok: false, message: "Could not reach the API server. Please try again." }
  }
}

// POST that returns the API's JSON (e.g. an availability check), used by server actions
export async function apiPost<T>(path: string, body: unknown): Promise<{ data: T | null; error: string | null }> {
  if (!API_URL) return { data: null, error: "The API server is not connected yet (NEXT_PUBLIC_API_URL is missing)." }

  try {
    const res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { ...(await authHeaders()), "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
    if (!res.ok) return { data: null, error: await readError(res) }
    return { data: (await res.json()) as T, error: null }
  } catch {
    return { data: null, error: "Could not reach the API server. Please try again." }
  }
}
