import type { Loc } from "@/lib/i18n"

/** A sentence made of plain text and linked phrases. */
export type Phrase = { text: Loc; slug?: string }

/** The credibility statement under the hero. Every claim links to its evidence. */
export const evidence: Phrase[][] = [
  [
    { text: { en: "Raqeeb", ar: "رقيب" }, slug: "raqeeb" },
    {
      text: {
        en: " won a place among six teams at MUNIVERSE 2026, out of 43 ideas from five universities.",
        ar: " أحد المشاريع الستة الفائزة في MUNIVERSE 2026، من بين 43 فكرة قدّمتها فرق من خمس جامعات.",
      },
    },
  ],
  [
    { text: { en: "SALEEM", ar: "سليم" }, slug: "saleem" },
    {
      text: {
        en: " moved past qualification among more than 300 teams at the Saudi Media Innovation Bootcamp.",
        ar: " اجتاز المرحلة الأولى من معسكر الابتكار الإعلامي السعودي، بين أكثر من 300 فريق.",
      },
    },
  ],
  [
    {
      text: {
        en: "I represented Birzeit University at INDIGO Festival 2026, where I presented Raqeeb.",
        ar: "ومثّلت جامعة بيرزيت في ملتقى إندجو 2026، حيث عرضت مشروع رقيب.",
      },
    },
  ],
]

export const principles: { title: Loc; intro: Loc; items: { title: Loc; body: Loc; slug: string }[] } = {
  title: { en: "Rules I keep coming back to", ar: "مبادئ أعود إليها في كل مشروع" },
  intro: {
    en: "Different products, the same three decisions.",
    ar: "منتجات مختلفة، والقرارات الثلاثة نفسها.",
  },
  items: [
    {
      title: { en: "One place decides who acts next", ar: "مصدر واحد يحدد صاحب الخطوة التالية" },
      body: {
        en: "In Raqeeb one module works out the stage, the owner and the deadline, and every screen asks it.",
        ar: "في رقيب، تحدد وحدة برمجية واحدة المرحلة والمسؤول والموعد النهائي، وتعتمد عليها جميع الشاشات.",
      },
      slug: "raqeeb",
    },
    {
      title: { en: "An honest failure beats a made-up answer", ar: "الاعتراف بالفشل أفضل من نتيجة مختلقة" },
      body: {
        en: "When every AI provider fails, SALEEM says so and offers a retry.",
        ar: "إذا تعذّر الرد من جميع مزوّدي الذكاء الاصطناعي، يوضح سليم ذلك للمستخدم ويتيح له إعادة المحاولة.",
      },
      slug: "saleem",
    },
    {
      title: { en: "The server draws the boundary", ar: "الصلاحيات يقررها الخادم" },
      body: {
        en: "In Wasel the backend decides who is inside a line’s area and who may see a location.",
        ar: "في واصل، يحدد الخادم من يقع داخل منطقة الخط، ومن يحق له الاطلاع على موقع الراكب.",
      },
      slug: "wasel",
    },
  ],
}

/** Short lines used on the home page panels. */
export const panels: Record<string, Loc> = {
  raqeeb: {
    en: "Ten stages from audit report to verified closure. The platform always knows whose turn it is.",
    ar: "عشر مراحل من تقرير التدقيق حتى الإغلاق بعد التحقق، وفي كل لحظة تعرف المنصة صاحب الخطوة التالية.",
  },
}
