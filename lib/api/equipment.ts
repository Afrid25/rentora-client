import type { Equipment, EquipmentList, EquipmentQuery } from "@/types/equipment"

const API_URL = process.env.NEXT_PUBLIC_API_URL

// 9 cards = 3 full rows of the 3-column grid
export const EQUIPMENT_PAGE_SIZE = 9

const EMPTY_LIST: EquipmentList = { items: [], total: 0, page: 1, totalPages: 0 }

// 6 approved items for the home page. Returns [] if the server is unreachable,
// so the landing page never crashes.
export async function getFeaturedEquipment(): Promise<Equipment[]> {
  if (!API_URL) return []

  try {
    const res = await fetch(`${API_URL}/equipment/featured`, {
      next: { revalidate: 60 },
    })
    if (!res.ok) return []
    return (await res.json()) as Equipment[]
  } catch {
    return []
  }
}

// All Equipment page: GET /equipment with search, filters, sort and page.
// Filtering happens on the server; empty values are left out of the URL.
export async function getEquipmentList(
  query: EquipmentQuery
): Promise<{ data: EquipmentList; error: string | null }> {
  if (!API_URL) return { data: EMPTY_LIST, error: "The API server is not connected yet." }

  const params = new URLSearchParams({ limit: String(EQUIPMENT_PAGE_SIZE) })
  Object.entries(query).forEach(([key, value]) => {
    if (value) params.set(key, value)
  })

  try {
    const res = await fetch(`${API_URL}/equipment?${params}`, { cache: "no-store" })
    if (!res.ok) {
      const json = (await res.json().catch(() => null)) as { message?: string } | null
      return { data: EMPTY_LIST, error: json?.message ?? "Could not load equipment." }
    }
    return { data: (await res.json()) as EquipmentList, error: null }
  } catch {
    return { data: EMPTY_LIST, error: "Could not reach the server. Please try again later." }
  }
}
