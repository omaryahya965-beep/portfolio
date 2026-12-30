"use client"

import { Maximize2 } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { Viewer, type ViewerItem, type ViewerText } from "./viewer"

export interface WalkthroughStep {
  title: string
  body: string
  media?: ViewerItem
}

/** Numbered steps. Their pictures open in the viewer. */
export function Walkthrough({ steps, t, enlarge, rtl }: { steps: WalkthroughStep[]; t: ViewerText; enlarge: string; rtl: boolean }) {
  const [open, setOpen] = useState<number | null>(null)
  const items = steps.flatMap((step) => (step.media ? [step.media] : []))
  return (
    <>
      <ol className="walkthrough">
        {steps.map((step) => (
          <li key={step.title}>
            {step.media && (
              <button type="button" className="shot" onClick={(e) => { e.currentTarget.focus({ preventScroll: true }); setOpen(items.indexOf(step.media!)) }} aria-label={`${enlarge}: ${step.title}`}>
                <Image src={step.media.src} alt={step.media.alt} placeholder="blur" sizes="(min-width: 768px) 460px, 94vw" />
                <span className="shot-zoom" aria-hidden="true">
                  <Maximize2 className="icon" />
                </span>
              </button>
            )}
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
      {open !== null && <Viewer items={items} start={open} t={t} rtl={rtl} onClose={() => setOpen(null)} />}
    </>
  )
}
