import Image from "next/image"
import Link from "next/link"

import mark from "@/public/logo/rentora-mark.png"

// R + excavator mark from the original logo, plus the name as real text.
// Text stays sharp at any size; a soft glow keeps the glossy look.
export default function Logo() {
  return (
    <Link href="/" aria-label="Rentora home" className="flex shrink-0 items-center gap-2.5">
      <Image src={mark} alt="" preload className="h-8 w-auto md:h-9" />

      <span className="h-6 w-px bg-on-primary/30" />

      <span className="font-heading text-xl font-semibold tracking-tight italic text-on-primary logo-glow md:text-2xl">
        Rento
        <span className="logo-glow text-accent">ra</span>
      </span>
    </Link>
  )
}
