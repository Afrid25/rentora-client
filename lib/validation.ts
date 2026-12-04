const MIN_PASSWORD_LENGTH = 6

// Phone numbers: digits, spaces and dashes, optional leading +, 7-20 characters
export const PHONE_PATTERN = /^\+?[\d\s-]{7,20}$/

// Returns an error message, or "" when the password is valid
export function validatePassword(password: string): string {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`
  }
  if (!/[A-Z]/.test(password)) return "Password needs at least one uppercase letter"
  if (!/[a-z]/.test(password)) return "Password needs at least one lowercase letter"
  return ""
}

export function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value)
    return url.protocol === "https:" || url.protocol === "http:"
  } catch {
    return false
  }
}

// Image links must be https: http images are blocked as mixed content on an https site
export function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:"
  } catch {
    return false
  }
}

export const IMAGE_LOAD_ERROR = "Image can't be loaded — use a direct image link"

// Where to go after login:
// - ?redirect=/equipment/123 in the address bar wins (user came from a private page)
// - otherwise the fallback, e.g. the user's own dashboard
// Only paths inside this site are allowed (blocks "//evil.com").
export function getRedirectPath(fallback = "/dashboard"): string {
  const path = new URLSearchParams(window.location.search).get("redirect")
  if (path && path.startsWith("/") && !path.startsWith("//")) return path
  return fallback
}
