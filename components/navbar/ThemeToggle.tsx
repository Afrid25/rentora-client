"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

// Both icons are rendered; CSS shows the right one, so there is no flash
// and no hydration mismatch. next-themes saves the choice in localStorage.
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  const toggleTheme = () => setTheme(resolvedTheme === "dark" ? "light" : "dark")

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="grid size-10 place-items-center rounded-full text-on-primary transition-colors outline-none hover:bg-on-primary/10 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent"
    >
      <Moon className="size-5 dark:hidden" />
      <Sun className="hidden size-5 dark:block" />
    </button>
  )
}
