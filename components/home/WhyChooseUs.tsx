import Section from "@/components/shared/Section"
import SectionHeading from "@/components/shared/SectionHeading"
import { REASONS } from "@/lib/data/home"

export default function WhyChooseUs() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Why Rentora"
        title="Built for people who get work done"
        description="Renting should be as reliable as the equipment itself."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {REASONS.map(({ title, text, icon: Icon }) => (
          <div key={title} className="h-full rounded-xl border bg-surface p-6">
            <span className="grid size-12 place-items-center rounded-lg bg-surface-2 text-link">
              <Icon className="size-6" />
            </span>
            <h3 className="mt-5 text-lg">{title}</h3>
            <p className="mt-2 text-muted">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
