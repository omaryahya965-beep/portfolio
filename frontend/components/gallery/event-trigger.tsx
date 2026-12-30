"use client"

import { Images } from "lucide-react"
import { useRef, useState, type ReactNode } from "react"
import { Viewer, type ViewerInfo, type ViewerItem, type ViewerText } from "./viewer"

interface Props {
  items: ViewerItem[]
  info: ViewerInfo
  t: ViewerText
  rtl: boolean
  label: string
  /** Server-rendered pictures. A click on them opens the gallery too, and keyboard visitors use the button. */
  children?: ReactNode
  /** Text between the pictures and the button. */
  body?: ReactNode
}

export function EventTrigger({ items, info, t, rtl, label, children, body }: Props) {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  // Safari does not focus a tapped button. The viewer gives the focus back to whatever has it now.
  const show = () => {
    button.current?.focus({ preventScroll: true })
    setOpen(true)
  }
  return (
    <>
      {children && <div className="event-pictures" onClick={show}>{children}</div>}
      {body}
      <button ref={button} type="button" className="button button-quiet event-open" onClick={show}>
        <Images className="icon" aria-hidden="true" />
        {label}
        <span className="sr-only">: {info.title}</span>
      </button>
      {open && <Viewer items={items} start={0} info={info} t={t} rtl={rtl} onClose={() => setOpen(false)} />}
    </>
  )
}
