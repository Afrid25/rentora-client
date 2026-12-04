"use client"

import { Tooltip } from "@base-ui/react/tooltip"
import { Heart } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Favorites come in the next step. The button is shown but disabled; a disabled
// button gets no hover events, so the tooltip sits on a focusable wrapper.
export default function FavoriteButton() {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger
        render={<span tabIndex={0} aria-label="Add to Favorites — coming soon" />}
        className="inline-flex rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <button type="button" disabled className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "w-full")}>
          <Heart /> Add to Favorites
        </button>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner sideOffset={8}>
          <Tooltip.Popup className="rounded-md bg-primary px-2.5 py-1.5 text-xs font-medium text-on-primary transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0">
            Coming soon
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}
