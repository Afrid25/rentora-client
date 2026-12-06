"use client"

import { useEffect } from "react"
import Link from "next/link"
import { Home, RotateCcw, TriangleAlert } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"

type Props = {
  error: Error & { digest?: string }
  reset: () => void
}

// Shown when a page throws while rendering. reset() tries to render it again.
export default function ErrorPage({ error, reset }: Props) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="flex min-h-screen items-center justify-center bg-bg px-4 py-12 md:py-20">
      <div className="flex max-w-xl flex-col items-center text-center">
        <span className="grid size-16 place-items-center rounded-full bg-surface-2">
          <TriangleAlert className="size-8 text-danger" aria-hidden="true" />
        </span>
        <p className="mt-6 text-sm font-semibold tracking-widest text-link uppercase">Something went wrong</p>
        <h1 className="mt-3 text-3xl md:text-4xl">We hit a snag loading this page</h1>
        <p className="mt-4 text-muted">
          It&apos;s not you, it&apos;s us. Please try again, or head back home and continue browsing.
        </p>
        {error.digest && <p className="mt-2 text-xs text-muted">Reference: {error.digest}</p>}

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button size="lg" onClick={() => reset()}>
            <RotateCcw /> Try again
          </Button>
          <Link href="/" className={buttonVariants({ variant: "secondary", size: "lg" })}>
            <Home /> Back to home
          </Link>
        </div>
      </div>
    </main>
  )
}
