import type { Loc } from "@/lib/i18n"

export interface Experience {
  role: Loc
  project: Loc
  /** Says plainly whether this was a program, a team, independent or academic work. */
  setting: Loc
  period: string
  /** One line for the home page. */
  summary: Loc
  points: Loc<string[]>
  slug: string
}

export const experience: Experience[] = [
  {
    role: { en: "Full-Stack Developer", ar: "مطوّر تطبيقات ويب متكاملة" },
    project: { en: "Raqeeb", ar: "رقيب" },
    setting: { en: "MUNIVERSE program, team of three", ar: "برنامج MUNIVERSE، فريق من ثلاثة" },
    period: "2026",
    summary: {
      en: "Turned the municipal audit follow-up process into a ten-stage workflow, and built the interface and the API behind it.",
      ar: "حوّلت إجراءات متابعة التدقيق في البلديات إلى مسار من عشر مراحل، وطوّرت الواجهة والخادم اللذين يقوم عليهما.",
    },
    points: {
      en: [
        "Turned the audit follow-up process, shaped with municipal stakeholders, into a ten-stage workflow across four roles.",
        "Built the Next.js interface and the Django REST API: approvals, action plans, evidence uploads, verification and closure.",
        "Added an append-only audit trail and automated browser tests, and presented the project at INDIGO Festival.",
      ],
      ar: [
        "حوّلت إجراءات متابعة التدقيق، بالاستفادة من آراء المعنيين في البلدية، إلى مسار من عشر مراحل وأربعة أدوار.",
        "طوّرت الواجهة باستخدام Next.js والخادم باستخدام Django REST Framework، بما يشمل الموافقات وخطط العمل ورفع الأدلة والتحقق والإغلاق.",
        "أضفت سجلًّا دائمًا لا يقبل التعديل واختبارات آلية عبر المتصفح، وعرضت المشروع في ملتقى إندجو.",
      ],
    },
    slug: "raqeeb",
  },
  {
    role: { en: "Software Developer", ar: "مطوّر برمجيات" },
    project: { en: "SALEEM", ar: "سليم" },
    setting: { en: "Saudi Media Innovation Bootcamp, team project", ar: "معسكر الابتكار الإعلامي السعودي، مشروع فريق" },
    period: "2026",
    summary: {
      en: "Worked on ad analysis across video, image and text, the fallback chain between AI providers, and the review dashboards.",
      ar: "عملت على تحليل الإعلانات المرئية والمصوّرة والنصية، وآلية الانتقال بين مزوّدي الذكاء الاصطناعي، ولوحات المراجعة.",
    },
    points: {
      en: [
        "Worked on the analysis flow for video, image and text ads, and on the chain that starts with Gemini and falls back to OpenAI.",
        "Developed review queues, role-based dashboards and shareable reports.",
        "Cut the simulated time to a finished video report by about half, with the benchmark committed to the repository.",
      ],
      ar: [
        "عملت على مسار تحليل إعلانات الفيديو والصور والنصوص، وعلى آلية تبدأ بنموذج Gemini وتنتقل إلى OpenAI عند تعذّر الرد.",
        "طوّرت قوائم المراجعة، ولوحات تحكم تختلف باختلاف دور المستخدم، وتقارير قابلة للمشاركة.",
        "خفّضت زمن إصدار تقرير الفيديو إلى النصف تقريبًا وفق قياس محاكى، موثّق في مستودع المشروع.",
      ],
    },
    slug: "saleem",
  },
  {
    role: { en: "Full-Stack Developer", ar: "مطوّر تطبيقات ويب متكاملة" },
    project: { en: "School Management System", ar: "نظام إدارة المدرسة" },
    setting: { en: "Personal project", ar: "مشروع شخصي" },
    period: "2026",
    summary: {
      en: "Developed a bilingual public site with separate dashboards for administrators and teachers, and the data model behind them.",
      ar: "طوّرت موقعًا عامًا ثنائي اللغة، ولوحتي تحكم منفصلتين للإدارة والمعلمين، ونموذج البيانات الذي تعتمد عليه.",
    },
    points: {
      en: [
        "Developed a bilingual public site and separate dashboards for administrators and teachers, and deployed both.",
        "Modelled classes, students, grades, attendance and schedules in PostgreSQL with Prisma.",
        "Implemented JWT authentication with refresh tokens and signed QR access.",
      ],
      ar: [
        "طوّرت موقعًا عامًا ثنائي اللغة، ولوحتي تحكم منفصلتين للإدارة والمعلمين، ونشرتها على الإنترنت.",
        "صمّمت قاعدة بيانات PostgreSQL للصفوف والطلبة والعلامات والحضور والجداول باستخدام Prisma.",
        "طوّرت نظام تسجيل الدخول باستخدام JWT ورموز التجديد، والوصول عبر رموز QR موقّعة.",
      ],
    },
    slug: "school-management",
  },
  {
    role: { en: "Unity Developer", ar: "مطوّر Unity" },
    project: { en: "MedSim AI", ar: "MedSim AI" },
    setting: { en: "Birzeit University Edu-cathon, team project", ar: "إديوكاثون جامعة بيرزيت، مشروع فريق" },
    period: "2026",
    summary: {
      en: "Worked on instrument interaction, the assessment flow and session feedback in a virtual examination room.",
      ar: "عملت على التفاعل مع الأدوات الطبية وآلية التقييم والملاحظات الختامية داخل غرفة فحص افتراضية.",
    },
    points: {
      en: [
        "Co-developed a medical training simulation in Unity and C# with a patient who answers in Arabic or English.",
        "Worked on instrument interaction, the assessment flow and the feedback at the end of a session.",
      ],
      ar: [
        "شاركت في تطوير محاكاة للتدريب الطبي باستخدام Unity وC#، يتحدث فيها المريض بالعربية أو الإنجليزية.",
        "عملت على التفاعل مع الأدوات الطبية، وآلية التقييم، والملاحظات المقدمة في نهاية الجلسة.",
      ],
    },
    slug: "medsim-ai",
  },
]

export const training: { title: Loc; org: Loc; detail: Loc }[] = [
  {
    title: { en: "Human-Centered Design training", ar: "دورة التصميم المتمحور حول الإنسان" },
    org: { en: "Birzeit University, August 2026", ar: "جامعة بيرزيت، آب 2026" },
    detail: {
      en: "24 hours covering problem discovery, ideation, prototyping and testing.",
      ar: "24 ساعة تدريبية شملت فهم المشكلة وتوليد الأفكار وإعداد النماذج الأولية واختبارها.",
    },
  },
  {
    title: { en: "Node.js Backend Training Program", ar: "برنامج تدريبي في تطوير الأنظمة الخلفية باستخدام Node.js" },
    org: { en: "The Hope International", ar: "The Hope International" },
    detail: {
      en: "Backend applications with Node.js, Express.js, REST APIs and PostgreSQL.",
      ar: "تطوير أنظمة خلفية باستخدام Node.js وExpress.js وREST APIs وPostgreSQL.",
    },
  },
  {
    title: { en: "English Language Scholarship", ar: "منحة اللغة الإنجليزية" },
    org: { en: "AMIDEAST", ar: "أمديست" },
    detail: { en: "Completed the scholarship program.", ar: "أكملت برنامج المنحة." },
  },
]
