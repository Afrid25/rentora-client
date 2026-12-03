import { Star } from "lucide-react"

import Section from "@/components/shared/Section"
import SectionHeading from "@/components/shared/SectionHeading"
import { REVIEWS } from "@/lib/data/home"

const MAX_RATING = 5

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of ${MAX_RATING} stars`}>
      {Array.from({ length: MAX_RATING }, (_, i) => (
        <Star
          key={i}
          className={`size-4 ${i < rating ? "fill-accent text-accent" : "text-border"}`}
        />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Reviews"
        title="What our customers say"
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {REVIEWS.map(({ name, role, rating, comment }) => (
          <figure key={name} className="flex h-full flex-col rounded-xl border bg-surface p-6">
            <Stars rating={rating} />
            <blockquote className="mt-4 flex-1">&ldquo;{comment}&rdquo;</blockquote>
            <figcaption className="mt-6 border-t pt-4">
              <p className="font-heading font-semibold">{name}</p>
              <p className="text-sm text-muted">{role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
