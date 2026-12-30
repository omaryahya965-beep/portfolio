import type { Project } from "../types"
import auscultation from "@/public/images/projects/medsim/auscultation.webp"
import welcome from "@/public/images/projects/medsim/welcome.webp"
import door from "@/public/images/projects/medsim/door.webp"
import interview from "@/public/images/projects/medsim/interview.webp"
import vitals from "@/public/images/projects/medsim/vitals.webp"
import ecg from "@/public/images/projects/medsim/ecg.webp"
import discussion from "@/public/images/projects/medsim/discussion.webp"
import room from "@/public/images/projects/medsim/room.webp"
import clipSitUp from "@/public/images/projects/medsim/clip-sit-up.webp"
import clipRaise from "@/public/images/projects/medsim/clip-raise-arm.webp"
import clipDoctor from "@/public/images/projects/medsim/clip-doctor-walks.webp"

export const medsim: Project = {
  slug: "medsim-ai",
  tone: "medsim",
  name: { en: "MedSim AI", ar: "MedSim AI" },
  category: { en: "Virtual reality, medical education", ar: "واقع افتراضي، تعليم طبي" },
  tags: ["vr", "ai"],
  year: "2026",
  summary: {
    en: "An immersive training prototype where a medical student talks to a simulated patient, examines him with virtual instruments, and gets structured feedback.",
    ar: "نموذج أولي للتدريب بالواقع الافتراضي، يتحدث فيه طالب الطب مع مريض افتراضي ويفحصه بأدوات افتراضية، ثم يحصل على ملاحظات منظمة حول أدائه.",
  },
  status: { en: "Educational simulation prototype", ar: "نموذج أولي لمحاكاة تعليمية" },
  setting: { en: "Edu-cathon 2026, Birzeit University", ar: "إديوكاثون 2026، جامعة بيرزيت" },
  team: { en: "Team project", ar: "مشروع فريق" },
  role: { en: "Unity developer", ar: "مطوّر Unity" },
  brief: {
    en: [
      "One complete emergency scenario: a patient arrives with chest pain.",
      "The patient and the supervising doctor answer by voice in Palestinian Arabic or English.",
      "The AI speaks, but every medical fact and every score comes from an authored scenario.",
    ],
    ar: [
      "سيناريو طوارئ متكامل: مريض يصل وهو يعاني ألمًا في الصدر.",
      "يتحدث المريض والطبيبة المشرفة باللهجة الفلسطينية أو بالإنجليزية.",
      "يتولى الذكاء الاصطناعي الحوار، أما المعلومات الطبية والدرجات فمصدرها سيناريو مكتوب مسبقًا.",
    ],
  },
  stack: ["Unity", "C#", "OpenXR", "XR Interaction Toolkit", "HTC VIVE Focus 3", "SteamVR", "VIVE Business Streaming", "Node.js", "OpenAI Realtime API"],
  actions: [
    { kind: "source", href: "https://github.com/omaryahya965-beep/MedSim-AI", label: { en: "View source", ar: "الشيفرة المصدرية" } },
  ],
  cover: {
    src: auscultation,
    alt: { en: "Simulated examination room: the patient lies in bed with a stethoscope on his chest and a blood-pressure cuff on his arm, beside a live vitals monitor", ar: "غرفة فحص افتراضية، ومريض مستلقٍ على السرير، على صدره سماعة طبية وعلى ذراعه جهاز قياس الضغط، وبجانبه شاشة العلامات الحيوية" },
    caption: { en: "Listening to the heart. Captured in the running simulation.", ar: "الاستماع إلى القلب. لقطة من المحاكاة أثناء تشغيلها." },
    frame: "desktop",
  },
  sections: [
    {
      id: "context",
      title: { en: "Practice before the first real patient", ar: "التدرّب قبل لقاء أول مريض حقيقي" },
      blocks: [
        {
          type: "prose",
          body: {
            en: [
              "Talking to a patient while examining him, reading a monitor and deciding what to do next is a skill that needs repetition. We wanted a place where a student could do that, get something wrong, and hear about it straight away.",
              "The patient is fictional: a 58-year-old bus driver with heavy chest pain. The scenario is a draft for teaching and has not been clinically validated.",
            ],
            ar: [
              "أن تتحدث مع المريض وأنت تفحصه وتقرأ الشاشة وتقرر الخطوة التالية مهارة لا تُكتسب إلا بالتكرار. لذلك أردنا بيئة يتدرّب فيها الطالب ويخطئ ويعرف خطأه فورًا.",
              "المريض شخصية خيالية: سائق حافلة عمره 58 عامًا يعاني ألمًا شديدًا في الصدر. أما السيناريو فمسودة تعليمية لم تُراجَع سريريًا.",
            ],
          },
        },
      ],
    },
    {
      id: "walkthrough",
      title: { en: "One session, eight stages", ar: "جلسة تدريب من ثماني مراحل" },
      blocks: [
        {
          type: "walkthrough",
          steps: [
            { title: { en: "Patient introduction", ar: "التعريف بالمريض" }, body: { en: "The supervising doctor welcomes the student in the corridor and introduces the case.", ar: "تستقبل الطبيبة المشرفة الطالب في الممر، وتعرّفه بالحالة." }, media: { src: welcome, alt: { en: "Simulated doctor speaking in a corridor beside a sign that reads Birzeit University, Welcome", ar: "طبيبة افتراضية تتحدث في ممر بجانب لافتة جامعة بيرزيت" }, caption: { en: "The corridor", ar: "الممر" }, frame: "desktop" } },
            { title: { en: "Initial assessment", ar: "التقييم الأولي" }, body: { en: "The student opens the door by its handle and takes a first look at the patient and the room.", ar: "يفتح الطالب الباب بمقبضه ويلقي نظرة أولية على المريض والغرفة." }, media: { src: door, alt: { en: "The examination room seen through a half-open door", ar: "غرفة الفحص من خلال باب نصف مفتوح" }, caption: { en: "Entering the room", ar: "دخول الغرفة" }, frame: "desktop" } },
            { title: { en: "Patient interview", ar: "الحوار مع المريض" }, body: { en: "Questions are asked out loud. The patient answers about his pain, history and allergies.", ar: "يطرح الطالب أسئلته بصوته، ويجيب المريض عن الألم وتاريخه المرضي وما لديه من حساسية." }, media: { src: interview, alt: { en: "The patient reclining in bed and looking at the student", ar: "المريض مستلقٍ في السرير وينظر إلى الطالب" }, caption: { en: "The interview", ar: "الحوار مع المريض" }, frame: "desktop" } },
            { title: { en: "Vital signs", ar: "العلامات الحيوية" }, body: { en: "Blood pressure and oxygen appear on the monitor only after the student attaches the cuff and the oximeter.", ar: "لا تظهر قراءتا الضغط والأكسجين على الشاشة إلا بعد أن يثبّت الطالب الجهازين." }, media: { src: vitals, alt: { en: "Blood-pressure cuff attached to the patient's arm with the monitor behind him", ar: "جهاز الضغط على ذراع المريض وخلفه الشاشة" }, caption: { en: "Taking blood pressure", ar: "قياس الضغط" }, frame: "desktop" } },
            { title: { en: "Physical examination", ar: "الفحص السريري" }, body: { en: "The stethoscope works in several heart and lung zones, and each zone has its own sound.", ar: "يمكن وضع السماعة على مواضع عدة للقلب والرئتين، ولكل موضع صوته الخاص." }, media: { src: auscultation, alt: { en: "Stethoscope resting on the patient's chest", ar: "السماعة على صدر المريض" }, caption: { en: "Auscultation", ar: "الفحص بالسماعة" }, frame: "desktop" } },
            { title: { en: "ECG interpretation", ar: "قراءة تخطيط القلب" }, body: { en: "The student records a 12-lead tracing on the ECG cart and reads it.", ar: "يجري الطالب تخطيطًا للقلب من 12 اتجاهًا، ثم يقرؤه." }, media: { src: ecg, alt: { en: "ECG cart with a tracing on its screen", ar: "جهاز تخطيط القلب وعلى شاشته المخطط" }, caption: { en: "The ECG cart", ar: "جهاز التخطيط" }, frame: "desktop" } },
            { title: { en: "Clinical decision", ar: "القرار السريري" }, body: { en: "The student explains what they think is happening and who needs to be called.", ar: "يشرح الطالب تقييمه للحالة، ويحدد من يجب الاتصال به." }, media: { src: discussion, alt: { en: "The supervising doctor standing beside the bed during the discussion", ar: "الطبيبة المشرفة بجانب السرير أثناء النقاش" }, caption: { en: "Discussion", ar: "النقاش" }, frame: "desktop" } },
            { title: { en: "Scoring and debrief", ar: "التقييم والمراجعة" }, body: { en: "A 24-item rubric scores the session, and the doctor gives spoken feedback.", ar: "تُقيَّم الجلسة وفق 24 معيارًا، ثم تقدّم الطبيبة ملاحظاتها صوتيًا." }, media: { src: room, alt: { en: "Overview of the examination room with the doctor and the patient", ar: "مشهد عام لغرفة الفحص وفيها الطبيبة والمريض" }, caption: { en: "End of session", ar: "نهاية الجلسة" }, frame: "desktop" } },
          ],
        },
      ],
    },
    {
      id: "motion",
      title: { en: "Characters that follow instructions", ar: "شخصيات تستجيب لما تطلبه" },
      blocks: [
        {
          type: "prose",
          body: {
            en: ["A student can say “sit up and raise your left arm” in Arabic or English. The model may only propose actions from a fixed list. A deterministic check then accepts, clarifies or declines each one, and the real result goes back into the conversation."],
            ar: ["يمكن للطالب أن يقول «اقعد شوي وارفع إيدك الشمال» أو ما يقابلها بالإنجليزية. يقترح النموذج حركات من قائمة محددة فقط، ثم تقرر قواعد ثابتة قبول الحركة أو الاستيضاح عنها أو رفضها، وتنعكس النتيجة الفعلية على الحوار."],
          },
        },
        {
          type: "clips",
          items: [
            { src: "/videos/medsim/sit-up.mp4", poster: clipSitUp, title: { en: "The patient sits up when asked", ar: "المريض يعتدل في جلسته عند الطلب" } },
            { src: "/videos/medsim/raise-arm.mp4", poster: clipRaise, title: { en: "Raising an arm with the cuff attached", ar: "رفع الذراع وجهاز الضغط مثبت عليها" } },
            { src: "/videos/medsim/doctor-walks.mp4", poster: clipDoctor, title: { en: "The doctor walks to the student", ar: "الطبيبة تتجه إلى الطالب" } },
          ],
          note: { en: "Short silent captures from the running application.", ar: "مقاطع قصيرة صامتة سُجّلت من التطبيق أثناء تشغيله." },
        },
      ],
    },
    {
      id: "architecture",
      title: { en: "Architecture", ar: "بنية النظام" },
      blocks: [
        {
          type: "layers",
          caption: { en: "From a spoken question to an answer", ar: "من سؤال الطالب إلى إجابة المريض" },
          layers: [
            { name: { en: "Headset or desktop", ar: "النظارة أو الحاسوب" }, nodes: { en: ["Unity scene", "XR Interaction Toolkit", "Physical instruments"], ar: ["مشهد Unity", "XR Interaction Toolkit", "أدوات تُمسك باليد"] }, link: { en: "Voice and event ids, never medical text", ar: "الصوت ومعرّفات الأحداث فقط، دون نصوص طبية" } },
            { name: { en: "Node.js proxy", ar: "وسيط Node.js" }, nodes: { en: ["Loads the authored scenario", "Checks every generated sentence", "Keeps API keys off the client"], ar: ["يحمّل السيناريو المكتوب", "يفحص كل جملة مولّدة", "يحفظ مفاتيح الخدمة خارج التطبيق"] }, link: { en: "Realtime speech", ar: "صوت مباشر" } },
            { name: { en: "AI provider", ar: "مزوّد الذكاء الاصطناعي" }, nodes: { en: ["Speech understanding", "Voice of each character"], ar: ["فهم الكلام", "صوت كل شخصية"] } },
          ],
        },
        {
          type: "decisions",
          items: [
            { title: { en: "The AI cannot invent medicine", ar: "لا مجال لاختلاق معلومات طبية" }, body: { en: "A generated line is accepted only if every number and clinical term in it exists in the approved scenario. Otherwise the character says an authored line.", ar: "لا تُقبل الجملة المولّدة إلا إذا ورد كل رقم ومصطلح طبي فيها في السيناريو المعتمد. وإلا، تقول الشخصية جملة مكتوبة مسبقًا." } },
            { title: { en: "Scoring is deterministic", ar: "تقييم وفق قواعد ثابتة" }, body: { en: "Scores come from physical events and rule-based matching. Anything only the model noticed is marked for an instructor to review.", ar: "تُحسب الدرجات من تصرفات الطالب الفعلية ومن مطابقتها بقواعد محددة. أما ما يلاحظه النموذج وحده، فيُحال إلى المدرّس لمراجعته." } },
            { title: { en: "It works without the AI", ar: "تستمر الجلسة دون الذكاء الاصطناعي" }, body: { en: "If the service is unavailable the session continues with subtitles only, and says so on screen.", ar: "إذا انقطعت الخدمة، تتواصل الجلسة بالنصوص المكتوبة فقط، مع تنبيه يظهر على الشاشة." } },
          ],
        },
      ],
    },
    {
      id: "limits",
      title: { en: "Where it stands", ar: "أين وصل المشروع" },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "It is an educational prototype. It does not diagnose, and it does not certify competence.",
              "It targets the HTC VIVE Focus 3 through OpenXR. The latest build has been checked on desktop, and full testing on the headset is still to be done.",
              "Short colloquial commands are sometimes misheard. The patient then asks instead of guessing.",
            ],
            ar: [
              "نموذج أولي للتعليم، لا يشخّص الأمراض ولا يمنح شهادة كفاءة.",
              "صُمّم لنظارة HTC VIVE Focus 3 عبر OpenXR. جُرّبت النسخة الأخيرة على الحاسوب، ولم يُجرَ بعد اختبارها الكامل على النظارة.",
              "قد يخطئ النظام أحيانًا في فهم العبارات العامية القصيرة، فيطلب المريض التوضيح بدلًا من التخمين.",
            ],
          },
        },
      ],
    },
  ],
}
