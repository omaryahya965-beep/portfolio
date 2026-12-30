import type { Loc } from "@/lib/i18n"

/**
 * Personal facts used across the whole site. Change them here once.
 */
export const site = {
  url: "https://omaryahya.vercel.app",
}

export const profile = {
  name: { en: "Omar Yahya", ar: "عمر يحيى" } satisfies Loc,
  firstName: { en: "Omar", ar: "عمر" } satisfies Loc,
  lastName: { en: "Yahya", ar: "يحيى" } satisfies Loc,
  role: { en: "Full-Stack Developer", ar: "مطوّر تطبيقات ويب متكاملة" } satisfies Loc,
  email: "omar.yahya965@gmail.com",
  location: { en: "Ramallah, Palestine", ar: "رام الله، فلسطين" } satisfies Loc,

  /** Shown in the hero, the at-a-glance list, the contact page and the footer. */
  availability: {
    en: "Open to internships and junior software engineering roles.",
    ar: "متاح لفرص التدريب والعمل في تطوير البرمجيات.",
  } satisfies Loc,
  availabilityShort: {
    en: "Open to internships & junior roles.",
    ar: "متاح لفرص التدريب والعمل في تطوير البرمجيات.",
  } satisfies Loc,
  availabilityDetail: {
    en: "Based in Ramallah. Available for remote, on-site in Palestine, and opportunities across the Middle East.",
    ar: "أقيم في رام الله، ومتاح للعمل عن بُعد أو حضوريًا داخل فلسطين، ولفرص العمل في الشرق الأوسط.",
  } satisfies Loc,

  statement: {
    en: "I’m a fourth-year Computer Engineering student at Birzeit University, building full-stack applications and AI-powered solutions across government, education, media, and transportation.",
    ar: "طالب هندسة حاسوب في السنة الرابعة بجامعة بيرزيت، أطوّر تطبيقات ويب متكاملة وحلولًا تعتمد على الذكاء الاصطناعي لمعالجة تحديات واقعية في قطاعات مختلفة، من العمل البلدي والتعليم إلى الإعلام والنقل.",
  } satisfies Loc,

  /** The same facts for small screens. */
  statementShort: {
    en: "Computer Engineering student at Birzeit University. I build full-stack web apps and AI tools for government, education, media and transport.",
    ar: "طالب هندسة حاسوب في جامعة بيرزيت. أطوّر تطبيقات ويب متكاملة وأدوات تعتمد على الذكاء الاصطناعي للعمل البلدي والتعليم والإعلام والنقل.",
  } satisfies Loc,

  coreStack: ["Next.js", "React", "TypeScript", "Django", "PostgreSQL"],
}

export const resume = {
  /** Replace the file in public/resume/ and keep this name. */
  href: "/resume/Omar_Yahya_Resume.pdf",
}

export const social = {
  github: "https://github.com/omaryahya965-beep",
  linkedin: "https://www.linkedin.com/in/omar-yahya-48286a316/",
}

export const education = {
  school: { en: "Birzeit University", ar: "جامعة بيرزيت" } satisfies Loc,
  degree: { en: "B.Sc. in Computer Engineering", ar: "بكالوريوس هندسة الحاسوب" } satisfies Loc,
  department: {
    en: "Department of Electrical and Computer Engineering",
    ar: "دائرة الهندسة الكهربائية وهندسة الحاسوب",
  } satisfies Loc,
  level: { en: "Fourth-year student", ar: "طالب سنة رابعة" } satisfies Loc,
  graduation: { en: "December 2027", ar: "كانون الأول 2027" } satisfies Loc,
  areas: {
    en: [
      "Data Structures and Algorithms",
      "Operating Systems",
      "Database Systems",
      "Computer Networks",
      "Computer Architecture",
      "Digital Integrated Circuits",
      "Software Development",
      "Speech Signal Processing",
    ],
    ar: [
      "هياكل البيانات والخوارزميات",
      "أنظمة التشغيل",
      "أنظمة قواعد البيانات",
      "شبكات الحاسوب",
      "معمارية الحاسوب",
      "الدوائر الرقمية المتكاملة",
      "تطوير البرمجيات",
      "معالجة إشارات الكلام",
    ],
  } satisfies Loc<string[]>,
}

export const languages: { name: Loc; level: Loc }[] = [
  { name: { en: "Arabic", ar: "العربية" }, level: { en: "Native", ar: "اللغة الأم" } },
  {
    name: { en: "English", ar: "الإنجليزية" },
    level: { en: "Upper-intermediate, strong reading and writing", ar: "فوق المتوسط، مع إجادة القراءة والكتابة" },
  },
]

