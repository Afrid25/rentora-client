import Link from "next/link"

import EquipmentCard from "@/components/equipment/EquipmentCard"
import FadeIn from "@/components/shared/FadeIn"
import Section from "@/components/shared/Section"
import SectionHeading from "@/components/shared/SectionHeading"
import { getFeaturedEquipment } from "@/lib/api/equipment"

export default async function FeaturedEquipment() {
  const equipment = await getFeaturedEquipment()

  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Featured"
          title="Ready to rent this week"
          description="Approved listings from trusted owners, checked by our team."
        />
        <Link href="/equipment" className="mb-12 font-medium text-link hover:underline">
          View all equipment
        </Link>
      </div>

      {equipment.length === 0 ? (
        <p className="rounded-xl border bg-surface p-10 text-center text-muted">
          No featured equipment yet. Check back soon.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {equipment.map((item, index) => (
            <FadeIn key={item._id} delay={index * 0.05} className="h-full">
              <EquipmentCard equipment={item} />
            </FadeIn>
          ))}
        </div>
      )}
    </Section>
  )
}
