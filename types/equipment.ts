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
