interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
}

// The one section-title style used across the whole site
export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 text-sm font-semibold tracking-widest text-link uppercase">
        {eyebrow}
      </p>
      <h2 className="text-3xl md:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-muted">{description}</p>}
    </div>
  )
}
