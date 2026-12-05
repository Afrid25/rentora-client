// Hosts next/image is allowed to optimize (used by next.config.ts).
// Unsplash for site photos, imgbb for uploaded images, Google for sign-in avatars.
export const OPTIMIZED_IMAGE_HOSTS = ["images.unsplash.com", "i.ibb.co", "lh3.googleusercontent.com"]

// Owners can paste an image link from any site. next/image throws for hosts
// that are not in the list above, so those images skip the optimizer instead
// of crashing the page.
export function canOptimizeImage(src: string): boolean {
  try {
    const { protocol, hostname } = new URL(src)
    return protocol === "https:" && OPTIMIZED_IMAGE_HOSTS.includes(hostname)
  } catch {
    return false
  }
}
