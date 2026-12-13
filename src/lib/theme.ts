// Must match the key used by the inline script in index.html
export const THEME_STORAGE_KEY = "theme"

export type Theme = "light" | "dark"

export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Private mode or storage disabled: the theme still applies for this visit
  }
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme
}
