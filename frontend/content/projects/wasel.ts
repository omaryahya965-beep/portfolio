import type { Project } from "../types"
import passengerMap from "@/public/images/projects/wasel/passenger-map.webp"
import routePicker from "@/public/images/projects/wasel/route-picker.webp"

export const wasel: Project = {
  slug: "wasel",
  tone: "wasel",
  name: { en: "Wasel", ar: "واصل" },
  altName: { en: "واصل", ar: "Wasel" },
  category: { en: "Mobile, real-time systems", ar: "تطبيقات الهاتف، أنظمة الوقت الفعلي" },
  tags: ["mobile", "full-stack"],
  year: "2026",
  summary: {
    en: "A mobile app that lets passengers and shared taxi drivers on the same fixed line see each other in real time.",
    ar: "تطبيق هاتف يعرض للركاب وسائقي السرفيس مواقع بعضهم على الخط نفسه مباشرة.",
  },
  status: { en: "Working MVP", ar: "نسخة أولية تعمل (MVP)" },
  setting: { en: "Independent project", ar: "مشروع مستقل" },
  team: { en: "Individual work", ar: "عمل فردي" },
  role: { en: "Mobile and backend developer", ar: "مطوّر تطبيقات هاتف وأنظمة خلفية" },
  brief: {
    en: [
      "A passenger presses “I'm here” and appears on the map of every driver on that line.",
      "Live updates over WebSockets, with PostGIS deciding who is inside the service area.",
      "Adding a new taxi line takes data, not code.",
    ],
    ar: [
      "يضغط الراكب «أنا هون»، فيظهر على خريطة كل سائق يعمل على الخط.",
      "تحديثات مباشرة عبر WebSockets، مع استخدام PostGIS لتحديد من يقع داخل منطقة الخدمة.",
      "يمكن إضافة خط جديد بإدخال بياناته فقط، دون تعديل الشيفرة.",
    ],
  },
  stack: ["Flutter", "Riverpod", "OpenStreetMap", "Django", "Django REST Framework", "Django Channels", "PostgreSQL", "PostGIS", "Redis", "JWT"],
  actions: [
    { kind: "source", href: "https://github.com/omaryahya965-beep/taxi", label: { en: "View source", ar: "الشيفرة المصدرية" } },
  ],
  cover: {
    src: passengerMap,
    alt: { en: "Wasel passenger screen: a street map with the current location and an orange button to announce you are waiting", ar: "شاشة الراكب في واصل، وفيها خريطة الشوارع والموقع الحالي وزر برتقالي للإبلاغ عن الانتظار" },
    caption: { en: "Passenger view, development build.", ar: "شاشة الراكب من نسخة التطوير." },
    frame: "phone",
  },
  sections: [
    {
      id: "problem",
      title: { en: "Two people looking for each other", ar: "راكب وسائق يبحث كل منهما عن الآخر" },
      blocks: [
        {
          type: "prose",
          body: {
            en: [
              "Shared taxis in Ramallah follow fixed lines. A passenger waits at the side of the road without knowing whether a car is two minutes away or twenty. A driver circles without knowing where people are standing.",
              "Ride-hailing apps assume a private trip to any address. A shared line needs something simpler: show each side where the other one is, on this line and in this direction.",
            ],
            ar: [
              "تسير سيارات السرفيس في رام الله على خطوط ثابتة. ينتظر الراكب على جانب الطريق دون أن يعرف هل ستصل السيارة بعد دقيقتين أم عشرين، ويتنقّل السائق دون أن يعرف أين ينتظر الركاب.",
              "تفترض تطبيقات طلب السيارات رحلة خاصة إلى أي عنوان. أما خط السرفيس فيحتاج إلى حل أبسط: أن يرى كل طرف موقع الآخر على الخط نفسه وفي الاتجاه نفسه.",
            ],
          },
        },
      ],
    },
    {
      id: "line",
      title: { en: "The Ramallah to Batin Al-Hawa line", ar: "خط رام الله – بطن الهوى" },
      blocks: [
        { type: "route" },
        {
          type: "prose",
          body: {
            en: [
              "This is the real geometry the app uses, drawn from the project's route data. The shaded streets are the service area. A driver or passenger outside it cannot join the line.",
            ],
            ar: [
              "هذا هو المسار الفعلي الذي يستخدمه التطبيق، مرسومًا من بيانات المشروع. تمثّل الشوارع المظللة منطقة الخدمة، ولا يمكن لمن هو خارجها الانضمام إلى الخط، سائقًا كان أم راكبًا.",
            ],
          },
        },
      ],
    },
    {
      id: "product",
      title: { en: "The app", ar: "التطبيق" },
      blocks: [
        {
          type: "gallery",
          items: [
            { src: routePicker, alt: { en: "Screen for choosing a taxi line, in Arabic", ar: "شاشة اختيار خط السرفيس" }, caption: { en: "Choosing a line.", ar: "اختيار الخط." }, frame: "phone" },
            { src: passengerMap, alt: { en: "Passenger map with a button to announce waiting", ar: "خريطة الراكب وزر الإبلاغ عن الانتظار" }, caption: { en: "The passenger map.", ar: "خريطة الراكب." }, frame: "phone" },
          ],
        },
        {
          type: "list",
          items: {
            en: [
              "Passengers do not create an account. The server gives them a temporary guest session.",
              "Drivers sign in, start a shift, and can signal that they are heading to a passenger.",
              "Changing line or switching role cancels a waiting request immediately.",
            ],
            ar: [
              "لا يحتاج الراكب إلى إنشاء حساب، بل يحصل على جلسة ضيف مؤقتة.",
              "يسجّل السائق دخوله ويبدأ مناوبته، ويمكنه إبلاغ الراكب بأنه في طريقه إليه.",
              "يُلغى طلب الانتظار فورًا عند تغيير الخط أو تبديل الدور.",
            ],
          },
        },
      ],
    },
    {
      id: "architecture",
      title: { en: "Architecture", ar: "بنية النظام" },
      blocks: [
        {
          type: "layers",
          caption: { en: "A snapshot first, then live changes", ar: "الوضع الحالي أولًا، ثم التحديثات المباشرة" },
          layers: [
            { name: { en: "Flutter app", ar: "تطبيق Flutter" }, nodes: { en: ["Passenger view", "Driver view", "OpenStreetMap tiles"], ar: ["شاشة الراكب", "شاشة السائق", "خرائط OpenStreetMap"] }, link: { en: "REST snapshot, then WebSocket events", ar: "الوضع الحالي عبر REST، ثم التحديثات عبر WebSocket" } },
            { name: { en: "Django", ar: "Django" }, nodes: ["Django REST Framework", "Django Channels", "Scheduler"], link: { en: "Events are sent after the database commits", ar: "تُرسل التحديثات بعد حفظ البيانات" } },
            { name: { en: "Data", ar: "البيانات" }, nodes: ["PostgreSQL + PostGIS", "Redis"] },
          ],
        },
      ],
    },
    {
      id: "decisions",
      title: { en: "Small rules that keep the map honest", ar: "قواعد بسيطة تحافظ على دقة الخريطة" },
      blocks: [
        {
          type: "decisions",
          items: [
            { title: { en: "A five-minute grace period", ar: "مهلة خمس دقائق" }, body: { en: "The passenger's phone sends a heartbeat about every 20 to 30 seconds. If it stops, the marker stays for five minutes and then disappears, so a short signal loss does not remove someone who is still waiting.", ar: "يرسل هاتف الراكب إشارة كل 20 إلى 30 ثانية تقريبًا. وإذا توقفت، تبقى علامته على الخريطة خمس دقائق قبل أن تختفي، حتى لا يخفي انقطاع قصير راكبًا ما زال ينتظر." } },
            { title: { en: "Location only for those who need it", ar: "الموقع لمن يحتاجه فقط" }, body: { en: "The shared event for a new passenger carries no coordinates. The exact point is sent separately, only to drivers who are on shift on that line and inside its area.", ar: "لا يتضمن الإشعار العام بوجود راكب جديد إحداثيات موقعه. يُرسل الموقع الدقيق على حدة إلى السائقين المناوبين على الخط والموجودين داخل منطقته فقط." } },
            { title: { en: "The first driver wins", ar: "الأولوية لمن يستجيب أولًا" }, body: { en: "Two drivers can tap the same passenger at the same moment. Row locks and a unique constraint in PostgreSQL make sure only one of them succeeds, and the other sees why.", ar: "قد يختار سائقان الراكب نفسه في اللحظة ذاتها. تضمن آليات القفل والقيود الفريدة في PostgreSQL قبول طلب واحد فقط، ويظهر للسائق الآخر سبب الرفض." } },
            { title: { en: "Heavy geometry is prepared in advance", ar: "الحسابات الجغرافية المعقدة تُجهّز مسبقًا" }, body: { en: "Building the area of a real line takes five to six seconds, so it is computed once when an operator changes it and stored. No user request ever waits for it.", ar: "يستغرق حساب منطقة الخط من خمس إلى ست ثوانٍ، لذلك يُجرى مرة واحدة عند تعديل الخط وتُحفظ نتيجته، فلا ينتظره أي مستخدم." } },
          ],
        },
        {
          type: "results",
          rows: [
            { value: { en: "149", ar: "149" }, label: { en: "Flutter tests passed", ar: "اختبارًا ناجحًا لتطبيق Flutter" } },
            { value: { en: "145", ar: "145" }, label: { en: "backend tests passed", ar: "اختبارًا ناجحًا للخادم" } },
          ],
          note: { en: "Recorded development results.", ar: "نتائج مسجلة أثناء التطوير." },
        },
      ],
    },
    {
      id: "adoption",
      title: { en: "What the code cannot solve alone", ar: "ما لا تحلّه البرمجة وحدها" },
      blocks: [
        {
          type: "prose",
          body: {
            en: [
              "A map like this is only useful when both sides are on it. A passenger who opens it twice and sees no cars will not open it a third time. Any real launch would start with the drivers of one line, before asking passengers to install anything.",
              "Wasel has no operating driver network and has not been launched commercially. It proves the technical part works.",
            ],
            ar: [
              "لا تفيد خريطة كهذه إلا إذا استخدمها الطرفان. فالراكب الذي يفتح التطبيق مرتين ولا يجد سيارات لن يفتحه مرة ثالثة. لذلك ينبغي أن يبدأ أي إطلاق فعلي بسائقي خط واحد، قبل دعوة الركاب إلى تثبيت التطبيق.",
              "لم يُطلق واصل تجاريًا، ولا توجد حاليًا شبكة سائقين تعمل عليه. ما يثبته المشروع هو أن الجانب التقني يعمل.",
            ],
          },
        },
      ],
    },
  ],
}
