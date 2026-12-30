import type { Project } from "../types"
import dashboard from "@/public/images/projects/raqeeb/dashboard.webp"
import analytics from "@/public/images/projects/raqeeb/analytics.webp"
import closedCase from "@/public/images/projects/raqeeb/closed-case.webp"
import auditTrail from "@/public/images/projects/raqeeb/audit-trail.webp"
import signIn from "@/public/images/projects/raqeeb/sign-in.webp"

export const raqeeb: Project = {
  slug: "raqeeb",
  tone: "raqeeb",
  name: { en: "Raqeeb", ar: "رقيب" },
  altName: { en: "رقيب", ar: "Raqeeb" },
  category: { en: "GovTech, full-stack", ar: "تقنيات حكومية، تطوير متكامل" },
  tags: ["full-stack", "ai"],
  year: "2026",
  summary: {
    en: "An Arabic-first platform that helps municipalities follow every internal audit recommendation from the first report to verified closure.",
    ar: "منصة صُمّمت بالعربية أولًا، تساعد البلديات على متابعة توصيات التدقيق الداخلي من صدور التقرير حتى التحقق من تنفيذها وإغلاقها.",
  },
  status: {
    en: "Award-winning prototype, preparing for a potential pilot",
    ar: "نموذج أولي فائز، قيد التحضير لتجربة ميدانية محتملة",
  },
  award: { text: { en: "MUNIVERSE 2026 — Winning Team", ar: "MUNIVERSE 2026 — فريق فائز" }, section: "recognition" },
  setting: { en: "MUNIVERSE program, supported by GIZ", ar: "برنامج MUNIVERSE بدعم من GIZ" },
  team: { en: "Omar Yahya, Ahmad Daghra, Aya Alahmad", ar: "عمر يحيى، أحمد دغرة، آية الأحمد" },
  role: { en: "Full-stack developer", ar: "مطوّر تطبيقات ويب متكاملة" },
  brief: {
    en: [
      "One of six winning teams at MUNIVERSE 2026, from 43 submitted ideas.",
      "Ten workflow stages, four roles, and one append-only record of every decision.",
      "I developed the platform with Next.js, Django REST Framework and PostgreSQL.",
    ],
    ar: [
      "ضمن الفرق الستة الفائزة في MUNIVERSE 2026، من بين 43 فكرة.",
      "عشر مراحل، وأربعة أدوار، وسجل دائم لا يقبل التعديل يوثّق كل قرار.",
      "طوّرت المنصة باستخدام Next.js وDjango REST Framework وPostgreSQL.",
    ],
  },
  stack: [
    "Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query",
    "Django", "Django REST Framework", "JWT", "PostgreSQL", "Neon", "Cloudinary", "Vercel",
  ],
  actions: [
    {
      kind: "live",
      href: "https://recommendation-frontend-theta.vercel.app/",
      label: { en: "Open the platform", ar: "زيارة المنصة" },
    },
    {
      kind: "source",
      href: "https://github.com/omaryahya965-beep/Recommendation",
      label: { en: "View source", ar: "الشيفرة المصدرية" },
    },
  ],
  cover: {
    src: dashboard,
    alt: {
      en: "Raqeeb dashboard for the internal audit role: counters for overdue recommendations and pending reviews above a list of priorities, in Arabic",
      ar: "لوحة تحكم الرقابة الداخلية في رقيب، وفيها عدد التوصيات المتأخرة والمراجعات المعلّقة وقائمة بالأولويات",
    },
    caption: { en: "Internal audit dashboard, with demonstration data.", ar: "لوحة تحكم الرقابة الداخلية، والبيانات تجريبية." },
    frame: "desktop",
  },
  sections: [
    {
      id: "problem",
      title: { en: "A recommendation is easy to write and hard to follow", ar: "كتابة التوصية سهلة، أما متابعتها فلا" },
      blocks: [
        {
          type: "prose",
          body: {
            en: [
              "An internal audit unit reports a finding. The department has to answer it, the council has to ratify it, somebody has to do the work, and the auditors have to check the evidence. Each step can live in a different document with a different person.",
              "Months later it is difficult to say where a recommendation stands, who is holding it, or whether it was closed because it was fixed or because it was forgotten.",
            ],
            ar: [
              "تبدأ القصة بملاحظة تسجّلها وحدة الرقابة الداخلية. بعدها يأتي رد الدائرة، ثم مصادقة المجلس، ثم التنفيذ، ثم فحص الأدلة. وقد تكون كل خطوة في وثيقة مختلفة، وعند شخص مختلف.",
              "وبعد أشهر، يصعب أن تعرف أين وصلت التوصية، ومن المسؤول عنها الآن، وهل أُغلقت لأنها نُفّذت أم لأنها نُسيت.",
            ],
          },
        },
      ],
    },
    {
      id: "workflow",
      title: { en: "Ten stages, one owner at a time", ar: "عشر مراحل، ومسؤول واضح في كل منها" },
      blocks: [
        {
          type: "prose",
          body: {
            en: [
              "This is the core of the product. Every recommendation sits in one stage, and the platform always knows who has to act. Choose a stage to see what happens there, or pick a role to see where it is involved.",
            ],
            ar: [
              "هذا هو جوهر المنصة. تمر كل توصية بمرحلة واحدة في الوقت نفسه، ويظهر دائمًا من عليه اتخاذ الخطوة التالية. اختر مرحلة لمعرفة ما يحدث فيها، أو اختر دورًا لمعرفة المراحل التي يشارك فيها.",
            ],
          },
        },
        {
          type: "workflow",
          roles: [
            { key: "audit", name: { en: "Internal audit", ar: "الرقابة الداخلية" } },
            { key: "head", name: { en: "Department head", ar: "رئيس الدائرة" } },
            { key: "council", name: { en: "Municipal council", ar: "المجلس البلدي" } },
            { key: "employee", name: { en: "Employee", ar: "الموظف المسؤول" } },
          ],
          stages: [
            {
              roles: ["audit"],
              title: { en: "Audit preparation", ar: "إعداد تقرير التدقيق" },
              body: {
                en: "Auditors write the report, record each finding with its risk level, and send it to the department concerned.",
                ar: "يُعدّ المدققون التقرير، ويسجلون كل ملاحظة ودرجة خطورتها، ثم يرسلونه إلى الدائرة المعنية.",
              },
              outcome: { en: "The department has a formal recommendation to answer.", ar: "توصية رسمية تنتظر رد الدائرة." },
            },
            {
              roles: ["head"],
              title: { en: "Department response", ar: "رد الدائرة" },
              body: {
                en: "The department head agrees or disagrees. A disagreement needs a justification and an attachment.",
                ar: "يوافق رئيس الدائرة على التوصية أو يعترض عليها، على أن يرفق بالاعتراض تبريرًا ومستندًا.",
              },
              outcome: { en: "A recorded position from the department.", ar: "موقف موثّق من الدائرة." },
            },
            {
              roles: ["audit"],
              title: { en: "Internal audit review", ar: "مراجعة الرقابة الداخلية" },
              body: {
                en: "Auditors accept the response or return it for revision.",
                ar: "يقبل المدققون الرد، أو يعيدونه إلى الدائرة لتعديله.",
              },
              outcome: { en: "A response that is ready for the council.", ar: "رد جاهز للعرض على المجلس." },
            },
            {
              roles: ["council", "audit"],
              title: { en: "Council ratification", ar: "مصادقة المجلس البلدي" },
              body: {
                en: "Audit sends the whole report once every recommendation in it is approved, and the council ratifies it.",
                ar: "ترسل الرقابة الداخلية التقرير كاملًا بعد اعتماد جميع توصياته، ثم يصادق عليه المجلس.",
              },
              outcome: { en: "The recommendation becomes binding.", ar: "تصبح التوصية ملزمة." },
            },
            {
              roles: ["head", "audit"],
              title: { en: "Action planning", ar: "إعداد خطة العمل" },
              body: {
                en: "The department proposes steps, a responsible employee and a target date. Audit approves the plan or asks for changes.",
                ar: "تقترح الدائرة خطوات التنفيذ والموظف المسؤول والموعد المستهدف، ثم تعتمد الرقابة الداخلية الخطة أو تطلب تعديلها.",
              },
              outcome: { en: "An approved plan with a deadline.", ar: "خطة معتمدة وموعد نهائي محدد." },
            },
            {
              roles: ["employee"],
              title: { en: "Implementation", ar: "التنفيذ" },
              body: {
                en: "The assigned employee completes the steps, reports progress and uploads evidence for each one.",
                ar: "ينفّذ الموظف المكلّف الخطوات، ويحدّث نسبة الإنجاز، ويرفع الأدلة على كل خطوة.",
              },
              outcome: { en: "Finished work with evidence attached.", ar: "عمل منجز وموثّق بالأدلة." },
            },
            {
              roles: ["head"],
              title: { en: "Department head review", ar: "مراجعة رئيس الدائرة" },
              body: {
                en: "The head checks the work and either forwards it to audit or sends it back to the employee.",
                ar: "يراجع رئيس الدائرة العمل، ثم يحيله إلى الرقابة الداخلية أو يعيده إلى الموظف.",
              },
              outcome: { en: "The department stands behind the result.", ar: "نتيجة تتبناها الدائرة." },
            },
            {
              roles: ["audit"],
              title: { en: "Internal audit verification", ar: "تحقق الرقابة الداخلية" },
              body: {
                en: "Auditors judge the evidence as sufficient, partial or insufficient, with written feedback.",
                ar: "يقرر المدققون ما إذا كانت الأدلة كافية أو جزئية أو غير كافية، ويدوّنون ملاحظاتهم.",
              },
              outcome: { en: "A verified result, or a new deadline.", ar: "نتيجة جرى التحقق منها، أو موعد جديد." },
            },
            {
              roles: ["council"],
              title: { en: "Closure", ar: "الإغلاق" },
              body: {
                en: "The council approves the closure or reopens the recommendation.",
                ar: "يوافق المجلس على الإغلاق أو يعيد فتح التوصية.",
              },
              outcome: { en: "A final decision by the council.", ar: "قرار نهائي من المجلس." },
            },
            {
              roles: ["audit", "head", "council", "employee"],
              title: { en: "Closed", ar: "توصية مغلقة" },
              body: {
                en: "The case keeps its resolution: implemented, or disagreement accepted. The full history stays readable.",
                ar: "تبقى نتيجة التوصية محفوظة: نُفّذت، أو قُبل الاعتراض عليها. ويظل سجلها الكامل متاحًا للاطلاع.",
              },
              outcome: { en: "Every step can be traced back to a person and a date.", ar: "كل خطوة مرتبطة بصاحبها وتاريخها." },
            },
          ],
        },
      ],
    },
    {
      id: "collaboration",
      title: { en: "Shaped with the people who do the follow-up", ar: "تصميم بمشاركة أصحاب الإجراء" },
      blocks: [
        {
          type: "prose",
          body: {
            en: [
              "The Internal Audit Unit at Al-Bireh Municipality informed the design. We translated its follow-up routine into stages, roles and deadlines, and kept the words auditors already use.",
              "At INDIGO Festival I explained the platform to people from municipalities, public institutions and the private sector, and discussed with them what digital transformation asks of municipal work.",
            ],
            ar: [
              "استفدنا في التصميم من ملاحظات وحدة الرقابة الداخلية في بلدية البيرة. حوّلنا إجراءات المتابعة لديها إلى مراحل وأدوار ومواعيد، وأبقينا على المصطلحات التي يستخدمها المدققون.",
              "وفي ملتقى إندجو شرحت المنصة لممثلين عن البلديات والمؤسسات العامة والقطاع الخاص، وناقشت معهم ما يتطلبه التحول الرقمي في العمل البلدي.",
            ],
          },
        },
        { type: "photo", event: "indigo-2026", id: "discussion" },
      ],
    },
    {
      id: "product",
      title: { en: "The product", ar: "المنصة من الداخل" },
      blocks: [
        {
          type: "gallery",
          items: [
            {
              src: closedCase,
              alt: {
                en: "A closed recommendation in Raqeeb with all ten stages completed on a timeline and the case file below",
                ar: "توصية مغلقة في رقيب، تظهر مراحلها العشر مكتملة على خط زمني، وأسفلها ملف التوصية",
              },
              caption: {
                en: "A closed case. The ten stages run right to left, each with its date.",
                ar: "توصية مغلقة، ويظهر تاريخ كل مرحلة من مراحلها العشر.",
              },
              frame: "desktop",
            },
            {
              src: auditTrail,
              alt: {
                en: "The history panel of a case, listing who changed its status, from which status to which, and when",
                ar: "سجل التوصية، ويوضح من غيّر حالتها، والحالة السابقة والجديدة، ووقت التغيير",
              },
              caption: { en: "The audit trail of the same case: 26 recorded events.", ar: "سجل التوصية نفسها، وفيه 26 حدثًا موثّقًا." },
              frame: "desktop",
            },
            {
              src: analytics,
              alt: {
                en: "Raqeeb analytics page with totals, a risk distribution and the number of cases waiting in each stage",
                ar: "صفحة التحليلات في رقيب، وفيها الأعداد الإجمالية وتوزيع درجات الخطورة وعدد التوصيات في كل مرحلة",
              },
              caption: { en: "Analytics by risk level and stage, demonstration data.", ar: "تحليلات بحسب درجة الخطورة والمرحلة، والبيانات تجريبية." },
              frame: "desktop",
            },
            {
              src: signIn,
              alt: { en: "Raqeeb sign-in page in Arabic with a photo of the municipality building", ar: "صفحة تسجيل الدخول إلى رقيب، وفيها صورة لمبنى البلدية" },
              caption: { en: "Sign-in page, with demo accounts for each role.", ar: "صفحة تسجيل الدخول، مع حساب تجريبي لكل دور." },
              frame: "desktop",
            },
          ],
        },
      ],
    },
    {
      id: "architecture",
      title: { en: "Architecture", ar: "بنية النظام" },
      blocks: [
        {
          type: "layers",
          caption: { en: "How a request travels through Raqeeb", ar: "مسار الطلب داخل رقيب" },
          layers: [
            {
              name: { en: "Interface", ar: "الواجهة" },
              nodes: ["Next.js App Router", "TanStack Query", "Arabic RTL + English"],
              link: { en: "REST over HTTPS, JWT", ar: "REST عبر HTTPS مع JWT" },
            },
            {
              name: { en: "API", ar: "الواجهة البرمجية" },
              nodes: {
                en: ["Django REST Framework", "Role and scope checks", "Stable error codes"],
                ar: ["Django REST Framework", "التحقق من الدور والنطاق", "رموز أخطاء ثابتة"],
              },
              link: { en: "One business step per transaction", ar: "كل خطوة في معاملة واحدة" },
            },
            {
              name: { en: "Workflow", ar: "سير العمل" },
              nodes: {
                en: ["Guards: who may act", "Transitions: what may follow", "Append-only audit trail"],
                ar: ["الصلاحيات: من يحق له التصرف", "الانتقالات: ما الخطوة الممكنة", "سجل دائم لا يقبل التعديل"],
              },
              link: { en: "SQL and signed uploads", ar: "SQL ورفع ملفات موقّع" },
            },
            {
              name: { en: "Data", ar: "البيانات" },
              nodes: { en: ["PostgreSQL on Neon", "Cloudinary files"], ar: ["PostgreSQL على Neon", "ملفات Cloudinary"] },
            },
          ],
        },
        {
          type: "prose",
          body: {
            en: [
              "AI sits beside this path and never on it. It can summarise a case, help review documents and flag a recommendation that may have appeared before. A person confirms every suggestion.",
            ],
            ar: [
              "يساند الذكاء الاصطناعي هذا المسار ولا يتحكم فيه. يمكنه تلخيص التوصية، والمساعدة في مراجعة الوثائق، والتنبيه إلى توصية قد تكون مكررة، لكن كل اقتراح يحتاج إلى تأكيد من الموظف المختص.",
            ],
          },
        },
      ],
    },
    {
      id: "decisions",
      title: { en: "Decisions worth explaining", ar: "قرارات تقنية تستحق الشرح" },
      blocks: [
        {
          type: "decisions",
          items: [
            {
              title: { en: "The server decides what each person can do", ar: "الخادم يحدد صلاحيات كل مستخدم" },
              body: {
                en: "The API returns the available actions for the current user, with the reason when one is blocked. The interface renders that list and has no permission logic of its own, so the two can never disagree.",
                ar: "يرسل الخادم قائمة بالإجراءات المتاحة للمستخدم، ويوضح سبب منع أي إجراء. وتكتفي الواجهة بعرض هذه القائمة دون قواعد صلاحيات خاصة بها، فلا يحدث تعارض بينهما.",
              },
            },
            {
              title: { en: "Nineteen statuses, ten stages", ar: "تسع عشرة حالة ضمن عشر مراحل" },
              body: {
                en: "The system needs fine-grained statuses. People need a short path they can remember. One module maps one to the other, and the frontend reads the mapping from an exported contract that CI checks for drift.",
                ar: "يحتاج النظام إلى حالات دقيقة، ويحتاج المستخدمون إلى مسار قصير يسهل تذكره. تربط وحدة برمجية واحدة بين الاثنين، وتعتمد الواجهة على ملف مشترك تتحقق أدوات CI من بقائه مطابقًا.",
              },
            },
            {
              title: { en: "Late means late for the right person", ar: "التأخير يُحسب على المسؤول عنه فقط" },
              body: {
                en: "A case is overdue only while the department owns the next action. Time spent waiting for audit or the council is shown separately and never counted against the department.",
                ar: "لا تُعدّ التوصية متأخرة إلا حين تكون الخطوة التالية على الدائرة. أما مدة الانتظار لدى الرقابة الداخلية أو المجلس، فتظهر منفصلة ولا تُحسب على الدائرة.",
              },
            },
            {
              title: { en: "History can be replayed", ar: "العودة إلى أي تاريخ سابق" },
              body: {
                en: "Because every transition is appended and never edited, a follow-up report can rebuild the register exactly as it stood on the last day of any period.",
                ar: "يُضاف كل تغيير إلى السجل ولا يُعدَّل لاحقًا، ولذلك يستطيع تقرير المتابعة عرض الوضع كما كان تمامًا في آخر يوم من أي فترة.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "performance",
      title: { en: "Performance and testing", ar: "الأداء والاختبارات" },
      blocks: [
        {
          type: "bars",
          caption: { en: "Login page, Largest Contentful Paint", ar: "صفحة تسجيل الدخول: زمن ظهور أكبر عنصر (LCP)" },
          unit: { en: "s", ar: "ث" },
          rows: [{ label: { en: "Login page", ar: "صفحة تسجيل الدخول" }, before: 5.35, after: 1.73 }],
          note: {
            en: "One lab measurement before and one after, with mobile throttling, recorded in the project’s commit history in September 2026. Not field data from real users.",
            ar: "قياس مخبري واحد قبل التحسين وآخر بعده، بإعدادات تحاكي الهاتف، وهما موثّقان في سجل المشروع في أيلول 2026. وليست بيانات من مستخدمين فعليين.",
          },
        },
        {
          type: "prose",
          body: {
            en: [
              "Beyond the login page, the work went into query optimisation, short-lived caching for analytics that is cleared on every workflow change, and prefetching. Automated browser tests follow a recommendation through its whole lifecycle and cover each role, accessibility and the phone layout.",
            ],
            ar: [
              "ولم يقتصر العمل على صفحة تسجيل الدخول، بل شمل تحسين الاستعلامات، والتحميل المسبق للبيانات، وتخزين التحليلات مؤقتًا مع تحديثها عند كل تغيير في سير العمل. وتتابع الاختبارات الآلية عبر المتصفح دورة التوصية كاملة، وتشمل صلاحيات كل دور وسهولة الوصول وشاشات الهاتف.",
            ],
          },
        },
      ],
    },
    {
      id: "recognition",
      title: { en: "Recognition", ar: "الإنجازات" },
      blocks: [
        {
          type: "prose",
          body: {
            en: [
              "Raqeeb was selected among six winning teams at MUNIVERSE 2026, from 43 ideas by 120 students at five universities. I presented it at INDIGO Festival in Ramallah on 16 December 2026.",
            ],
            ar: [
              "اختير رقيب ضمن ستة فرق فائزة في MUNIVERSE 2026، من بين 43 فكرة قدّمها 120 طالبًا وطالبة من خمس جامعات. وعرضتُ المشروع في ملتقى إندجو في رام الله يوم 16 كانون الأول 2026.",
            ],
          },
        },
        { type: "event", event: "indigo-2026", pictures: ["screen", "portrait"] },
      ],
    },
    {
      id: "lessons",
      title: { en: "What I took from it", ar: "ما تعلّمته من المشروع" },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Agree on the words first. “Closed”, “late” and “approved” each had a precise meaning, and the data model followed from those definitions.",
              "Put workflow rules in one place. Once they spread to the interface, every change has to be made twice.",
              "A prototype earns trust by being honest about its stage. Raqeeb is not in official use at the municipality, and the next step is a possible pilot.",
            ],
            ar: [
              "البداية من المصطلحات. لكل من «مغلق» و«متأخر» و«معتمد» معنى دقيق، وعلى هذه التعريفات بُني نموذج البيانات.",
              "قواعد سير العمل مكانها واحد. فإذا تكررت في الواجهة، احتاج كل تعديل إلى تنفيذه مرتين.",
              "يكسب النموذج الأولي الثقة بالوضوح بشأن مرحلته. لا تستخدم البلدية رقيب بصورة رسمية حتى الآن، والخطوة التالية المحتملة هي تجربته ميدانيًا.",
            ],
          },
        },
      ],
    },
  ],
}
