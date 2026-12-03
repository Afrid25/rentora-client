import type { Equipment } from "@/types/equipment"

const API_URL = process.env.NEXT_PUBLIC_API_URL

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
