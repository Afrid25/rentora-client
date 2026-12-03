// Uploads an image through our own /api/upload route (which talks to imgbb)
// and returns the public image URL.
export async function uploadImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file")

  const body = new FormData()
  body.append("image", file)

  const res = await fetch("/api/upload", { method: "POST", body })
  const json = (await res.json().catch(() => null)) as { url?: string; error?: string } | null

  if (!res.ok || !json?.url) {
    throw new Error(json?.error ?? "Image upload failed. Try again or paste a link.")
  }
  return json.url
}

// "Copy image address" on Google Images often gives a data:image/... link.
// That is a whole picture packed into text, so we turn it back into a file
// and upload it, instead of saving a huge string in the database.
export function dataUrlToFile(dataUrl: string): File | null {
  const match = /^data:(image\/[\w.+-]+);base64,(.+)$/.exec(dataUrl.trim())
  if (!match) return null

  const [, mime, base64] = match
  const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0))
  return new File([bytes], `pasted.${mime.split("/")[1]}`, { type: mime })
}
