import Section from "@/components/shared/Section"
import SectionHeading from "@/components/shared/SectionHeading"
import { STEPS } from "@/lib/data/home"

export default function HowItWorks() {
  return (
    <Section id="how-it-works" className="bg-surface">
      <SectionHeading
        eyebrow="How it works"
        title="Three steps to your next rental"
      />

      <ol className="grid gap-6 md:grid-cols-3">
        {STEPS.map(({ title, text, icon: Icon }, index) => (
          <li key={title} className="h-full rounded-xl border bg-bg p-6">
            <div className="flex items-center justify-between">
              <span className="grid size-12 place-items-center rounded-lg bg-primary text-on-primary">
                <Icon className="size-6" />
              </span>
              <span className="font-heading text-4xl font-semibold text-border">
                0{index + 1}
              </span>
            </div>
            <h3 className="mt-5 text-lg">{title}</h3>
            <p className="mt-2 text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
