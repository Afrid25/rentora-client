export type RentalType = "Daily" | "Weekly" | "Monthly"

export interface Equipment {
  _id: string
  name: string
  category: string
  image: string
  price: number
  rentalType: RentalType
  location: string
  quantity: number
}

export type EquipmentSort = "newest" | "price_asc" | "price_desc"

// Filters for GET /equipment (all optional, sent as query params)
export interface EquipmentQuery {
  search?: string
  location?: string
  category?: string
  rentalType?: string
  minPrice?: string
  maxPrice?: string
  available?: string
  sort?: string
  page?: string
}

// Response of GET /equipment
export interface EquipmentList {
  items: Equipment[]
  total: number
  page: number
  totalPages: number
}

// GET /equipment/:id (details page, logged-in users only)
export interface EquipmentDetails extends Equipment {
  status: "Pending" | "Approved" | "Rejected"
  description: string
  terms: string
  condition?: string
  brand?: string
  model?: string
  owner: { name: string; email: string; image?: string }
}

// POST /bookings/check-availability response (total worked out by the server)
export interface AvailabilityResult {
  available: boolean
  availableQuantity: number
  rentalUnits: number
  totalAmount: number
}
