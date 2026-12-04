import { Menu } from "lucide-react"

import Logo from "@/components/navbar/Logo"
import ThemeToggle from "@/components/navbar/ThemeToggle"

type Props = {
  isOpen: boolean
  onOpen: () => void
}

// Shown below lg: navy bar with the menu button that opens the drawer
export default function MobileTopbar({ isOpen, onOpen }: Props) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-primary px-4 lg:hidden">
      <Logo />
      <div className="flex items-center gap-1">
        <ThemeToggle />
        <button
          type="button"
          onClick={onOpen}
          aria-label="Open menu"
          aria-expanded={isOpen}
          aria-controls="dashboard-drawer"
          className="grid size-10 place-items-center rounded-full text-on-primary hover:bg-on-primary/10"
        >
          <Menu className="size-6" />
        </button>
      </div>
    </header>
  )
}
