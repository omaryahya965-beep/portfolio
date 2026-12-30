import { ArrowUpRight, FileSearch } from "lucide-react"
import type { ProjectAction } from "@/content/types"
import ui from "@/content/ui"
import type { Locale } from "@/lib/i18n"
import { GitHubMark } from "./icons"

/** Links to a live project, its source or a sample. The first one gets the strong style when asked. */
export function ProjectActions({ actions, locale, lead = false }: { actions: ProjectAction[]; locale: Locale; lead?: boolean }) {
  return actions.map((action, i) => (
    <a
      key={action.href}
      className={`button ${lead && i === 0 ? "button-signal" : "button-quiet"}`}
      href={action.href}
      target="_blank"
      rel="noopener"
    >
      {action.kind === "source" ? <GitHubMark /> : null}
      {action.kind === "sample" ? <FileSearch className="icon" aria-hidden="true" /> : null}
      {action.kind === "live" ? <ArrowUpRight className="icon icon-flip" aria-hidden="true" /> : null}
      {action.label[locale]}
      <span className="sr-only">
        {locale === "ar" ? "، " : ", "}
        {ui.case.newTab[locale]}
      </span>
    </a>
  ))
}
