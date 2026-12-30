import type { Loc } from "@/lib/i18n"

/** Titles and descriptions of the pages that are not case studies. */
export const pages: Record<"projects" | "about" | "contact", { title: Loc; description: Loc }> = {
  projects: {
    title: { en: "Work | Omar Yahya", ar: "مشاريعي | عمر يحيى" },
    description: {
      en: "Case studies of Raqeeb, SALEEM, a school management system, MedSim AI and Wasel, plus computer engineering coursework by Omar Yahya.",
      ar: "تفاصيل مشاريع عمر يحيى: رقيب، وسليم، ونظام إدارة المدرسة، وMedSim AI، وواصل، إضافة إلى مشاريعه الجامعية في هندسة الحاسوب.",
    },
  },
  about: {
    title: { en: "About Omar Yahya | Full-Stack Developer in Ramallah", ar: "من أنا | عمر يحيى، مطوّر تطبيقات ويب متكاملة في رام الله" },
    description: {
      en: "Omar Yahya is a fourth-year Computer Engineering student at Birzeit University who builds full-stack web applications. Background, skills and education.",
      ar: "عمر يحيى طالب هندسة حاسوب في السنة الرابعة بجامعة بيرزيت، يطوّر تطبيقات ويب متكاملة. تعرّف إلى مهاراته ودراسته وطريقة عمله.",
    },
  },
  contact: {
    title: { en: "Contact Omar Yahya", ar: "تواصل مع عمر يحيى" },
    description: {
      en: "Contact Omar Yahya about internships, junior engineering roles, freelance work or collaboration. Based in Ramallah, Palestine.",
      ar: "تواصل مع عمر يحيى بشأن فرص التدريب والعمل في تطوير البرمجيات، أو للتعاون في مشروع. يقيم في رام الله، فلسطين.",
    },
  },
}
