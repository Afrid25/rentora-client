import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"

import Logo from "@/components/navbar/Logo"
import { CONTACT_INFO, FOOTER_COLUMNS, FOOTER_TAGLINE, SOCIAL_LINKS } from "@/lib/data/footer"
import SocialIcon from "./SocialIcon"

const headingClass = "font-heading text-sm font-semibold tracking-wide text-on-primary uppercase"
const linkClass = "text-sm text-on-primary/70 transition-colors hover:text-accent"

const contactItems = [
  { icon: MapPin, text: CONTACT_INFO.address },
  { icon: Phone, text: CONTACT_INFO.phone, href: `tel:${CONTACT_INFO.phone.replace(/\s/g, "")}` },
  { icon: Mail, text: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-primary text-on-primary">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 md:py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-12">
        {/* Brand */}
        <div className="space-y-5">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-on-primary/70">{FOOTER_TAGLINE}</p>
          <ul className="flex gap-2">
            {SOCIAL_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-9 place-items-center rounded-lg border border-on-primary/15 text-on-primary/80 transition-colors hover:border-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                >
                  <SocialIcon label={label} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Link columns */}
        {FOOTER_COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title} className="space-y-4">
            <h2 className={headingClass}>{column.title}</h2>
            <ul className="space-y-2.5">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Contact */}
        <div className="space-y-4">
          <h2 className={headingClass}>Contact</h2>
          <ul className="space-y-3">
            {contactItems.map(({ icon: Icon, text, href }) => (
              <li key={text} className="flex items-start gap-3 text-sm text-on-primary/70">
                <Icon className="mt-0.5 size-4 shrink-0 text-accent" />
                {href ? (
                  <a href={href} className="transition-colors hover:text-accent">
                    {text}
                  </a>
                ) : (
                  <span>{text}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-on-primary/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-on-primary/60 sm:flex-row">
          <p>&copy; {year} Rentora. All rights reserved.</p>
          <p>Built for renters and owners across Bangladesh.</p>
        </div>
      </div>
    </footer>
  )
}
