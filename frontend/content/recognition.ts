import type { Loc } from "@/lib/i18n"

export interface Recognition {
  title: Loc
  /** Winning, presenting, participating and being accepted are different things. Say which one it was. */
  standing: Loc
  detail: Loc
  date: Loc
  slug?: string
  /** An event in content/events.ts. Its gallery opens from this entry. */
  event?: string
}

export const recognition: Recognition[] = [
  {
    title: { en: "MUNIVERSE 2026", ar: "MUNIVERSE 2026" },
    standing: { en: "Winning team", ar: "فريق فائز" },
    detail: {
      en: "Raqeeb was one of six winning teams, selected from 43 ideas by 120 students at five universities.",
      ar: "فاز فريق رقيب ضمن ستة فرق اختيرت من بين 43 فكرة قدّمها 120 طالبًا وطالبة من خمس جامعات.",
    },
    date: { en: "2026", ar: "2026" },
    slug: "raqeeb",
  },
  {
    title: { en: "INDIGO Festival 2026", ar: "ملتقى إندجو 2026" },
    standing: { en: "Project presenter", ar: "عارض مشروع رقيب" },
    detail: {
      en: "Presented Raqeeb in Ramallah, representing Birzeit University.",
      ar: "عرضت مشروع رقيب في رام الله ممثلًا جامعة بيرزيت.",
    },
    date: { en: "16 December 2026", ar: "16 كانون الأول 2026" },
    slug: "raqeeb",
    event: "indigo-2026",
  },
  {
    title: { en: "Saudi Media Innovation Bootcamp", ar: "معسكر الابتكار الإعلامي السعودي" },
    standing: { en: "Advanced past qualification", ar: "اجتياز المرحلة الأولى" },
    detail: {
      en: "SALEEM advanced past the initial stage among more than 300 teams. The final presentation is scheduled for February 2027 in Riyadh.",
      ar: "اجتاز سليم المرحلة الأولى بين أكثر من 300 فريق، ومن المقرر تقديم العرض النهائي في الرياض في شباط 2027.",
    },
    date: { en: "2026", ar: "2026" },
    slug: "saleem",
  },
  {
    title: { en: "Edu-cathon 2026", ar: "إديوكاثون 2026" },
    standing: { en: "Participant", ar: "مشارك" },
    detail: {
      en: "Built an immersive medical simulation prototype with my team at Birzeit University.",
      ar: "طوّرت مع فريقي في جامعة بيرزيت نموذجًا أوليًا لمحاكاة طبية بالواقع الافتراضي.",
    },
    date: { en: "2026", ar: "2026" },
    slug: "medsim-ai",
  },
  {
    title: { en: "ICPC 2026 Online Challenge 2, powered by Huawei", ar: "مسابقة ICPC 2026 Online Challenge 2 برعاية Huawei" },
    standing: { en: "Individual competitor", ar: "مشاركة فردية" },
    detail: {
      en: "A C++ solution to a multi-agent collaboration routing optimisation problem.",
      ar: "حل بلغة C++ لمسألة تحسين المسارات في نظام متعدد الوكلاء.",
    },
    date: { en: "December 2026", ar: "كانون الأول 2026" },
  },
  {
    title: { en: "Aspire Leaders Program", ar: "برنامج Aspire Leaders" },
    standing: { en: "Accepted participant", ar: "مشارك مقبول" },
    detail: { en: "Accepted into the program in October 2026.", ar: "حصلت على القبول في البرنامج في تشرين الأول 2026." },
    date: { en: "October 2026", ar: "تشرين الأول 2026" },
  },
  {
    title: { en: "PwC ElevateME", ar: "PwC ElevateME" },
    standing: { en: "Mentorship participant", ar: "مشارك في برنامج إرشاد مهني" },
    detail: { en: "Taking part in the mentorship program.", ar: "أشارك حاليًا في برنامج الإرشاد المهني." },
    date: { en: "2026", ar: "2026" },
  },
]
