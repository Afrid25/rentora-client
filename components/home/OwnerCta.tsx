import Link from "next/link"

import Section from "@/components/shared/Section"
import { buttonVariants } from "@/components/ui/button"

export default function OwnerCta() {
  return (
    <Section className="bg-surface">
      <div className="flex flex-col items-start justify-between gap-6 rounded-xl bg-primary p-8 text-on-primary md:flex-row md:items-center md:p-12">
        <div className="max-w-xl">
          <h2 className="text-3xl md:text-4xl">Own equipment that sits idle?</h2>
          <p className="mt-3 text-on-primary/80">
            List it on Rentora and earn from every rental. We handle bookings and
            payments, you stay in control.
          </p>
        </div>
        <Link href="/register" className={buttonVariants({ size: "lg" })}>
          Become an Owner
        </Link>
      </div>
    </Section>
  )
}
