import Image from "next/image"

import mark from "@/public/logo/rentora-mark.png"

// Shown while a route loads: the Rentora mark with a soft amber ring around it
export default function LoadingPage() {
  return (
    <div role="status" className="flex min-h-screen items-center justify-center bg-bg px-4">
      <div className="relative grid size-24 place-items-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-spin rounded-full border-4 border-border border-t-accent motion-reduce:animate-none"
        />
        <Image src={mark} alt="" className="h-10 w-auto animate-pulse motion-reduce:animate-none" priority />
      </div>
      <span className="sr-only">Loading</span>
    </div>
  )
}
