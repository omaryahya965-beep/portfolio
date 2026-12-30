import type { ReactNode } from "react"
import { preload } from "react-dom"
import "@/styles/index.css"
import ui from "@/content/ui"
import { profile, resume, social } from "@/content/profile"
import { foldBoot } from "@/lib/fold"
import { dir, type Locale } from "@/lib/i18n"
import { Footer } from "./footer"
import { Header } from "./header"

/** Runs before the first paint: picks the theme, and sends a returning Arabic reader from / to /ar. */
const boot = `(function(){var d=document.documentElement,s;try{s=localStorage}catch(e){}
var t=s&&s.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
d.dataset.theme=t;if(s&&location.pathname==="/"&&s.getItem("locale")==="ar")location.replace("/ar"+location.search+location.hash)})()`

/** The files the first screen needs. Late ones would each lay out the visible text again. */
const FONTS: Record<Locale, string[]> = {
  en: ["archivo-text", "archivo-display"],
  ar: ["arabic-display", "arabic-text-400", "arabic-text-600", "archivo-text"],
}

export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const nav = ui.nav
  for (const name of FONTS[locale]) preload(`/fonts/${name}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" })
  return (
    <html lang={locale} dir={dir(locale)} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- this is the App Router root layout */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: `${boot};${foldBoot}` }} />
      </head>
      <body>
        <a className="skip" href="#main">
          {ui.skip[locale]}
        </a>
        <Header
          locale={locale}
          resumeHref={resume.href}
          github={social.github}
          linkedin={social.linkedin}
          email={profile.email}
          t={{
            label: nav.label[locale],
            home: ui.home[locale],
            work: nav.work[locale],
            experience: nav.experience[locale],
            recognition: nav.recognition[locale],
            about: nav.about[locale],
            contact: nav.contact[locale],
            resume: nav.resume[locale],
            open: nav.open[locale],
            close: nav.close[locale],
            language: nav.language[locale],
            toDark: nav.toDark[locale],
            toLight: nav.toLight[locale],
            email: ui.hero.email[locale],
          }}
        />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale} />
      </body>
    </html>
  )
}
