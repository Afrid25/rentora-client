import { toNextJsHandler } from "better-auth/next-js"

import { auth } from "@/lib/auth"

// Every BetterAuth request (/api/auth/sign-in, /sign-up, /callback/google ...)
export const { GET, POST } = toNextJsHandler(auth)