export const about = {
  lead: {
    en: "I like problems that involve more than one person. Software gets interesting when an auditor, a department head and a council all need to agree on what happens next.",
    ar: "تستهويني المشكلات التي يشترك فيها أكثر من طرف، كأن يحتاج المدقق ورئيس الدائرة والمجلس البلدي إلى الاتفاق على الخطوة التالية.",
  } satisfies Loc,
  story: {
    en: [
      "I am in my fourth year of Computer Engineering at Birzeit University. The degree gave me two views of the same machine: I have designed a pipelined processor and drawn flip-flops at transistor level, and I spend most of my own time building web applications on top of all that.",
      "The project that changed how I work was Raqeeb. With Ahmad Daghra and Aya Alahmad, I took part in the MUNIVERSE program, and our design was informed by the Internal Audit Unit at Al-Bireh Municipality. The hard part was the process: who acts next, what counts as late, and who is allowed to close a case. Once those rules were clear, the code had a shape to follow.",
      "I now start most projects the same way. I write down the states something can be in, who can move it, and what should happen when a step fails. Raqeeb has ten stages, SALEEM has an analysis pipeline, and Wasel has a passenger who is either waiting or not. The domain changes and the method carries over.",
    ],
    ar: [
      "أدرس هندسة الحاسوب في جامعة بيرزيت، وأنا الآن في السنة الرابعة. أتاح لي التخصص أن أرى الحاسوب من جانبين: صمّمت معالجًا بتقنية خط الأنابيب ودوائر على مستوى الترانزستور، وأقضي معظم وقتي خارج الدراسة في تطوير تطبيقات الويب.",
      "أما المشروع الذي غيّر طريقة عملي فهو رقيب. شاركت به مع أحمد دغرة وآية الأحمد في برنامج MUNIVERSE، واستفدنا في تصميمه من ملاحظات وحدة الرقابة الداخلية في بلدية البيرة. لم تكن الصعوبة في البرمجة، بل في فهم الإجراء نفسه: من صاحب الخطوة التالية؟ ومتى تُعدّ التوصية متأخرة؟ ومن يملك صلاحية إغلاقها؟ وحين اتضحت هذه القواعد، أصبح بناء النظام أوضح.",
      "واليوم أبدأ معظم مشاريعي بالطريقة نفسها: أحدد الحالات الممكنة، ومن يحق له الانتقال من حالة إلى أخرى، وما الذي يحدث إذا تعثّرت إحدى الخطوات. في رقيب عشر مراحل، وفي سليم مسار تحليل متكامل، وفي واصل راكب ينتظر سيارته. يختلف المجال، وتبقى الطريقة.",
    ],
  } satisfies Loc<string[]>,
  short: {
    en: "I write the rules down first, then the code: who can move the work, what counts as late, and what happens when a step fails.",
    ar: "أحدد القواعد أولًا، ثم أكتب الشيفرة: من ينقل العمل إلى الخطوة التالية، ومتى يُعدّ متأخرًا، وماذا يحدث إذا تعثّرت خطوة.",
  } satisfies Loc,
  ways: [
    {
      title: { en: "Working with people outside software", ar: "العمل مع أصحاب الاختصاص" },
      body: {
        en: "Auditors do not talk in endpoints. In Raqeeb we translated their follow-up routine into stages, roles and deadlines, then checked that the screens used the words they use.",
        ar: "للمدققين لغتهم الخاصة. لذلك حوّلنا في رقيب إجراءات المتابعة إلى مراحل وأدوار ومواعيد، وحرصنا على أن تستخدم الشاشات المصطلحات التي يعرفونها.",
      },
    },
    {
      title: { en: "Learning by measuring", ar: "القياس قبل التحسين" },
      body: {
        en: "When SALEEM felt slow, the benchmark showed that about half of the wait had nothing to do with AI. That is where the work went.",
        ar: "حين بدا سليم بطيئًا، أظهر القياس أن نحو نصف وقت الانتظار لا علاقة له بالذكاء الاصطناعي، فركّزت التحسين هناك.",
      },
    },
    {
      title: { en: "Where I want to go", ar: "ما أطمح إليه" },
      body: {
        en: "I am looking for a team that ships software people depend on, where I can grow as a full-stack or backend engineer and keep applying AI where it helps.",
        ar: "أبحث عن فريق يطوّر برمجيات يعتمد عليها الناس، أنمو فيه مطوّرًا للتطبيقات المتكاملة أو الأنظمة الخلفية، وأواصل توظيف الذكاء الاصطناعي حيث يضيف قيمة حقيقية.",
      },
    },
  ],
}
