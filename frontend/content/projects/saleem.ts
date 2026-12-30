import type { Project } from "../types"
import home from "@/public/images/projects/saleem/home.webp"
import findings from "@/public/images/projects/saleem/findings.webp"
import compare from "@/public/images/projects/saleem/compare.webp"
import review from "@/public/images/projects/saleem/review.webp"

export const saleem: Project = {
  slug: "saleem",
  tone: "saleem",
  name: { en: "SALEEM", ar: "سليم" },
  altName: { en: "سليم", ar: "SALEEM" },
  category: { en: "AI and media technology", ar: "ذكاء اصطناعي وتقنيات إعلام" },
  tags: ["ai", "full-stack"],
  year: "2026",
  summary: {
    en: "A review platform that reads a video, image or text ad before it is published, and returns a structured report of what may need to change.",
    ar: "منصة تراجع إعلانات الفيديو والصور والنصوص قبل نشرها، وتقدّم تقريرًا منظمًا بما قد يحتاج إلى تعديل.",
  },
  status: { en: "Functional demonstration prototype", ar: "نموذج أولي قابل للتجربة" },
  setting: { en: "Saudi Media Innovation Bootcamp", ar: "معسكر الابتكار الإعلامي السعودي" },
  team: { en: "Team project", ar: "مشروع فريق" },
  role: { en: "Software developer", ar: "مطوّر برمجيات" },
  brief: {
    en: [
      "Finds the exact second in a video where a claim appears, and explains why it was flagged.",
      "Gemini runs the analysis, OpenAI is the fallback, and no result is invented when both fail.",
      "Advanced past the first stage of the bootcamp competition among more than 300 teams.",
    ],
    ar: [
      "يحدد الثانية التي يظهر فيها الادعاء في الفيديو، ويوضح سبب التنبيه إليه.",
      "يعتمد التحليل على Gemini أولًا، ثم على OpenAI عند الحاجة، ولا يختلق نتيجة إذا تعذّر الرد من كليهما.",
      "اجتاز المرحلة الأولى من مسابقة المعسكر بين أكثر من 300 فريق.",
    ],
  },
  stack: [
    "React", "TypeScript", "Vite", "TanStack Router", "Tailwind CSS",
    "Supabase", "PostgreSQL", "Edge Functions", "Gemini API", "OpenAI API", "Vercel",
  ],
  actions: [
    { kind: "sample", href: "https://saleem-app.vercel.app/sample", label: { en: "Open a sample report", ar: "عرض تقرير نموذجي" } },
    { kind: "live", href: "https://saleem-app.vercel.app/", label: { en: "Visit SALEEM", ar: "زيارة المنصة" } },
    { kind: "source", href: "https://github.com/omaryahya965-beep/saleem", label: { en: "View source", ar: "الشيفرة المصدرية" } },
  ],
  cover: {
    src: findings,
    alt: {
      en: "SALEEM report: an ad video on one side with markers on its timeline, and a list of findings with evidence on the other",
      ar: "تقرير من سليم: فيديو الإعلان مع علامات على خطه الزمني، وبجانبه قائمة الملاحظات وأدلتها",
    },
    caption: { en: "Findings tied to moments in the video. The product is fictional.", ar: "كل ملاحظة مرتبطة بلحظة محددة في الفيديو. المنتج المعروض وهمي." },
    frame: "desktop",
  },
  sections: [
    {
      id: "challenge",
      title: { en: "An ad says things in several ways at once", ar: "الإعلان يخاطبك بأكثر من طريقة في وقت واحد" },
      blocks: [
        {
          type: "prose",
          body: {
            en: [
              "A fifteen-second ad can make a claim in the voice-over, repeat it in on-screen text and soften it in the caption. Someone reviewing it before publication has to catch all three, remember which rule applies, and explain the problem to the person who made the ad.",
              "SALEEM reads speech, frames, on-screen text and captions together, compares them with a rulebook for the Saudi market, and points to the moment each issue appears.",
            ],
            ar: [
              "قد يطرح إعلان مدته خمس عشرة ثانية ادعاءً في التعليق الصوتي، ويكرره في نص على الشاشة، ثم يخفف منه في الوصف. وعلى من يراجعه قبل النشر أن ينتبه إلى ذلك كله، ويتذكر القاعدة المناسبة، ويشرح المشكلة لصانع الإعلان.",
              "يحلل سليم الكلام واللقطات والنصوص الظاهرة والوصف معًا، ويقارنها بمجموعة قواعد خاصة بالسوق السعودية، ثم يحدد اللحظة التي تظهر فيها كل ملاحظة.",
            ],
          },
        },
      ],
    },
    {
      id: "pipeline",
      title: { en: "From upload to report", ar: "من رفع الإعلان إلى التقرير" },
      blocks: [
        {
          type: "pipeline",
          steps: [
            {
              title: { en: "Content upload", ar: "رفع المحتوى" },
              body: {
                en: "The browser prepares frames and audio while the person is still filling in the form.",
                ar: "يجهّز المتصفح اللقطات والصوت أثناء تعبئة المستخدم للنموذج.",
              },
            },
            {
              title: { en: "Media preparation", ar: "تجهيز الوسائط" },
              body: {
                en: "Speech is transcribed with timings. Repeated frames are sent only once.",
                ar: "يُحوَّل الكلام إلى نص مع توقيته، وتُرسل اللقطات المتكررة مرة واحدة فقط.",
              },
            },
            {
              title: { en: "AI analysis", ar: "التحليل بالذكاء الاصطناعي" },
              body: {
                en: "Fixed Arabic checks and a multimodal model look for claims, disclosures and missing information.",
                ar: "تعمل قواعد عربية ثابتة إلى جانب نموذج متعدد الوسائط لرصد الادعاءات والإفصاحات والمعلومات الناقصة.",
              },
            },
            {
              title: { en: "Review processing", ar: "معالجة النتائج" },
              body: {
                en: "Each finding is checked against its evidence and linked to a rule. Unsupported ones are dropped.",
                ar: "تُطابَق كل ملاحظة مع دليلها وتُربط بالقاعدة المناسبة، ويُستبعد ما لا دليل عليه.",
              },
            },
            {
              title: { en: "Structured report", ar: "التقرير المنظم" },
              body: {
                en: "The reviewer sees the moment, the reason and a proposed correction, then decides.",
                ar: "يطّلع المراجع على موضع الملاحظة وسببها والتعديل المقترح، ثم يتخذ القرار.",
              },
            },
          ],
        },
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
              src: compare,
              alt: { en: "Two versions of the same ad side by side, with violations falling from three to zero", ar: "نسختان من الإعلان نفسه جنبًا إلى جنب، وانخفاض المخالفات من ثلاث إلى صفر" },
              caption: { en: "The original and corrected versions, compared.", ar: "مقارنة بين النسخة الأصلية والنسخة المعدّلة." },
              frame: "desktop",
            },
            {
              src: review,
              alt: { en: "An example review workflow listing each step from upload to conditional approval", ar: "مثال على خطوات المراجعة، من رفع الإعلان حتى الموافقة المشروطة" },
              caption: { en: "The review trail. A person makes the final decision.", ar: "سجل المراجعة. القرار النهائي بيد المراجع." },
              frame: "desktop",
            },
            {
              src: home,
              alt: { en: "SALEEM landing page in English showing a detected claim on an ad", ar: "الصفحة الرئيسية لمنصة سليم بالإنجليزية، ويظهر فيها ادعاء رُصد في إعلان" },
              caption: { en: "The public site in English. Arabic is the default.", ar: "الموقع بالإنجليزية، علمًا أن العربية هي لغته الأساسية." },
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
          caption: { en: "How SALEEM is put together", ar: "مكوّنات سليم" },
          layers: [
            {
              name: { en: "Interface", ar: "الواجهة" },
              nodes: { en: ["React and TanStack Router", "In-browser media preparation", "Arabic RTL + English"], ar: ["React وTanStack Router", "تجهيز الوسائط في المتصفح", "العربية (RTL) والإنجليزية"] },
              link: { en: "Authenticated requests", ar: "طلبات موثّقة" },
            },
            {
              name: { en: "Edge functions", ar: "دوال الخادم" },
              nodes: { en: ["Analysis and transcription", "Rule engine", "Usage limits"], ar: ["التحليل وتحويل الكلام إلى نص", "محرك القواعد", "حدود الاستخدام"] },
              link: { en: "One provider chain for every AI call", ar: "ترتيب واحد للمزوّدين في جميع طلبات الذكاء الاصطناعي" },
            },
            {
              name: { en: "AI providers", ar: "مزوّدو الذكاء الاصطناعي" },
              nodes: { en: ["Gemini, primary", "Gemini, alternative model", "OpenAI, fallback"], ar: ["Gemini، الأساسي", "Gemini، نموذج بديل", "OpenAI، احتياطي"] },
              link: { en: "Findings and evidence", ar: "الملاحظات والأدلة" },
            },
            {
              name: { en: "Data", ar: "البيانات" },
              nodes: { en: ["PostgreSQL with row-level security", "Private file storage"], ar: ["PostgreSQL مع صلاحيات على مستوى الصف", "تخزين ملفات خاص"] },
            },
          ],
        },
      ],
    },
    {
      id: "reliability",
      title: { en: "What happens when the AI fails", ar: "ماذا يحدث إذا تعطّل الذكاء الاصطناعي؟" },
      blocks: [
        {
          type: "prose",
          body: {
            en: ["Model providers time out, run out of quota and return malformed answers. Each kind of failure has a planned response."],
            ar: ["قد يتأخر المزوّد في الرد، أو تنفد حصة الاستخدام، أو تصل إجابة غير صالحة. ولكل حالة من هذه الحالات خطة محددة مسبقًا."],
          },
        },
        {
          type: "table",
          caption: { en: "Failure handling in the provider chain", ar: "التعامل مع أعطال مزوّدي الذكاء الاصطناعي" },
          head: { en: ["When this happens", "SALEEM does this"], ar: ["المشكلة", "ما يفعله سليم"] },
          rows: [
            { en: ["The model is overloaded or too slow", "Moves to the next model at once, then retries with a short wait"], ar: ["النموذج مزدحم أو بطيء", "ينتقل فورًا إلى النموذج التالي، ثم يعيد المحاولة بعد مهلة قصيرة"] },
            { en: ["The quota is finished or a key is invalid", "Skips that provider without waiting"], ar: ["نفاد حصة الاستخدام أو عدم صلاحية المفتاح", "ينتقل إلى مزوّد آخر دون انتظار"] },
            { en: ["The answer does not match the schema", "Asks the same model once more, then moves on"], ar: ["إجابة لا تطابق البنية المطلوبة", "يكرر الطلب مرة واحدة للنموذج نفسه، ثم ينتقل إلى التالي"] },
            { en: ["A provider refuses for safety reasons", "Stops. The request is never passed to another provider"], ar: ["رفض المزوّد الطلب لأسباب تتعلق بسلامة المحتوى", "يتوقف، ولا يرسل الطلب إلى مزوّد آخر"] },
            { en: ["Everything failed", "Shows an error and a retry button, never a made-up result"], ar: ["تعذّر الرد من جميع المزوّدين", "يعرض رسالة خطأ وزرًا لإعادة المحاولة، ولا يختلق نتيجة"] },
          ],
        },
      ],
    },
    {
      id: "performance",
      title: { en: "Half the wait was not the AI", ar: "نصف الانتظار لم يكن بسبب الذكاء الاصطناعي" },
      blocks: [
        {
          type: "prose",
          body: {
            en: [
              "A video check felt slow, so I measured the whole journey from pressing start to seeing the report. About half of the time went to uploading the original file first, calling a distant database, and steps that waited for each other without needing to.",
              "The analysis now starts as soon as frames and audio are ready, the function runs beside the database, and independent steps load side by side. The requests sent to the AI did not change.",
            ],
            ar: [
              "بدا فحص الفيديو بطيئًا، فقستُ الوقت كاملًا من بدء الفحص حتى ظهور التقرير. وتبيّن أن نحو نصفه يضيع في رفع الملف الأصلي أولًا، والاتصال بقاعدة بيانات بعيدة، وخطوات ينتظر بعضها بعضًا بلا داعٍ.",
              "أصبح التحليل يبدأ فور جاهزية اللقطات والصوت، وتعمل الدالة بالقرب من قاعدة البيانات، وتُنفَّذ الخطوات المستقلة بالتوازي. أما الطلبات المرسلة إلى الذكاء الاصطناعي فلم تتغير.",
            ],
          },
        },
        {
          type: "bars",
          caption: { en: "Simulated benchmark: time from start to visible report", ar: "قياس محاكى: الزمن من بدء الفحص حتى ظهور التقرير" },
          unit: { en: "s", ar: "ث" },
          rows: [
            { label: { en: "15-second video", ar: "فيديو مدته 15 ثانية" }, before: 30.9, after: 16.2 },
            { label: { en: "30-second video", ar: "فيديو مدته 30 ثانية" }, before: 50.6, after: 23.2 },
            { label: { en: "30-second video, slower connection", ar: "فيديو مدته 30 ثانية، باتصال أبطأ" }, before: 73.1, after: 38.0 },
          ],
          note: {
            en: "Simulated AI response times and network, with the real application code. These are not production measurements or customer results.",
            ar: "استُخدمت الشيفرة الفعلية للتطبيق مع محاكاة زمن رد الذكاء الاصطناعي وسرعة الشبكة. هذه ليست قياسات من بيئة الإنتاج ولا نتائج عملاء.",
          },
        },
      ],
    },
    {
      id: "testing",
      title: { en: "Testing", ar: "الاختبارات" },
      blocks: [
        {
          type: "results",
          rows: [
            { value: { en: "362", ar: "362" }, label: { en: "frontend tests passed", ar: "اختبارًا ناجحًا للواجهة" } },
            { value: { en: "417", ar: "417" }, label: { en: "backend tests passed, 32 skipped", ar: "اختبارًا ناجحًا للخادم، ولم يُشغَّل 32" } },
            { value: { en: "320", ar: "320" }, label: { en: "database tests passed", ar: "اختبارًا ناجحًا لقاعدة البيانات" } },
            { value: { en: "66", ar: "66" }, label: { en: "browser tests passed", ar: "اختبارًا ناجحًا عبر المتصفح" } },
          ],
          note: {
            en: "Recorded development results from December 2026. The skipped tests need a live stack.",
            ar: "نتائج مسجلة أثناء التطوير في كانون الأول 2026. الاختبارات التي لم تُشغَّل تحتاج إلى بيئة عمل كاملة.",
          },
        },
      ],
    },
    {
      id: "tradeoffs",
      title: { en: "Tradeoffs and limits", ar: "خيارات تقنية وحدود" },
      blocks: [
        {
          type: "decisions",
          items: [
            {
              title: { en: "Fixed rules beside the model", ar: "قواعد ثابتة إلى جانب النموذج" },
              body: {
                en: "Deterministic Arabic checks catch known phrases every time and cost nothing. The model handles what fixed rules cannot see. Two systems take more upkeep than one.",
                ar: "ترصد القواعد العربية الثابتة العبارات المعروفة في كل مرة ودون كلفة، ويتولى النموذج ما لا تستطيع القواعد رصده. وفي المقابل، تحتاج صيانة نظامين إلى جهد أكبر من صيانة نظام واحد.",
              },
            },
            {
              title: { en: "The report waits for the original", ar: "التقرير ينتظر الملف الأصلي" },
              body: {
                en: "Analysis can finish before the upload does. The report still appears only when the original file is stored, because a finding without its source cannot be checked.",
                ar: "قد ينتهي التحليل قبل اكتمال رفع الملف، لكن التقرير لا يظهر إلا بعد حفظ النسخة الأصلية، إذ لا يمكن التحقق من ملاحظة دون الرجوع إلى مصدرها.",
              },
            },
            {
              title: { en: "Advice, not approval", ar: "إرشاد لا موافقة رسمية" },
              body: {
                en: "SALEEM has no official endorsement or certification. Its findings are guidance, some will be wrong, and the decision stays with a person.",
                ar: "لا يحمل سليم اعتمادًا أو موافقة من أي جهة رسمية. ملاحظاته إرشادية وقد يخطئ بعضها، ويبقى القرار النهائي بيد المراجع.",
              },
            },
          ],
        },
      ],
    },
  ],
}
