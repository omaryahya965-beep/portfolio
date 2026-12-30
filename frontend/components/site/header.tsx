"use client"

import { FileText, Mail, Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { href, swapLocale, type Locale } from "@/lib/i18n"
import { GitHubMark, LinkedInMark } from "./icons"
import { Monogram } from "./monogram"
import { ThemeToggle } from "./theme-toggle"

export type HeaderText = Record<
  | "label" | "home" | "work" | "experience" | "recognition" | "about" | "contact" | "resume"
  | "open" | "close" | "language" | "toDark" | "toLight" | "email",
  string
>

const items = [
  { key: "work", path: "/projects", section: "work" },
  { key: "experience", path: "/#experience", section: "experience" },
  { key: "recognition", path: "/#recognition", section: "recognition" },
  { key: "about", path: "/about", section: "about" },
  { key: "contact", path: "/contact", section: "contact" },
] as const

interface Props {
  locale: Locale
  resumeHref: string
  github: string
  linkedin: string
  email: string
  t: HeaderText
}

export function Header({ locale, resumeHref, github, linkedin, email, t }: Props) {
  const pathname = usePathname()
  const path = pathname.replace(/^\/ar(?=\/|$)/, "") || "/"
  const isHome = path === "/"
  const [scrolled, setScrolled] = useState(false)
  const [section, setSection] = useState("")
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const other = swapLocale(pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // On the home page, mark the section that crosses the middle of the screen.
  useEffect(() => {
    if (!isHome) return
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id
          setSection((now) => (entry.isIntersecting ? id : now === id ? "" : now))
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    for (const { section: id } of items) {
      const element = document.getElementById(id)
      if (element) seen.observe(element)
    }
    return () => {
      seen.disconnect()
      setSection("")
    }
  }, [isHome])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setOpen(false)
      menuButton.current?.focus()
    }
    const wide = window.matchMedia("(min-width: 1000px)")
    const onWide = () => wide.matches && setOpen(false)
    const main = document.getElementById("main")
    const footer = document.querySelector("footer")
    main?.setAttribute("inert", "")
    footer?.setAttribute("inert", "")
    document.documentElement.classList.add("menu-open")
    document.addEventListener("keydown", onKey)
    wide.addEventListener("change", onWide)
    return () => {
      main?.removeAttribute("inert")
      footer?.removeAttribute("inert")
      document.documentElement.classList.remove("menu-open")
      document.removeEventListener("keydown", onKey)
      wide.removeEventListener("change", onWide)
    }
  }, [open])

  const current = (item: (typeof items)[number]) => {
    if (isHome) return section === item.section ? ("location" as const) : undefined
    if (path === item.path) return "page" as const
    return item.path === "/projects" && path.startsWith("/projects/") ? ("true" as const) : undefined
  }

  const remember = () => {
    try {
      localStorage.setItem("locale", other.locale)
    } catch {
      // Private browsing: the address still carries the language.
    }
  }

  const links = items.map((item) => (
    <li key={item.key}>
      <Link href={href(locale, item.path)} aria-current={current(item)} onClick={() => setOpen(false)}>
        {t[item.key]}
      </Link>
    </li>
  ))

  return (
    <header className="header" data-scrolled={scrolled || undefined} data-open={open || undefined}>
      <div className="header-row">
        <Link href={href(locale)} className="brand" aria-label={`${locale === "ar" ? "عمر يحيى" : "Omar Yahya"}, ${t.home}`}>
          <Monogram className="brand-mark" />
          <span className="brand-name">{locale === "ar" ? "عمر يحيى" : "Omar Yahya"}</span>
        </Link>
        <nav className="nav" aria-label={t.label}>
          <ul>{links}</ul>
        </nav>
        <div className="header-tools">
          {/* A full page load, because each language has its own document root. */}
          <a className="tool tool-text" href={other.path} hrefLang={other.locale} lang={other.locale} onClick={remember}>
            {t.language}
          </a>
          <ThemeToggle toDark={t.toDark} toLight={t.toLight} />
          <a className="button button-quiet header-resume" href={resumeHref} download>
            <FileText className="icon" aria-hidden="true" />
            {t.resume}
          </a>
          <button
            ref={menuButton}
            type="button"
            className="tool menu-button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.close : t.open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="icon" aria-hidden="true" /> : <Menu className="icon" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {/* Always in the page, so opening and closing can both be smooth. While closed it is hidden from everyone. */}
      <div id="mobile-menu" className="mobile-menu" inert={!open}>
        <nav aria-label={t.label}>
          <ul>{links}</ul>
        </nav>
        <div className="mobile-menu-end">
          <a className="button button-signal" href={resumeHref} download>
            <FileText className="icon" aria-hidden="true" />
            {t.resume}
          </a>
          <ul>
            <li><a href={github} rel="me noopener"><GitHubMark />GitHub</a></li>
            <li><a href={linkedin} rel="me noopener"><LinkedInMark />LinkedIn</a></li>
            <li><a href={`mailto:${email}`}><Mail className="icon" aria-hidden="true" />{t.email}</a></li>
          </ul>
        </div>
      </div>
    </header>
  )
}
