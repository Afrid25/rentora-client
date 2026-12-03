import { createAuthClient } from "better-auth/react"

// Talks to BetterAuth on the Express server (mounted at /api/auth)
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
})
