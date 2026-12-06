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
  address: "Chattogram, Bangladesh",
  phone: "+880 1849-667752",
  phoneHref: "tel:+8801849667752",
  email: "info@rentora.com",
  emailHref: "mailto:info@rentora.com",
}

export const SOCIAL_LINKS = [
  { label: "X", href: "https://x.com/AfridOpu" },
  { label: "Facebook", href: "https://www.facebook.com/Afrid09" },
  { label: "Instagram", href: "https://www.instagram.com/a.f.opu1/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/md-afrid-foisal-opu-0474b8307/" },
] as const

export type SocialLabel = (typeof SOCIAL_LINKS)[number]["label"]
