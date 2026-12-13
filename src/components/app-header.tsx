import type { ReactNode } from "react"
import { ThemeToggle } from "@/components/theme-toggle"

// Wordmark pictogram: a card (rounded square) with one dot out of place
function Mark() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
      <rect x="4.75" y="2.75" width="14.5" height="18.5" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="15" cy="7.5" r="2" className="fill-owner" />
    </svg>
  )
}

export function AppHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <Mark />
        <span className="text-md font-medium">impostor</span>
        {children}
      </div>
      <ThemeToggle />
    </header>
  )
}
