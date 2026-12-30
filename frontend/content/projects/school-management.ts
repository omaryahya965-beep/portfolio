import type { Project } from "../types"
import homeEn from "@/public/images/projects/school/home-en.webp"
import homeAr from "@/public/images/projects/school/home-ar.webp"
import signIn from "@/public/images/projects/school/sign-in.webp"
import mobile from "@/public/images/projects/school/mobile.webp"

export const school: Project = {
  slug: "school-management",
  tone: "school",
  name: { en: "School Management System", ar: "نظام إدارة المدرسة" },
  shortName: { en: "School system", ar: "نظام المدرسة" },
  category: { en: "Education technology, full-stack", ar: "تقنيات التعليم، تطوير متكامل" },
  tags: ["full-stack"],
  year: "2026",
  summary: {
    en: "A bilingual platform designed for Kafr Aqab School: a public site for families, and separate workspaces for administrators and teachers.",
    ar: "منصة ثنائية اللغة صُمّمت لمدرسة كفر عقب، تجمع بين موقع عام للأهالي ولوحتي تحكم منفصلتين للإدارة والمعلمين.",
  },
  status: { en: "Deployed application", ar: "تطبيق منشور على الإنترنت" },
  setting: { en: "Personal project", ar: "مشروع شخصي" },
  team: { en: "Omar Yahya", ar: "عمر يحيى" },
  role: { en: "Full-stack developer", ar: "مطوّر تطبيقات ويب متكاملة" },
  brief: {
    en: [
      "I worked across the stack: data model, API, access control, interface and deployment.",
      "Three kinds of visitor: the public, teachers and administrators, each with their own view.",
      "Arabic and English throughout, including the reading direction.",
    ],
    ar: [
      "شمل عملي طبقات النظام كلها: نموذج البيانات والخادم والصلاحيات والواجهة والنشر.",
      "ثلاث فئات من المستخدمين: الزوار والمعلمون والإدارة، ولكل فئة واجهتها.",
      "جميع الصفحات متاحة بالعربية والإنجليزية، مع مراعاة اتجاه القراءة.",
    ],
  },
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "Prisma", "PostgreSQL", "Neon", "JWT", "Vercel"],
  actions: [
    { kind: "live", href: "https://kafraqab-school.vercel.app", label: { en: "Visit the site", ar: "زيارة الموقع" } },
    { kind: "source", href: "https://github.com/omaryahya965-beep/School_Test", label: { en: "View source", ar: "الشيفرة المصدرية" } },
  ],
  cover: {
    src: homeEn,
    alt: { en: "English homepage of the Kafr Aqab school platform with links to explore the school or sign in", ar: "الصفحة الرئيسية لمنصة مدرسة كفر عقب بالإنجليزية، وفيها رابطان لاستكشاف المدرسة وتسجيل الدخول" },
    caption: { en: "The public homepage in English.", ar: "الصفحة العامة بالإنجليزية." },
    frame: "desktop",
  },
  sections: [
    {
      id: "scope",
      title: { en: "One school, three audiences", ar: "مدرسة واحدة وثلاث فئات من المستخدمين" },
      blocks: [
        {
          type: "prose",
          body: {
            en: [
              "Families want a timetable and a study file without creating an account. Teachers want to enter grades and attendance for their own classes. Administrators need the whole picture. Serving all three from one codebase was the design problem.",
            ],
            ar: [
              "يبحث الأهالي عن الجدول الدراسي والملفات التعليمية دون إنشاء حساب، ويحتاج المعلمون إلى إدخال العلامات والحضور لصفوفهم، وتحتاج الإدارة إلى الصورة الكاملة. وكان التحدي أن يلبّي نظام واحد احتياجات الجميع.",
            ],
          },
        },
        {
          type: "table",
          caption: { en: "Who can do what", ar: "صلاحيات كل فئة" },
          head: { en: ["Audience", "Access", "Main tasks"], ar: ["الفئة", "طريقة الوصول", "المهام الرئيسية"] },
          rows: [
            { en: ["Public", "No account", "Browse classes, weekly schedules and study files"], ar: ["الزوار", "دون حساب", "تصفح الصفوف والجداول الأسبوعية والملفات التعليمية"] },
            { en: ["Teachers", "Signed in", "Enter grades and attendance, upload subject files"], ar: ["المعلمون", "تسجيل دخول", "إدخال العلامات والحضور ورفع ملفات المواد"] },
            { en: ["Administrators", "Signed in", "Manage classes, teachers, students and schedules, and see analytics"], ar: ["الإدارة", "تسجيل دخول", "إدارة الصفوف والمعلمين والطلبة والجداول ومتابعة التحليلات"] },
          ],
        },
      ],
    },
    {
      id: "product",
      title: { en: "The public side", ar: "الموقع المتاح للجميع" },
      blocks: [
        {
          type: "gallery",
          items: [
            { src: homeAr, alt: { en: "Arabic homepage of the school platform, laid out right to left", ar: "الصفحة الرئيسية بالعربية من اليمين إلى اليسار" }, caption: { en: "The same page in Arabic, mirrored properly.", ar: "الصفحة نفسها بالعربية، بتخطيط من اليمين إلى اليسار." }, frame: "desktop" },
            { src: signIn, alt: { en: "Sign-in page for administrators and teachers", ar: "صفحة تسجيل دخول الإدارة والمعلمين" }, caption: { en: "Sign-in for administrators and teachers.", ar: "تسجيل دخول الإدارة والمعلمين." }, frame: "desktop" },
            { src: mobile, alt: { en: "The Arabic homepage on a phone", ar: "الصفحة الرئيسية بالعربية على الهاتف" }, caption: { en: "On a phone.", ar: "على الهاتف." }, frame: "phone" },
          ],
        },
        {
          type: "prose",
          body: {
            en: ["The dashboards hold student data, so they are described here and not pictured."],
            ar: ["تحتوي لوحات التحكم على بيانات الطلبة، لذلك أكتفي بوصفها هنا دون عرض صور لها."],
          },
        },
      ],
    },
    {
      id: "data",
      title: { en: "The data model", ar: "نموذج البيانات" },
      blocks: [
        {
          type: "table",
          caption: { en: "Main relationships in the Prisma schema", ar: "العلاقات الرئيسية في مخطط Prisma" },
          head: { en: ["Record", "Belongs to", "If the parent is deleted"], ar: ["السجل", "مرتبط بـ", "عند حذف ما يرتبط به"] },
          rows: [
            { en: ["Student", "Class", "Removed with the class"], ar: ["الطالب", "الصف", "يُحذف مع الصف"] },
            { en: ["Grade", "Student, and the teacher who entered it", "Removed with the student, kept if the teacher leaves"], ar: ["العلامة", "الطالب، والمعلم الذي أدخلها", "تُحذف مع الطالب، وتبقى إذا غادر المعلم"] },
            { en: ["Attendance record", "Class", "Removed with the class"], ar: ["سجل الحضور", "الصف", "يُحذف مع الصف"] },
            { en: ["Schedule item", "Class and teacher", "Removed with the class, kept without a teacher"], ar: ["حصة الجدول", "الصف والمعلم", "تُحذف مع الصف، وتبقى إذا غادر المعلم"] },
            { en: ["Subject file", "Teacher", "Removed with the teacher"], ar: ["ملف المادة", "المعلم", "يُحذف مع المعلم"] },
          ],
        },
        {
          type: "prose",
          body: {
            en: ["The deletion rules mattered most. A grade is part of a student's record, so it must survive a teacher leaving the school."],
            ar: ["كانت قواعد الحذف هي الأهم. فالعلامة جزء من سجل الطالب، ويجب أن تبقى محفوظة حتى لو غادر المعلم المدرسة."],
          },
        },
      ],
    },
    {
      id: "access",
      title: { en: "Access control", ar: "إدارة الصلاحيات" },
      blocks: [
        {
          type: "layers",
          caption: { en: "What a request passes through", ar: "المراحل التي يمر بها كل طلب" },
          layers: [
            { name: { en: "Interface", ar: "الواجهة" }, nodes: { en: ["Next.js public site", "Teacher portal", "Admin dashboard"], ar: ["الموقع العام Next.js", "بوابة المعلم", "لوحة الإدارة"] }, link: { en: "Short-lived access token, refresh token", ar: "رمز دخول قصير الصلاحية ورمز تجديد" } },
            { name: { en: "Middleware", ar: "الطبقة الوسيطة" }, nodes: { en: ["Rate limiting", "Authentication and role", "Input validation"], ar: ["تحديد معدل الطلبات", "التحقق من الهوية والدور", "التحقق من المدخلات"] }, link: { en: "Controllers and services", ar: "منطق التطبيق وخدماته" } },
            { name: { en: "Data", ar: "البيانات" }, nodes: ["Prisma", "PostgreSQL (Neon)"] },
          ],
        },
        {
          type: "decisions",
          items: [
            {
              title: { en: "Signed QR codes", ar: "رموز QR موقّعة" },
              body: {
                en: "A printed QR code opens one class and nothing more. The token inside it is signed, so changing the link does not open another class.",
                ar: "يتيح رمز QR المطبوع الوصول إلى صف واحد فقط. ولأن محتواه موقّع رقميًا، لا يؤدي تعديل الرابط إلى فتح صف آخر.",
              },
            },
            {
              title: { en: "Direction is part of the design", ar: "الاتجاه جزء من التصميم" },
              body: {
                en: "Switching language changes layout, icons and tables together. Arabic was designed as its own page and not as a translated copy.",
                ar: "عند تغيير اللغة يتغير معها التخطيط والأيقونات والجداول. صُمّمت النسخة العربية لتكون واجهة قائمة بذاتها، لا مجرد ترجمة.",
              },
            },
          ],
        },
      ],
    },
  ],
}
