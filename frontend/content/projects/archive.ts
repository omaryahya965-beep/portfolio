import type { ArchiveProject } from "../types"

/** University and early work. Kept visually quiet beside the five featured projects. */
export const archive: ArchiveProject[] = [
  {
    name: { en: "32-bit pipelined processor", ar: "معالج 32 بت بتقنية خط الأنابيب" },
    summary: {
      en: "A custom instruction set on a five-stage pipeline with 32 registers, hazard handling, forwarding and predication.",
      ar: "مجموعة تعليمات خاصة تعمل على خط أنابيب من خمس مراحل و32 سجلًا، مع معالجة التعارضات والتمرير الأمامي والتنفيذ المشروط.",
    },
    tags: ["hardware", "systems"],
    tech: ["Verilog HDL"],
  },
  {
    name: { en: "Parallel CSV processing", ar: "معالجة ملفات CSV بالتوازي" },
    summary: {
      en: "One million records in twenty files, processed sequentially, with threads and with processes. The best recorded multithreading run was about 3.25 times faster.",
      ar: "معالجة مليون سجل موزعة على عشرين ملفًا بثلاث طرق: تسلسليًا، وباستخدام الخيوط، وباستخدام العمليات. وبلغت أفضل نتيجة مسجلة باستخدام الخيوط نحو 3.25 ضعف السرعة.",
    },
    tags: ["systems"],
    tech: ["Java"],
  },
  {
    name: { en: "CPU scheduling and deadlock simulation", ar: "محاكاة جدولة المعالج وحالات الجمود" },
    summary: {
      en: "Preemptive priority and Round Robin scheduling with aging, plus deadlock detection.",
      ar: "جدولة حسب الأولوية مع إمكانية المقاطعة، وخوارزمية Round Robin، ورفع أولوية العمليات المنتظرة، إضافة إلى كشف حالات الجمود.",
    },
    tags: ["systems"],
    tech: [{ en: "Operating systems", ar: "أنظمة التشغيل" }],
  },
  {
    name: { en: "CMOS digital circuit design", ar: "تصميم دوائر CMOS رقمية" },
    summary: {
      en: "A D flip-flop, then a four-bit register and counter, drawn and optimised at transistor level.",
      ar: "تصميم قلّاب من نوع D، ثم مسجل وعدّاد بأربع بتات، وتحسينها على مستوى الترانزستور.",
    },
    tags: ["hardware"],
    tech: ["Electric VLSI", "LTspice"],
  },
  {
    name: { en: "Speech signal processing", ar: "معالجة إشارات الكلام" },
    summary: {
      en: "Segmentation with short-time energy and zero-crossing rate, spectrograms, pitch estimation and LPC formant analysis.",
      ar: "تجزئة الكلام بالاعتماد على الطاقة قصيرة المدى ومعدل عبور الصفر، وتحليل المخططات الطيفية، وتقدير طبقة الصوت، وتحليل الترددات المكوّنة بطريقة LPC.",
    },
    tags: ["systems"],
    tech: [{ en: "Signal processing", ar: "معالجة الإشارات" }],
  },
  {
    name: { en: "First portfolio", ar: "أول موقع شخصي" },
    summary: { en: "My first website, kept as the starting point.", ar: "أول موقع طوّرته، وأحتفظ به لأنه كان نقطة البداية." },
    tags: ["full-stack"],
    tech: ["HTML", "CSS"],
    href: "https://github.com/OmarYahya2/FirstProject",
  },
]
