"use client"

import { Maximize2 } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { Viewer, type ViewerItem, type ViewerText } from "./viewer"

/** Pictures on the page that open in the viewer. */
export function Gallery({ items, t, enlarge, rtl }: { items: ViewerItem[]; t: ViewerText; enlarge: string; rtl: boolean }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <>
      <div className="gallery" data-count={items.length}>
        {items.map((entry, i) => (
          <figure key={entry.src.src} data-frame={entry.frame}>
            <button type="button" className="shot" onClick={(e) => { e.currentTarget.focus({ preventScroll: true }); setOpen(i) }} aria-label={`${enlarge}: ${entry.caption}`}>
              <Image
                src={entry.src}
                alt={entry.alt}
                placeholder="blur"
                sizes={entry.frame === "phone" ? "(min-width: 768px) 300px, 60vw" : "(min-width: 1100px) 900px, 94vw"}
              />
              <span className="shot-zoom" aria-hidden="true">
                <Maximize2 className="icon" />
              </span>
            </button>
            <figcaption>{entry.caption}</figcaption>
          </figure>
        ))}
      </div>
      {open !== null && <Viewer items={items} start={open} t={t} rtl={rtl} onClose={() => setOpen(null)} />}
    </>
  )
}
