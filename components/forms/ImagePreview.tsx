import Image from "next/image"
import { ImageIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type Props = {
  /** Show the image only when this is true (valid https link that has not failed) */
  src: string
  isVisible: boolean
  /** "avatar" = 96px circle, "wide" = 4:3 equipment photo */
  shape?: "avatar" | "wide"
  onError: () => void
  className?: string
}

const SHAPES = {
  avatar: "size-24 rounded-full",
  wide: "aspect-[4/3] w-32 rounded-lg",
}

// Fixed-size preview box: the pasted image, or a placeholder icon when empty/broken
export default function ImagePreview({ src, isVisible, shape = "avatar", onError, className }: Props) {
  return (
    <div className={cn("relative grid shrink-0 place-items-center overflow-hidden border bg-surface-2", SHAPES[shape], className)}>
      {isVisible ? (
        // unoptimized: pasted links can come from any host, so skip the optimizer
        <Image src={src} alt="Selected photo preview" fill sizes="128px" unoptimized onError={onError} className="object-cover" />
      ) : (
        <ImageIcon className="size-6 text-muted" />
      )}
    </div>
  )
}
