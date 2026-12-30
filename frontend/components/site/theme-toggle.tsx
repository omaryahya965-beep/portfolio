"use client"

import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"

type Theme = "light" | "dark"

/** Both icons are in the page and CSS shows the right one, so the server and the browser render the same markup. */
export function ThemeToggle({ toDark, toLight }: { toDark: string; toLight: string }) {
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light")
    const system = window.matchMedia("(prefers-color-scheme: dark)")
    const follow = () => {
      let saved: string | null = null
      try {
        saved = localStorage.getItem("theme")
      } catch {}
      if (saved) return
      const next = system.matches ? "dark" : "light"
      document.documentElement.dataset.theme = next
      setTheme(next)
    }
    system.addEventListener("change", follow)
    return () => system.removeEventListener("change", follow)
  }, [])

  const toggle = () => {
    const next: Theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark"
    document.documentElement.dataset.theme = next
    setTheme(next)
    try {
      localStorage.setItem("theme", next)
    } catch {}
  }

  return (
    <button type="button" className="tool theme-toggle" onClick={toggle} aria-label={theme === "dark" ? toLight : toDark}>
      <Moon className="icon theme-moon" aria-hidden="true" />
      <Sun className="icon theme-sun" aria-hidden="true" />
    </button>
  )
}
