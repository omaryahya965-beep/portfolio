import type { StaticImageData } from "next/image"
import type { Loc } from "@/lib/i18n"
import type { Media } from "./types"
import boothDiscussion from "@/public/images/events/indigo-2026/booth-discussion.webp"
import boothGroup from "@/public/images/events/indigo-2026/booth-group.webp"
import boothLaptops from "@/public/images/events/indigo-2026/booth-laptops.webp"
import boothPortrait from "@/public/images/events/indigo-2026/booth-portrait.webp"
import festivalScreen from "@/public/images/events/indigo-2026/festival-screen.webp"
import innovationCubes from "@/public/images/events/indigo-2026/innovation-cubes.webp"

interface PhotoText {
  id: string
  alt: Loc
  caption: Loc
}

/**
 * A photo is either approved, with an imported file, or pending. A pending photo names a file in the private folder
 * outside this app, so it cannot reach a build. See docs/ASSETS.md for how to approve one.
 * Pictures of other people stay pending until everyone in them has agreed.
 */
export type EventPhoto = PhotoText &
  ({ status: "approved"; src: StaticImageData } | { status: "pending"; file: string; reason: string })

export type EventKind = "festival" | "competition" | "hackathon" | "conference" | "award" | "bootcamp" | "certificate"

export interface PortfolioEvent {
  slug: string
  kind: EventKind
  name: Loc
  fullName?: Loc
  date: Loc
  location: Loc
  roles: Loc<string[]>
  description: Loc
  /** In display order. The first approved photo is the cover. */
  photos: EventPhoto[]
}

export const events: PortfolioEvent[] = [
  {
    slug: "indigo-2026",
    kind: "festival",
    name: { en: "INDIGO Festival 2026", ar: "ملتقى إندجو 2026" },
    fullName: { en: "Inclusive Digital Governance Festival 2026", ar: "Inclusive Digital Governance Festival 2026" },
    date: { en: "December 16, 2026", ar: "16 كانون الأول 2026" },
    location: { en: "Ramallah, Palestine", ar: "رام الله، فلسطين" },
    roles: {
      en: ["Raqeeb project presenter", "Birzeit University representative"],
      ar: ["عارض مشروع رقيب", "ممثل جامعة بيرزيت"],
    },
    description: {
      en: "I represented Birzeit University at INDIGO Festival 2026 in Ramallah, where I presented Raqeeb and exchanged ideas with representatives from municipalities, public institutions, and the private sector about digital transformation and municipal governance.",
      ar: "مثّلت جامعة بيرزيت في ملتقى إندجو 2026 في رام الله، حيث عرضت مشروع رقيب وتبادلت الأفكار والخبرات مع ممثلين عن البلديات والمؤسسات الحكومية والقطاع الخاص حول التحول الرقمي وتطوير العمل البلدي.",
    },
    photos: [
      {
        id: "discussion",
        status: "approved",
        src: boothDiscussion,
        alt: {
          en: "Omar in a brown hoodie explaining the project to attendees at the MUNIVERSE booth",
          ar: "عمر يشرح المشروع لمشاركين في جناح MUNIVERSE",
        },
        caption: {
          en: "Presenting Raqeeb and discussing municipal digital transformation challenges with attendees at INDIGO Festival 2026.",
          ar: "عرض مشروع رقيب ومناقشة تحديات التحول الرقمي في العمل البلدي مع المشاركين في ملتقى إندجو 2026.",
        },
      },
      {
        id: "group",
        status: "approved",
        src: boothGroup,
        alt: {
          en: "Six people standing together at the MUNIVERSE exhibition booth",
          ar: "ستة أشخاص يقفون معًا في جناح MUNIVERSE",
        },
        caption: { en: "At the MUNIVERSE booth during INDIGO Festival 2026.", ar: "في جناح MUNIVERSE خلال ملتقى إندجو 2026." },
      },
      {
        id: "screen",
        status: "approved",
        src: festivalScreen,
        alt: {
          en: "Large presentation screen reading INDIGO Festival in English and Arabic, From Citizens Voices to Digital Impact",
          ar: "شاشة عرض كبيرة عليها اسم ملتقى إندجو بالعربية والإنجليزية",
        },
        caption: { en: "The festival’s presentation screen.", ar: "شاشة العرض في الملتقى." },
      },
      {
        id: "laptops",
        status: "approved",
        src: boothLaptops,
        alt: {
          en: "Omar leaning over two laptops at the MUNIVERSE booth, in front of the INDIGO Festival backdrop",
          ar: "عمر أمام حاسوبين محمولين في جناح MUNIVERSE، وخلفه لوحة ملتقى إندجو",
        },
        caption: { en: "At the MUNIVERSE exhibition booth.", ar: "في جناح MUNIVERSE." },
      },
      {
        id: "portrait",
        status: "approved",
        src: boothPortrait,
        alt: {
          en: "Omar standing at the booth in a brown hoodie with an orange festival lanyard",
          ar: "عمر واقفًا في الجناح بسترة بنية وشريط الملتقى البرتقالي",
        },
        caption: { en: "At the festival as presenter of the Raqeeb project.", ar: "خلال مشاركتي في الملتقى عارضًا لمشروع رقيب." },
      },
      {
        id: "cubes",
        status: "approved",
        src: innovationCubes,
        alt: {
          en: "Three stacked cubes labelled Implementation, Ideation and Inspiration",
          ar: "ثلاثة مكعبات كُتب عليها: التنفيذ، وتوليد الأفكار، والإلهام",
        },
        caption: { en: "Inspiration, ideation, implementation: the festival’s innovation cubes.", ar: "الإلهام وتوليد الأفكار والتنفيذ: مكعبات الابتكار في الملتقى." },
      },
    ],
  },
]

export const getEvent = (slug: string) => events.find((e) => e.slug === slug)

/** Only approved photos ever leave this file as pictures. */
export const publishedPhotos = (event: PortfolioEvent): (Media & { id: string })[] =>
  event.photos.flatMap((p) => (p.status === "approved" ? [{ id: p.id, src: p.src, alt: p.alt, caption: p.caption, frame: "photo" as const }] : []))

export function publishedPhoto(slug: string, id: string) {
  const event = getEvent(slug)
  return event && publishedPhotos(event).find((p) => p.id === id)
}
