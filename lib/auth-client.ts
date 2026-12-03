import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields } from "better-auth/client/plugins"

import type { auth } from "@/lib/auth"

// BetterAuth runs inside this Next.js app at /api/auth, so no baseURL is needed.
// inferAdditionalFields gives us type-safe access to user.role.
export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<typeof auth>()],
})

export const { signIn, signUp, signOut, useSession } = authClient
