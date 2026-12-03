import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import FadeIn from "@/components/shared/FadeIn"
import { buttonVariants } from "@/components/ui/button"
import { BANNER_IMAGE } from "@/lib/data/home"

export default function Banner() {
  return (
    // -mt pulls the photo up behind the fixed glass navbar, pt keeps the text below it
    <section className="relative isolate -mt-(--nav-h) flex min-h-[600px] items-center pt-(--nav-h) md:min-h-[680px]">
      {/* Photo + 60% navy overlay */}
      <Image
        src={BANNER_IMAGE}
        alt="Excavator working on a construction site"
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-primary/60" />

      <FadeIn className="mx-auto w-full max-w-7xl px-4 md:px-6">
        <div className="max-w-2xl text-on-primary">
          <p className="mb-4 text-sm font-semibold tracking-widest text-accent uppercase">
            Equipment rental, simplified
          </p>
          <h1 className="text-4xl leading-tight md:text-[56px]">
            Rent the right equipment for every job
          </h1>
          <p className="mt-5 text-lg text-on-primary/85">
            Excavators, cameras, trucks, tractors and sound systems from verified
            owners near you. Book by the day, week or month and pay securely.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/equipment" className={buttonVariants({ size: "lg" })}>
              Browse Equipment <ArrowRight />
            </Link>
            <Link
              href="/#how-it-works"
              className="font-medium underline-offset-4 hover:text-accent hover:underline"
            >
              See how it works
            </Link>
          </div>
        </div>
      </FadeIn>
    </section>
  )
}
