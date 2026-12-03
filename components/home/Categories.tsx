import Image from "next/image"
import Link from "next/link"

import FadeIn from "@/components/shared/FadeIn"
import Section from "@/components/shared/Section"
import SectionHeading from "@/components/shared/SectionHeading"
import { CATEGORIES } from "@/lib/data/home"

export default function Categories() {
  return (
    <Section className="bg-surface">
      <SectionHeading
        eyebrow="Categories"
        title="Browse by category"
        description="From heavy machinery to event lighting, find gear for any project."
      />

      <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3">
        {CATEGORIES.map(({ name, icon: Icon, image }, index) => (
          <FadeIn key={name} delay={index * 0.05}>
            <Link
              href={`/equipment?category=${encodeURIComponent(name)}`}
              className="group relative block aspect-[4/3] overflow-hidden rounded-xl"
            >
              <Image
                src={image}
                alt={name}
                fill
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/60 transition-colors group-hover:bg-primary/70" />

              <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-4 text-on-primary md:p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-on-accent">
                  <Icon className="size-5" />
                </span>
                <h3 className="text-base md:text-lg">{name}</h3>
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>
    </Section>
  )
}
