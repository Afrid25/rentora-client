import { NextResponse } from "next/server"

const MAX_IMAGE_SIZE_MB = 5
const MAX_IMAGE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024

// POST /api/upload  (multipart form, field "image")
// Forwards the picture to imgbb from the server, so the imgbb key is never
// shipped to the browser. Used by the register, profile and equipment forms.
export async function POST(request: Request) {
  const apiKey = process.env.IMGBB_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: "Image upload is not configured (IMGBB_API_KEY is missing). Paste an image link instead." },
      { status: 503 }
    )
  }

  const form = await request.formData().catch(() => null)
  const file = form?.get("image")

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No image received" }, { status: 400 })
  }
  if (!file.type.startsWith("image/")) {
    return NextResponse.json({ error: "Please choose an image file" }, { status: 400 })
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return NextResponse.json({ error: `Image must be smaller than ${MAX_IMAGE_SIZE_MB} MB` }, { status: 413 })
  }

  const body = new FormData()
  body.append("image", file)

  try {
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, { method: "POST", body })
    const json = (await res.json().catch(() => null)) as {
      data?: { display_url?: string }
      error?: { message?: string }
    } | null

    const url = json?.data?.display_url
    if (!res.ok || !url) {
      return NextResponse.json({ error: json?.error?.message ?? "imgbb rejected the image" }, { status: 502 })
    }
    return NextResponse.json({ url })
  } catch {
    return NextResponse.json({ error: "Could not reach imgbb. Try again or paste a link." }, { status: 502 })
  }
}
