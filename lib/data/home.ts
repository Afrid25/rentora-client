import {
  BadgeDollarSign,
  CalendarCheck,
  CalendarRange,
  Camera,
  Cpu,
  HardHat,
  LockKeyhole,
  PackageCheck,
  PartyPopper,
  Search,
  ShieldCheck,
  Tractor,
  Truck,
} from "lucide-react"

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=75`

export const BANNER_IMAGE =
  "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?auto=format&fit=crop&w=1920&q=75"

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "All Equipment", href: "/equipment" },
  { label: "How It Works", href: "/#how-it-works" },
]

export const CATEGORIES = [
  { name: "Construction", icon: HardHat, image: unsplash("photo-1504307651254-35680f356dfd") },
  { name: "Photography", icon: Camera, image: unsplash("photo-1516035069371-29a1b244cc32") },
  { name: "Vehicles & Transportation", icon: Truck, image: unsplash("photo-1601584115197-04ecc0da31d7") },
  { name: "Agriculture", icon: Tractor, image: unsplash("photo-1530267981375-f0de937f5f13") },
  { name: "Electronics", icon: Cpu, image: unsplash("photo-1518770660439-4636190af475") },
  { name: "Event", icon: PartyPopper, image: unsplash("photo-1511795409834-ef04bbd61622") },
]

export const REASONS = [
  { title: "Affordable prices", text: "Pay by the day, week or month. No hidden fees, no long contracts.", icon: BadgeDollarSign },
  { title: "Verified owners", text: "Every owner and every listing is reviewed by our team before it goes live.", icon: ShieldCheck },
  { title: "Flexible periods", text: "Pick exact start and end dates. Rent for one day or the whole season.", icon: CalendarRange },
  { title: "Secure payments", text: "Checkout runs on Stripe. Your card details never touch our servers.", icon: LockKeyhole },
]

export const STEPS = [
  { title: "Find your gear", text: "Search by name or location and filter by category, price and availability.", icon: Search },
  { title: "Book your dates", text: "Choose dates and quantity. We check availability and show the total.", icon: CalendarCheck },
  { title: "Pay and pick up", text: "Pay securely with Stripe, then collect the equipment or get it delivered.", icon: PackageCheck },
]

export const REVIEWS = [
  { name: "Tanvir Ahmed", role: "Site engineer", rating: 5, comment: "Rented an excavator for a weekend job. Booking took two minutes and the machine arrived on time." },
  { name: "Nusrat Jahan", role: "Wedding photographer", rating: 5, comment: "I rent lenses here before big events. Far cheaper than buying and the owners are very responsive." },
  { name: "Rakib Hasan", role: "Farmer", rating: 4, comment: "Weekly tractor rental saved my harvest season. Would love more owners in my district." },
  { name: "Sadia Islam", role: "Event planner", rating: 5, comment: "Sound systems and lighting for a 300-guest event, all in one place. Payment was simple and secure." },
]
