import Link from "next/link"
import { PackageX } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

// Shown for a wrong id or an item that is not approved (yet)
export default function EquipmentNotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-surface-2">
        <PackageX className="size-8 text-muted" />
      </span>
      <h1 className="mt-6 text-3xl md:text-4xl">Equipment not found</h1>
      <p className="mt-3 text-muted">
        This listing doesn&apos;t exist or isn&apos;t available for rent right now.
      </p>
      <Link href="/equipment" className={`${buttonVariants({ variant: "primary" })} mt-8`}>
        Browse all equipment
      </Link>
    </div>
  )
}
