"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { AlertCircle, ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react"

import AuthShell from "@/components/auth/AuthShell"
import { Button } from "@/components/ui/button"
import { signIn } from "@/lib/auth-client"
import { inputClass, inputIconClass } from "@/lib/styles"
import { AFTER_GOOGLE_LOGIN_PATH, getPathAfterLogin } from "@/lib/roles"
import { getRedirectPath } from "@/lib/validation"

export default function LoginPage() {
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // Show the error under the title and as a toast
  function showError(message: string) {
    setError(message)
    toast.error(message)
    setLoading(false)
  }

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setLoading(true)

    const { data, error: err } = await signIn.email({ email, password })

    if (err || !data) {
      showError(err?.message ?? "Invalid email or password")
      return
    }

    // The role comes from the database: customer, owner or admin
    const role = data.user.role
    toast.success(`Welcome back, ${data.user.name}! Logged in as ${role}.`)

    // We know who the user is now: customers go home, owners/admins to their
    // dashboard (unless they came here from a private page; then back to it)
    router.push(getRedirectPath(getPathAfterLogin(role)))
    router.refresh()
  }

  // We don't know who the user is until Google sends them back, so Google
  // returns to /continue, which checks the role first and then redirects
  // (customer -> home, owner/admin -> dashboard). New Google users are
  // saved as "customer" by the server (see lib/auth.ts).
  async function handleSignInWithGoogle() {
    setError("")
    setLoading(true)

    const { error: err } = await signIn.social({
      provider: "google",
      callbackURL: getRedirectPath(AFTER_GOOGLE_LOGIN_PATH),
    })

    if (err) showError(err.message ?? "Google sign-in failed")
  }

  return (
    <AuthShell title="Welcome back" subtitle="Login to book equipment and manage your rentals.">
      {error && (
        <div role="alert" className="mb-6 flex items-center gap-2 rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          <AlertCircle className="size-4 shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-sm font-medium">Email address</label>
          <div className="relative">
            <Mail className={inputIconClass} />
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              disabled={loading}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="password" className="text-sm font-medium">Password</label>
          <div className="relative">
            <Lock className={inputIconClass} />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••"
              required
              disabled={loading}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={`${inputClass} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted hover:text-text"
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </div>

        <Button type="submit" size="lg" disabled={loading} className="w-full">
          {loading ? "Logging in..." : <>Login <ArrowRight /></>}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs font-semibold tracking-widest text-muted uppercase">
        <span className="h-px flex-1 bg-border" />
        Or continue with
        <span className="h-px flex-1 bg-border" />
      </div>

      <Button variant="secondary" size="lg" onClick={handleSignInWithGoogle} disabled={loading} className="w-full">
        <Image src="/icons/google.svg" alt="" width={18} height={18} />
        Google
      </Button>

      <p className="mt-8 text-center text-sm text-muted">
        New to Rentora?{" "}
        <Link href="/register" className="font-medium text-link hover:underline">
          Create an account
        </Link>
      </p>
    </AuthShell>
  )
}
