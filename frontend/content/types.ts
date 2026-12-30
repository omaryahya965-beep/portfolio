import type { StaticImageData } from "next/image"
import type { Loc } from "@/lib/i18n"

export type Frame = "desktop" | "phone" | "photo"

export interface Media {
  src: StaticImageData
  alt: Loc
  caption: Loc
  frame: Frame
}

export interface TitledText {
  title: Loc
  body: Loc
}

export interface Stage extends TitledText {
  /** Role keys that act in this stage. The first one is the main owner. */
  roles: string[]
  outcome: Loc
}

export interface Bar {
  label: Loc
  before: number
  after: number
}

/** Building blocks of a case study. Every project picks the blocks its story needs. */
export type Block =
  | { type: "prose"; body: Loc<string[]> }
  | { type: "list"; items: Loc<string[]> }
  | { type: "decisions"; items: TitledText[] }
  | { type: "pipeline"; steps: TitledText[] }
  | { type: "workflow"; roles: { key: string; name: Loc }[]; stages: Stage[] }
  | { type: "gallery"; items: Media[] }
  | { type: "layers"; caption: Loc; layers: { name: Loc; nodes: string[] | Loc<string[]>; link?: Loc }[] }
  | { type: "bars"; caption: Loc; unit: Loc; note: Loc; rows: Bar[] }
  | { type: "results"; rows: { value: Loc; label: Loc }[]; note: Loc }
  | { type: "table"; caption: Loc; head: Loc<string[]>; rows: Loc<string[]>[] }
  | { type: "walkthrough"; steps: (TitledText & { media?: Media })[] }
  /** Real recordings only. One item fills the width, several share a row. */
  | { type: "clips"; items: Clip[]; note: Loc }
  /** One photo of an event. Nothing is shown while it waits for consent. */
  | { type: "photo"; event: string; id: string }
  /** The event's gallery. */
  | { type: "event"; event: string; pictures: string[] }
  | { type: "route" }

export interface Clip {
  src: string
  poster: StaticImageData
  title: Loc
  /** WebVTT files in public/videos, needed as soon as a recording has speech. */
  captions?: Loc
}

export interface Section {
  id: string
  title: Loc
  blocks: Block[]
}

export type ProjectAction = {
  kind: "live" | "source" | "sample"
  href: string
  label: Loc
}

export interface Project {
  slug: string
  /** Theme class suffix used for the project's own colours (see styles/tokens.css). */
  tone: string
  name: Loc
  /** Used where space is short, such as the stations on the first screen. */
  shortName?: Loc
  /** Name in the other script, shown beside the main one. */
  altName?: Loc
  category: Loc
  tags: ProjectTag[]
  year: string
  /** One sentence: what it is and who it is for. */
  summary: Loc
  /** Honest maturity label, always shown next to the project. */
  status: Loc
  /** A verified result, shown beside the title. It links to the section with the evidence. */
  award?: { text: Loc; section: string }
  setting: Loc
  team: Loc
  role: Loc
  /** Three or four lines a recruiter can read in ten seconds. */
  brief: Loc<string[]>
  stack: string[]
  actions: ProjectAction[]
  cover: Media
  sections: Section[]
}

export type ProjectTag = "full-stack" | "ai" | "mobile" | "vr" | "systems" | "hardware"

export interface ArchiveProject {
  name: Loc
  summary: Loc
  tags: ProjectTag[]
  tech: (string | Loc)[]
  href?: string
}
