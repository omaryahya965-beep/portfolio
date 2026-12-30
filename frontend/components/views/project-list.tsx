"use client"

import { useState, type ReactNode } from "react"

export interface ListEntry {
  key: string
  tags: string[]
  group: "featured" | "archive"
  node: ReactNode
}

/** Server-rendered rows with a small client filter. Without JavaScript every row stays visible. */
export function ProjectList({
  entries,
  filters,
  t,
}: {
  entries: ListEntry[]
  filters: { key: string; label: string }[]
  t: { filter: string; shown: string; archive: string }
}) {
  const [filter, setFilter] = useState("all")
  const visible = entries.filter((e) => filter === "all" || e.tags.includes(filter))
  const featured = visible.filter((e) => e.group === "featured")
  const archive = visible.filter((e) => e.group === "archive")

  return (
    <>
      <div className="chips" role="group" aria-label={t.filter}>
        {filters.map((f) => (
          <button key={f.key} type="button" className="chip" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
            {f.label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{`${t.shown}: ${visible.length}`}</p>
      {featured.length > 0 && <ul className="work-index">{featured.map((e) => <li key={e.key}>{e.node}</li>)}</ul>}
      {archive.length > 0 && (
        <section className="archive" aria-labelledby="archive-title">
          <h2 id="archive-title">{t.archive}</h2>
          <ul className="archive-list">{archive.map((e) => <li key={e.key}>{e.node}</li>)}</ul>
        </section>
      )}
    </>
  )
}
