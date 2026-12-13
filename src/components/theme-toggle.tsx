import { useSyncExternalStore } from "react"
import { Moon, Sun } from "lucide-react"
import { Key } from "@/components/key"
import { setTheme } from "@/lib/theme"

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })
  return () => observer.disconnect()
}

const getIsDark = () => document.documentElement.dataset.theme === "dark"

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, getIsDark)

  return (
    <Key
      size="round"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={isDark ? "Modo claro" : "Modo oscuro"}
    >
      {isDark ? <Sun strokeWidth={1.5} /> : <Moon strokeWidth={1.5} />}
    </Key>
  )
}
