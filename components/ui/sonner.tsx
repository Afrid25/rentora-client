"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner } from "sonner"

// Toasts that follow the light/dark theme and use our tokens
export function Toaster() {
  const { resolvedTheme } = useTheme()

  return (
    <Sonner
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      position="top-center"
      richColors
      toastOptions={{ className: "font-sans" }}
      style={
        {
          "--normal-bg": "var(--surface)",
          "--normal-text": "var(--text)",
          "--normal-border": "var(--border)",
        } as React.CSSProperties
      }
    />
  )
}
