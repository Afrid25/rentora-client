"use client"

import type { ReactNode } from "react"
import { Dialog } from "@base-ui/react/dialog"
import { SlidersHorizontal, X } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Props = { activeCount: number; children: ReactNode }

// Tablet/mobile: the filter form opens in a bottom sheet
export default function FiltersSheet({ activeCount, children }: Props) {
  const label = activeCount > 0 ? `Filters (${activeCount})` : "Filters"

  return (
    <Dialog.Root>
      <Dialog.Trigger className={cn(buttonVariants({ variant: "secondary" }), "lg:hidden")}>
        <SlidersHorizontal /> {label}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-primary/60 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 lg:hidden" />
        <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 flex max-h-[88dvh] flex-col rounded-t-2xl border-t bg-surface text-text transition-transform duration-200 ease-out data-ending-style:translate-y-full data-starting-style:translate-y-full lg:hidden">
          <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-border" aria-hidden />
          <div className="flex items-center justify-between px-5 pt-3 pb-2">
            <Dialog.Title className="text-lg">{label}</Dialog.Title>
            <Dialog.Close aria-label="Close filters" className="grid size-9 place-items-center rounded-lg text-muted outline-none hover:bg-surface-2 hover:text-text focus-visible:ring-2 focus-visible:ring-accent">
              <X className="size-4" />
            </Dialog.Close>
          </div>
          <div className="overflow-y-auto px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">{children}</div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
