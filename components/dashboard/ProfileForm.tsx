"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Save } from "lucide-react"
import { toast } from "sonner"

import PhotoField from "@/components/forms/PhotoField"
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { fieldClass, textareaClass } from "@/lib/styles"
import { isValidUrl } from "@/lib/validation"

type Props = {
  initial: { name: string; email: string; image: string; phone: string; address: string }
}

const PHONE_PATTERN = /^\+?[\d\s-]{7,20}$/

export default function ProfileForm({ initial }: Props) {
  const router = useRouter()
  const [name, setName] = useState(initial.name)
  const [image, setImage] = useState(initial.image)
  const [phone, setPhone] = useState(initial.phone)
  const [address, setAddress] = useState(initial.address)
  const [isUploading, setIsUploading] = useState(false)
  const [isPending, startTransition] = useTransition()

  const isBusy = isPending || isUploading

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (name.trim().length < 2) return toast.error("Name must be at least 2 characters")
    if (image && !isValidUrl(image)) return toast.error("Photo must be a valid https link")
    if (phone && !PHONE_PATTERN.test(phone.trim())) return toast.error("Please enter a valid phone number")

    startTransition(async () => {
      const { error } = await authClient.updateUser({
        name: name.trim(),
        image: image.trim(),
        phone: phone.trim(),
        address: address.trim(),
      })
      if (error) {
        toast.error(error.message ?? "Could not update your profile")
        return
      }
      toast.success("Profile updated")
      router.refresh() // sidebar and navbar pick up the new name/photo
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border bg-surface p-5 sm:p-6">
      <h2 className="text-lg">Personal details</h2>

      <PhotoField id="image" label="Profile photo" value={image} onChange={setImage} isDisabled={isPending} onUploadingChange={setIsUploading} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-sm font-medium">Full name</label>
          <input id="name" required value={name} onChange={(e) => setName(e.target.value)} disabled={isBusy} className={fieldClass} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <input id="email" value={initial.email} readOnly disabled className={fieldClass} />
          <p className="text-xs text-muted">Email is your login and cannot be changed.</p>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="phone" className="text-sm font-medium">Phone</label>
          <input id="phone" type="tel" placeholder="+880 1XXX-XXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} disabled={isBusy} className={fieldClass} />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <label htmlFor="address" className="text-sm font-medium">Address</label>
          <textarea
            id="address"
            placeholder="House, road, area, city"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            disabled={isBusy}
            className={`${textareaClass} min-h-20`}
          />
        </div>
      </div>

      <div className="flex justify-end">
        <Button type="submit" disabled={isBusy}>
          <Save /> {isPending ? "Saving..." : "Save changes"}
        </Button>
      </div>
    </form>
  )
}
