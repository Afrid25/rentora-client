import Link from "next/link"
import { Home, Search } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

export const metadata = { title: "Page not found | Rentora" }

// Shown for any URL that does not match a route
export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-bg px-4 py-12 md:py-20">
      <div className="flex max-w-xl flex-col items-center text-center">
        <p className="font-heading text-7xl font-semibold tracking-tight text-text md:text-8xl">
          4<span className="text-accent">0</span>4
        </p>
        <p className="mt-6 text-sm font-semibold tracking-widest text-link uppercase">Page not found</p>
        <h1 className="mt-3 text-3xl md:text-4xl">This page went off-site</h1>
        <p className="mt-4 text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back to the
          equipment.
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/" className={buttonVariants({ variant: "primary", size: "lg" })}>
            <Home /> Back to home
          </Link>
          <Link href="/equipment" className={buttonVariants({ variant: "secondary", size: "lg" })}>
            <Search /> Browse equipment
          </Link>
        </div>
      </div>
    </main>
  )
}
