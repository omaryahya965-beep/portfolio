import type { Loc } from "@/lib/i18n"

export interface SkillGroup {
  title: Loc
  items: string[]
  /** Slugs of projects where this group was applied. */
  usedIn: string[]
}

/** Technologies used repeatedly to build and deploy the featured projects. */
export const coreSkills: SkillGroup[] = [
  {
    title: { en: "Frontend", ar: "تطوير الواجهات" },
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
    usedIn: ["raqeeb", "saleem", "school-management"],
  },
  {
    title: { en: "Backend", ar: "تطوير الأنظمة الخلفية" },
    items: ["Python", "Django", "Django REST Framework", "Node.js", "Express.js", "REST APIs"],
    usedIn: ["raqeeb", "school-management", "wasel"],
  },
  {
    title: { en: "Databases", ar: "قواعد البيانات" },
    items: ["PostgreSQL", "Supabase", "Prisma", "MySQL"],
    usedIn: ["raqeeb", "saleem", "school-management", "wasel"],
  },
  {
    title: { en: "AI integration", ar: "توظيف الذكاء الاصطناعي" },
    items: ["Gemini API", "OpenAI API", "Multimodal AI", "AI-assisted workflows", "n8n"],
    usedIn: ["saleem", "raqeeb", "medsim-ai"],
  },
  {
    title: { en: "Tools and deployment", ar: "الأدوات والنشر" },
    items: ["Git", "GitHub", "Linux", "Vercel", "Cloudinary"],
    usedIn: ["raqeeb", "saleem", "school-management"],
  },
]

/** Technologies used in one project or in university coursework. */
export const exploredSkills: SkillGroup[] = [
  {
    title: { en: "Mobile and immersive", ar: "تطبيقات الهاتف والواقع الافتراضي" },
    items: ["Flutter", "Unity", "C#", "OpenXR"],
    usedIn: ["wasel", "medsim-ai"],
  },
  {
    title: { en: "Programming and systems", ar: "لغات البرمجة والأنظمة" },
    items: ["Java", "C", "C++"],
    usedIn: [],
  },
  {
    title: { en: "Computer engineering", ar: "هندسة الحاسوب" },
    items: ["Verilog HDL", "ARM Assembly", "Computer Architecture", "Digital Logic", "CMOS Design"],
    usedIn: [],
  },
]
