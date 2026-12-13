// Must match the key used by the inline script in index.html
export const THEME_STORAGE_KEY = "theme"

export function setTheme(theme: "light" | "dark") {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Private mode or storage disabled: the theme still applies for this visit
  }
  const root = document.documentElement
  root.classList.toggle("dark", theme === "dark")
  root.style.colorScheme = theme
}
