"use client"

import { ArrowLeft, ArrowRight, Expand, Shrink, X, ZoomIn, ZoomOut } from "lucide-react"
import Image, { type StaticImageData } from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"

export interface ViewerItem {
  src: StaticImageData
  alt: string
  caption: string
  frame: "desktop" | "phone" | "photo"
}
export type ViewerText = Record<
  "label" | "close" | "next" | "previous" | "zoomIn" | "zoomOut" | "enterFull" | "exitFull" | "show" | "missing",
  string
>
/** Shown beside the pictures of an event. */
export interface ViewerInfo {
  title: string
  subtitle?: string
  facts: { term: string; value: string }[]
  description: string
}

interface Props {
  items: ViewerItem[]
  start: number
  t: ViewerText
  rtl: boolean
  info?: ViewerInfo
  onClose: () => void
}

/**
 * One full-screen viewer for project screenshots and event photos. It is a native dialog, so the browser keeps the focus inside,
 * closes on Escape and gives the focus back. It exists only while open: no picture is requested before that.
 */
export function Viewer({ items, start, t, rtl, info, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const thumbs = useRef<HTMLUListElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const [index, setIndex] = useState(start)
  const [zoom, setZoom] = useState(false)
  const [full, setFull] = useState<boolean | null>(null)
  const [missing, setMissing] = useState<number[]>([])
  const item = items[index]
  const many = items.length > 1

  useEffect(() => {
    const box = dialog.current!
    // The buttons that open the viewer take the focus first, also in Safari.
    const opener = document.activeElement as HTMLElement | null
    box.showModal()
    document.documentElement.classList.add("menu-open")
    setFull(document.fullscreenEnabled ? false : null)
    const onFull = () => setFull((now) => (now === null ? null : document.fullscreenElement !== null))
    document.addEventListener("fullscreenchange", onFull)
    return () => {
      document.removeEventListener("fullscreenchange", onFull)
      document.documentElement.classList.remove("menu-open")
      if (document.fullscreenElement) void document.exitFullscreen()
      opener?.focus()
    }
  }, [])

  const go = useCallback((to: number) => {
    setIndex((to + items.length) % items.length)
    setZoom(false)
  }, [items.length])

  useEffect(() => {
    thumbs.current?.children[index]?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [index])

  const onKeyDown = (event: React.KeyboardEvent) => {
    // While zoomed, the arrow keys scroll the picture.
    if (zoom || !many) return
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[event.key]
    if (step) go(index + step)
    else if (event.key === "Home") go(0)
    else if (event.key === "End") go(items.length - 1)
    else return
    event.preventDefault()
  }
  const onTouchEnd = (event: React.TouchEvent) => {
    const from = touch.current
    touch.current = null
    if (!from || zoom || !many) return
    const x = event.changedTouches[0].clientX - from.x
    const y = event.changedTouches[0].clientY - from.y
    if (Math.abs(x) < 48 || Math.abs(x) < Math.abs(y) * 1.4) return
    go(index + (x < 0 === !rtl ? 1 : -1))
  }
  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else frame.current?.requestFullscreen().catch(() => setFull(null))
  }
  const [Back, Forward] = rtl ? [ArrowRight, ArrowLeft] : [ArrowLeft, ArrowRight]
  const broken = missing.includes(index)

  return (
    <dialog ref={dialog} className="viewer" aria-label={info?.title ?? t.label} onClose={onClose} onKeyDown={onKeyDown}>
      <div ref={frame} className="viewer-frame" data-info={info ? "" : undefined} data-frame={item.frame}>
        <div className="viewer-bar">
          <p className="viewer-count" aria-live="polite">
            <bdi>{index + 1} / {items.length}</bdi>
            <span className="sr-only">: {item.caption}</span>
          </p>
          {!broken && (
            <button type="button" className="tool" onClick={() => setZoom(!zoom)} aria-label={zoom ? t.zoomOut : t.zoomIn}>
              {zoom ? <ZoomOut className="icon" aria-hidden="true" /> : <ZoomIn className="icon" aria-hidden="true" />}
            </button>
          )}
          {full !== null && (
            <button type="button" className="tool" onClick={toggleFull} aria-label={full ? t.exitFull : t.enterFull}>
              {full ? <Shrink className="icon" aria-hidden="true" /> : <Expand className="icon" aria-hidden="true" />}
            </button>
          )}
          <button type="button" className="tool" onClick={() => dialog.current?.close()} aria-label={t.close}>
            <X className="icon" aria-hidden="true" />
          </button>
        </div>

        <div className="viewer-main">
          <div
            className="viewer-stage"
            data-zoom={zoom || undefined}
            tabIndex={zoom ? 0 : undefined}
            role={zoom ? "region" : undefined}
            aria-label={zoom ? item.alt : undefined}
            onTouchStart={(e) => (touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null)}
            onTouchEnd={onTouchEnd}
          >
            {broken ? (
              <p className="viewer-missing">{t.missing}</p>
            ) : (
              <Image
                key={item.src.src}
                src={item.src}
                alt={item.alt}
                sizes={zoom ? `${item.src.width}px` : "(min-width: 1000px) 75vw, 100vw"}
                quality={80}
                draggable={false}
                onClick={() => setZoom(!zoom)}
                onError={() => setMissing((now) => [...now, index])}
              />
            )}
          </div>
          {many && !zoom && (
            <>
              <button type="button" className="viewer-step" data-to="previous" onClick={() => go(index - 1)} aria-label={t.previous}>
                <Back className="icon" aria-hidden="true" />
              </button>
              <button type="button" className="viewer-step" data-to="next" onClick={() => go(index + 1)} aria-label={t.next}>
                <Forward className="icon" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="viewer-side">
          <p className="viewer-caption">{item.caption}</p>
          {many && (
            <ul className="viewer-thumbs" ref={thumbs}>
              {items.map((entry, i) => (
                <li key={entry.src.src}>
                  <button type="button" onClick={() => go(i)} aria-label={`${t.show} ${i + 1}: ${entry.caption}`} aria-current={i === index || undefined}>
                    <Image src={entry.src} alt="" sizes="80px" />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {info && (
            <div className="viewer-info">
              <h2>{info.title}</h2>
              {info.subtitle && <p className="viewer-subtitle">{info.subtitle}</p>}
              <dl>
                {info.facts.map((fact) => (
                  <div key={fact.term}>
                    <dt>{fact.term}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <p>{info.description}</p>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}
