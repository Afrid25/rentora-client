import type { RentalType } from "@/types/equipment"
import type { Role } from "@/lib/roles"

export type EquipmentStatus = "Pending" | "Approved" | "Rejected"
export type PaymentStatus = "Paid" | "Pending" | "Failed" | "Refunded"
export type BookingStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled"

export const CATEGORY_OPTIONS = [
  "Construction",
  "Photography",
  "Vehicles & Transportation",
  "Agriculture",
  "Electronics",
  "Event",
] as const

export const CONDITION_OPTIONS = ["New", "Like New", "Good", "Fair"] as const
export const RENTAL_TYPE_OPTIONS: RentalType[] = ["Daily", "Weekly", "Monthly"]

export interface PersonInfo {
  name: string
  email: string
  image?: string
}

// One listing, as the owner and admin see it
export interface OwnerEquipment {
  _id: string
  name: string
  description: string
  category: string
  location: string
  price: number
  rentalType: RentalType
  quantity: number
  condition: string
  brand: string
  model: string
  image: string
  terms: string
  status: EquipmentStatus
  owner: PersonInfo
  createdAt: string
}

// The fields the Add / Update Equipment form sends
export type EquipmentInput = Omit<OwnerEquipment, "_id" | "status" | "owner" | "createdAt">

export interface Booking {
  _id: string
  equipment: { _id: string; name: string; image: string; category: string }
  customer: PersonInfo & { phone?: string }
  owner: PersonInfo
  startDate: string
  endDate: string
  createdAt: string
  quantity: number
  totalAmount: number
  paymentStatus: PaymentStatus
  bookingStatus: BookingStatus
}

export interface Favorite {
  _id: string
  equipment: {
    _id: string
    name: string
    image: string
    category: string
    price: number
    rentalType: RentalType
    location: string
  }
}

export interface MonthlyPoint {
  month: string // "Jan", "Feb" ...
  year?: number
  value: number
}

export interface AdminStats {
  totalUsers: number
  usersByRole: Record<Role, number>
  totalEquipment: number
  totalBookings: number
  pendingApprovals: number
  completedRentals: number
  totalRevenue: number
  monthlyBookings: MonthlyPoint[]
}

export interface OwnerStats {
  listedEquipment: number
  equipmentByStatus: Record<EquipmentStatus, number>
  completedRentals: number
  totalEarnings: number
  monthlyEarnings: MonthlyPoint[]
}

export interface UserRow {
  id: string
  name: string
  email: string
  image?: string
  role: Role
  createdAt: string
}

// What every server action returns to the form / button that called it
export type ActionResult = { ok: true; message: string } | { ok: false; message: string }
