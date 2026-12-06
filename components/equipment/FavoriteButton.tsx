"use client"

import { useState, useTransition } from "react"
import { Heart, Loader2 } from "lucide-react"
import { toast } from "sonner"

import { buttonVariants } from "@/components/ui/button"
import { addFavorite, removeFavorite } from "@/lib/actions/favorites"
import { cn } from "@/lib/utils"

type Props = {
  equipmentId: string
  /** Whether this customer already saved the item (read on the server) */
  isInitiallySaved: boolean
  /** Only customer accounts can save favorites; owners/admins see a disabled button */
  canSave: boolean
}

// Save / remove toggle on the details page
export default function FavoriteButton({ equipmentId, isInitiallySaved, canSave }: Props) {
  const [isSaved, setIsSaved] = useState(isInitiallySaved)
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    startTransition(async () => {
      const result = isSaved ? await removeFavorite(equipmentId) : await addFavorite(equipmentId)
      if (!result.ok) {
        toast.error(result.message)
        return
      }
      setIsSaved(!isSaved)
      toast.success(result.message)
    })
  }

  const label = isSaved ? "Saved" : "Add to favorites"

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!canSave || isPending}
      aria-pressed={canSave ? isSaved : undefined}
      title={canSave ? undefined : "Favorites are for customer accounts"}
      className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "w-full")}
    >
      {isPending ? (
        <Loader2 className="animate-spin" aria-hidden="true" />
      ) : (
        <Heart className={cn(isSaved && "fill-accent text-accent")} aria-hidden="true" />
      )}
      {label}
    </button>
  )
}
