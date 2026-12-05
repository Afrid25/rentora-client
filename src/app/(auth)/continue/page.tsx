import { redirect } from "next/navigation"

import { getSession } from "@/lib/dal"
import { getPathAfterLogin } from "@/lib/roles"

// GET /continue: Google sign-in returns here.
//
// Why this page exists: when someone clicks "Continue with Google" we leave our
// site before we know who they are, so we cannot pick their landing page yet.
// Google sends them back here, and this page first checks who the user is
// (their role, read from the session on the server), then sends them on:
//   customer      -> home page (to browse and rent equipment)
//   owner / admin -> their dashboard (to manage listings)
// It never shows anything on screen; it only redirects.
export default async function ContinueAfterLoginPage() {
  const session = await getSession()

  // Google login failed or was cancelled: back to the login page
  if (!session) redirect("/login")

  redirect(getPathAfterLogin(session.user.role))
}
