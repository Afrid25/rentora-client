"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  ImageIcon,
  Lock,
  Mail,
  Package,
  ShoppingBag,
  User,
} from "lucide-react"

import AuthShell from "@/components/auth/AuthShell"
import ImagePreview from "@/components/forms/ImagePreview"
import { Button } from "@/components/ui/button"
import { signIn, signUp } from "@/lib/auth-client"
import { inputClass, inputIconClass } from "@/lib/styles"
import { getDashboardPath } from "@/lib/roles"
import { getRedirectPath, IMAGE_LOAD_ERROR, isHttpsUrl, validatePassword } from "@/lib/validation"

type SignUpRole = "customer" | "owner"

const ROLE_OPTIONS = [
  { value: "customer", label: "Rent equipment", icon: ShoppingBag },
  { value: "owner", label: "List my equipment", icon: Package },
] as const

export default function RegisterPage() {
  const router = useRouter()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [photo, setPhoto] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [role, setRole] = useState<SignUpRole>("customer")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  // The photo link that failed to load; a new link resets it automatically
  const [brokenPhoto, setBrokenPhoto] = useState("")

  const isPhotoBroken = photo !== "" && brokenPhoto === photo
  const hasPhotoPreview = isHttpsUrl(photo) && !isPhotoBroken

  // Show the error under the title and as a toast
  function showError(message: string) {
    setError(message)
    toast.error(message)
    setLoading(false)
  }

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")

    // Check inputs before calling the server
    const passwordError = validatePassword(password)
    if (passwordError) return showError(passwordError)
    if (password !== confirmPassword) return showError("Passwords do not match")
    if (!isHttpsUrl(photo)) return showError("Please paste an https image link for your profile photo")

    setLoading(true)

    const { data, error: err } = await signUp.email({
      name: name.trim(),
      email: email.trim(),
      password,
      image: photo.trim(),
      role,
    })

    if (err || !data) {
      showError(err?.message ?? "Unable to create account. Please try again.")
      return
    }

    // Use the role the server actually saved, then open that dashboard
    const savedRole = data.user.role
    toast.success(`Account created! You are registered as ${savedRole}.`)
    router.push(getRedirectPath(getDashboardPath(savedRole)))
    router.refresh()
  }

  // Google users are saved as "customer" by the server (see lib/auth.ts).
  // Google returns to /dashboard, which reads the role on the server and redirects.
  async function handleSignUpWithGoogle() {
    setError("")
    setLoading(true)

    const { error: err } = await signIn.social({
      provider: "google",
      callbackURL: getRedirectPath("/dashboard"),
    })

    if (err) showError(err.message ?? "Google sign-up failed")
  }

  return (
    <AuthShell title="Create your account" subtitle="Rent gear in minutes, or start earning from your own.">
      {error && (
        <div role="alert" className="mb-6 flex items-center gap-2 rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          <AlertCircle className="size-4 shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-sm font-medium">Full name</label>
          <div className="relative">
            <User className={inputIconClass} />
            <input
              id="name"
              autoComplete="name"
              placeholder="Your name"
              required
              disabled={loading}
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={inputClass}
            />
          </div>
        </div>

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
          <label htmlFor="photo" className="text-sm font-medium">Profile photo link</label>
          <div className="flex items-center gap-4">
            <ImagePreview src={photo} isVisible={hasPhotoPreview} onError={() => setBrokenPhoto(photo)} />
            <div className="relative flex-1">
              <ImageIcon className={inputIconClass} />
              <input
                id="photo"
                type="url"
                placeholder="https://i.ibb.co/.../photo.jpg"
                required
                disabled={loading}
                value={photo}
                onChange={(event) => setPhoto(event.target.value.trim())}
                className={inputClass}
              />
            </div>
          </div>
          {photo && !isHttpsUrl(photo) && <p className="text-xs text-danger">Use a link that starts with https://</p>}
          {isPhotoBroken && <p className="text-xs text-danger">{IMAGE_LOAD_ERROR}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="password" className="text-sm font-medium">Password</label>
          <div className="relative">
            <Lock className={inputIconClass} />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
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
          <p className="text-xs text-muted">At least 6 characters, with an uppercase and a lowercase letter.</p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="confirmPassword" className="text-sm font-medium">Confirm password</label>
          <div className="relative">
            <Lock className={inputIconClass} />
            <input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="••••••••"
              required
              disabled={loading}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className={`${inputClass} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted hover:text-text"
            >
              {showConfirmPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-sm font-medium">I want to</p>
          <div className="grid grid-cols-2 gap-3">
            {ROLE_OPTIONS.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => setRole(value)}
                aria-pressed={role === value}
                className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-3 text-sm font-medium transition-colors ${role === value ? "border-accent bg-accent/10" : "bg-surface hover:border-accent"}`}
              >
                <Icon className="size-4 text-link" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <Button type="submit" size="lg" disabled={loading} className="w-full">
          {loading ? "Creating account..." : <>Create account <ArrowRight /></>}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs font-semibold tracking-widest text-muted uppercase">
        <span className="h-px flex-1 bg-border" />
        Or continue with
        <span className="h-px flex-1 bg-border" />
      </div>

      <Button variant="secondary" size="lg" onClick={handleSignUpWithGoogle} disabled={loading} className="w-full">
        <Image src="/icons/google.svg" alt="" width={18} height={18} />
        Google
      </Button>

      <p className="mt-8 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-link hover:underline">
          Login
        </Link>
      </p>
    </AuthShell>
  )
}
