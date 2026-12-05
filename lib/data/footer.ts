import { CATEGORIES, NAV_LINKS } from "./home"

export const FOOTER_TAGLINE =
  "Rent construction machines, cameras, vehicles and event gear from verified owners. Pay by the day, week or month."

export const FOOTER_COLUMNS = [
  {
    title: "Explore",
    links: [
      ...NAV_LINKS,
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
  {
    title: "Categories",
    links: CATEGORIES.map(({ name }) => ({
      label: name,
      href: `/equipment?category=${encodeURIComponent(name)}`,
    })),
  },
]

export const CONTACT_INFO = {
  address: "House 12, Road 5, Dhanmondi, Dhaka 1205",
  phone: "+880 1700 000 000",
  email: "support@rentora.com",
}

export const SOCIAL_LINKS = [
  { label: "X", href: "https://x.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
] as const

export type SocialLabel = (typeof SOCIAL_LINKS)[number]["label"]
