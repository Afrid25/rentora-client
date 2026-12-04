"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"

type Props = {
  name: string
  image?: string | null
  /** Size, border and fallback colours, e.g. "size-9 bg-accent text-on-accent text-sm" */
  className?: string
}

// "Md Afrid Foisal" -> "MA", "admin" -> "A"
function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const letters = words.slice(0, 2).map((word) => word.charAt(0).toUpperCase())
  return letters.join("") || "?"
}

// Photo with the user's initials as fallback when there is no photo or it fails to load
// (expired Google avatar, deleted imgbb image, a pasted link that is not an image...).
export default function UserAvatar({ name, image, className }: Props) {
  // Remember which URL failed, so a new photo (e.g. after a profile update) is tried again
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const src = image?.trim()
  const showPhoto = Boolean(src) && src !== failedSrc
  const baseClass = cn("shrink-0 rounded-full", className)

  if (showPhoto) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- avatars come from any host (Google, imgbb, pasted links)
      <img
        src={src}
        alt=""
        referrerPolicy="no-referrer"
        onError={() => setFailedSrc(src ?? null)}
        className={cn(baseClass, "object-cover")}
      />
    )
  }

  return (
    <span aria-hidden className={cn(baseClass, "grid place-items-center font-semibold uppercase select-none")}>
      {getInitials(name)}
    </span>
  )
}
