import type { Viewport } from "next"
import type { ReactNode } from "react"
import { RootShell } from "@/components/site/root-shell"
import { themeColors } from "@/lib/theme"

export const viewport: Viewport = { themeColor: themeColors }

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>
}
