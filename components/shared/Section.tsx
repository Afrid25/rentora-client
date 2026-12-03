interface SectionProps {
  children: React.ReactNode
  id?: string
  className?: string
}

// Same container and vertical spacing for every home section
export default function Section({ children, id, className = "" }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-16 py-12 md:py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 md:px-6">{children}</div>
    </section>
  )
}
