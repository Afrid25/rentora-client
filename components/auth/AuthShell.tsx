import Image from "next/image"
import { CheckCircle2 } from "lucide-react"

const AUTH_IMAGE =
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=75"

const PERKS = [
  "Verified owners and approved listings",
  "Daily, weekly or monthly rentals",
  "Secure Stripe payments",
]

interface AuthShellProps {
  title: string
  subtitle: string
  children: React.ReactNode
}

// Split card: photo panel on the left (desktop only), form on the right
export default function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <section className="px-4 py-10 md:py-16">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-xl border bg-surface lg:grid-cols-2">
        <div className="relative hidden lg:block">
          <Image src={AUTH_IMAGE} alt="Construction team on site" fill sizes="50vw" className="object-cover" />
          <div className="absolute inset-0 bg-primary/70" />

          <div className="relative flex h-full flex-col justify-end p-10 text-on-primary">
            <h2 className="text-3xl leading-tight">
              The equipment you need, <span className="text-accent">when you need it.</span>
            </h2>
            <ul className="mt-6 space-y-3">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-center gap-3 text-on-primary/90">
                  <CheckCircle2 className="size-5 text-accent" /> {perk}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          <h1 className="text-3xl md:text-4xl">{title}</h1>
          <p className="mt-2 text-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </section>
  )
}
