"use client"

import { useState } from "react"
import Image from "next/image"
import { ImageIcon, Link2, Loader2, UploadCloud, X } from "lucide-react"
import { toast } from "sonner"

import { dataUrlToFile, uploadImage } from "@/lib/imgbb"
import { inputClass, inputIconClass } from "@/lib/styles"
import { cn } from "@/lib/utils"
import { isValidUrl } from "@/lib/validation"

type Props = {
  id: string
  label: string
  value: string
  onChange: (url: string) => void
  isDisabled?: boolean
  /** "avatar" = round profile photo, "wide" = 4:3 equipment photo */
  shape?: "avatar" | "wide"
  onUploadingChange?: (isUploading: boolean) => void
}

// Google Images "copy link" gives https://www.google.com/imgres?imgurl=<real image>
// Pull the real image out so the pasted link just works.
function normalizeImageLink(raw: string): string {
  const text = raw.trim()
  try {
    const url = new URL(text)
    const inner = url.searchParams.get("imgurl") ?? url.searchParams.get("mediaurl")
    if (inner && isValidUrl(inner)) return inner
  } catch {
    // not a URL yet (user is still typing)
  }
  return text
}

export default function PhotoField({
  id,
  label,
  value,
  onChange,
  isDisabled = false,
  shape = "avatar",
  onUploadingChange,
}: Props) {
  const [isUploading, setIsUploading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  // The URL that failed to load. Comparing with value means a new link resets it.
  const [brokenUrl, setBrokenUrl] = useState("")

  const hasPreview = isValidUrl(value) && brokenUrl !== value
  const isBusy = isDisabled || isUploading

  async function upload(file: File) {
    setIsUploading(true)
    onUploadingChange?.(true)
    try {
      onChange(await uploadImage(file))
      toast.success("Photo uploaded")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed")
    } finally {
      setIsUploading(false)
      onUploadingChange?.(false)
    }
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (file) upload(file)
    event.target.value = "" // lets the same file be picked again
  }

  function handleDrop(event: React.DragEvent<HTMLLabelElement>) {
    event.preventDefault()
    setIsDragging(false)
    const file = event.dataTransfer.files?.[0]
    if (file && !isBusy) upload(file)
  }

  // Pasting a copied picture (not a link) or a data:image link uploads it
  function handlePaste(event: React.ClipboardEvent<HTMLInputElement>) {
    const file = Array.from(event.clipboardData.files).find((f) => f.type.startsWith("image/"))
    if (file) {
      event.preventDefault()
      upload(file)
      return
    }

    const text = event.clipboardData.getData("text")
    const fromDataUrl = dataUrlToFile(text)
    if (fromDataUrl) {
      event.preventDefault()
      upload(fromDataUrl)
      return
    }

    event.preventDefault()
    onChange(normalizeImageLink(text))
  }

  const previewBox =
    shape === "avatar" ? "size-20 rounded-full" : "aspect-[4/3] w-32 rounded-lg"

  return (
    <div className="space-y-2">
      <span className="text-sm font-medium">{label}</span>

      <div className="flex items-center gap-4">
        {/* Preview */}
        <div className={`relative grid shrink-0 place-items-center overflow-hidden border bg-surface-2 ${previewBox}`}>
          {hasPreview ? (
            <Image
              src={value}
              alt="Selected photo preview"
              fill
              sizes="128px"
              unoptimized
              onError={() => setBrokenUrl(value)}
              className="object-cover"
            />
          ) : (
            <ImageIcon className="size-6 text-muted" />
          )}
          {isUploading && (
            <div className="absolute inset-0 grid place-items-center bg-primary/60">
              <Loader2 className="size-5 animate-spin text-on-primary" />
            </div>
          )}
        </div>

        {/* Click or drop a file from the device / gallery */}
        <label
          onDragOver={(event) => {
            event.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`flex flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed px-4 py-4 text-center transition-colors ${isDragging ? "border-accent bg-accent/10" : "hover:border-accent"} ${isBusy ? "pointer-events-none opacity-50" : ""}`}
        >
          <UploadCloud className="size-5 text-link" />
          <span className="text-sm font-medium">
            {isUploading ? "Uploading..." : "Choose from device"}
          </span>
          <span className="text-xs text-muted">or drag a photo here · max 5 MB</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={isBusy}
            className="sr-only"
          />
        </label>
      </div>

      {/* Or paste a link */}
      <div className="relative">
        <Link2 className={inputIconClass} />
        <input
          id={id}
          type="text"
          inputMode="url"
          placeholder="…or paste an image link (https://...)"
          disabled={isBusy}
          value={value}
          onChange={(event) => onChange(normalizeImageLink(event.target.value))}
          onPaste={handlePaste}
          className={cn(inputClass, "pr-10")}
        />
        {value && !isBusy && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear photo"
            className="absolute inset-y-0 right-0 grid w-10 place-items-center text-muted hover:text-text"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      {value && !isValidUrl(value) && (
        <p className="text-xs text-danger">Use a link that starts with https://</p>
      )}
      {brokenUrl === value && value !== "" && (
        <p className="text-xs text-danger">
          This link is not a picture. Right-click the image → “Copy image address”, or upload it instead.
        </p>
      )}
    </div>
  )
}
