type Props = {
  eyebrow: string
  title: string
  description?: string
  action?: React.ReactNode
}

// The one page-title style for every dashboard page (matches SectionHeading)
export default function PageHeader({ eyebrow, title, description, action }: Props) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="mb-2 text-sm font-semibold tracking-widest text-link uppercase">{eyebrow}</p>
        <h1 className="text-3xl md:text-4xl">{title}</h1>
        {description && <p className="mt-2 text-muted">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
