export type ReelSubCategory = "All Reels" | "AI Reels" | "Filmed & Edited";

export interface ReelItem {
  id: string;
  title: string;
  subtitle: string;
  subCategory: Exclude<ReelSubCategory, "All Reels">;
  aspect: "9:16";
  duration: string;
  thumbnail: string;
  videoSrc: string;
  tags: string[];
  clientOrBrief: string;
  sizeMB: number;
}

export type PhotoCategory =
  | "All"
  | "Products"
  | "Furniture & Interiors"
  | "Events"
  | "Weddings";

export interface PhotoItem {
  id: string;
  title: string;
  category: Exclude<PhotoCategory, "All">;
  image: string;
  width: number;
  height: number;
  aspectClass: string;
  orientation: "landscape" | "portrait";
}

export type LocalizedText = {
  en: string;
  ar: string;
};

export interface ReelLocalizedMeta {
  title: LocalizedText;
  subtitle: LocalizedText;
  badge: LocalizedText;
  tags: { en: string[]; ar: string[] };
}

export interface EditingComparisonItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  tools: string[];
  beforeImage: string;
  afterImage: string;
  aspectClass: string;
}

export interface CapabilityColumn {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  tools: LocalizedText[];
}

export const PROFILE = {
  email: "saif.elmansi@gmail.com",
  phone: "+201110240042",
  phoneDisplay: "+20 111 024 0042",
  whatsappUrl:
    "https://wa.me/201110240042?text=" +
    encodeURIComponent(
      "Hi Saif, I saw your portfolio and would like to discuss a project."
    ),
  whatsappUrlAr:
    "https://wa.me/201110240042?text=" +
    encodeURIComponent(
      "أهلاً سيف، شفت أعمالك وحابب نتكلم بخصوص تعاون في مشروع."
    ),
  handle: "@saif.elmansi",
  location: {
    en: "Giza, Egypt",
    ar: "الجيزة، مصر",
  },
};

export const CAFE_FOOD_PHOTO_IDS = new Set([
  "product-02",
  "product-03",
  "product-04",
]);

export const FEATURED_PHOTO_ORDER = [
  "product-06",
  "product-04",
  "product-07",
  "furniture-05",
  "product-02",
  "product-01",
  "event-26",
  "wedding-24",
  "product-03",
  "furniture-01",
  "product-05",
  "event-15",
];

export const REEL_LOCALIZATION: Record<string, ReelLocalizedMeta> = {
  "comp-14": {
    title: {
      en: "The Gate — Startup & Tech Investment",
      ar: "ذا جيت — ريل للشركات الناشئة والاستثمار",
    },
    subtitle: {
      en: "AI presenter reel with clean typography, natural voice, and warm studio framing.",
      ar: "فيديو متحدث بالذكاء الاصطناعي مع كتابة واضحة وإضاءة استوديو دافئة.",
    },
    badge: {
      en: "AI Commercial Reel",
      ar: "ريل بالذكاء الاصطناعي",
    },
    tags: {
      en: ["AI Video", "Voiceover", "The Gate"],
      ar: ["ذكاء اصطناعي", "تعليق صوتي", "ذا جيت"],
    },
  },
  "commercial-final": {
    title: {
      en: "Ruh Esim — Perfume Commercial",
      ar: "عطور روح إسم — إعلان عطور شرقية",
    },
    subtitle: {
      en: "Warm candle-lit mood highlighting glass details, oud notes, and sound design.",
      ar: "أجواء إضاءة دافئة تبرز تفاصيل الزجاجة والعود مع مؤثرات صوتية متناسقة.",
    },
    badge: {
      en: "Product Showcase",
      ar: "عرض منتجات",
    },
    tags: {
      en: ["Perfume Ad", "AI Visuals", "Sound Mix"],
      ar: ["إعلان عطور", "مشاهد ذكاء اصطناعي", "مؤثرات صوتية"],
    },
  },
  "motion-comp-01": {
    title: {
      en: "DU Orange Nectar — Character Spot",
      ar: "عصير DU — إعلان شخصية كرتونية",
    },
    subtitle: {
      en: "Playful 3D character spot blending local heritage visuals with upbeat pacing.",
      ar: "فيديو دعائي بشخصية ثلاثية الأبعاد يدمج الطابع التراثي مع حركة مرحة.",
    },
    badge: {
      en: "AI Character Reel",
      ar: "شخصيات بالذكاء الاصطناعي",
    },
    tags: {
      en: ["3D Style", "AI Video", "Transitions"],
      ar: ["طابع ثلاثي الأبعاد", "ذكاء اصطناعي", "انتقالات"],
    },
  },
  "el-salam-hotel-red22": {
    title: {
      en: "RED 22 El Salam — Hotel Suites",
      ar: "فندق السلام RED 22 — أجنحة فندقية",
    },
    subtitle: {
      en: "Hospitality reel introducing facade details and hotel apartments in Salalah.",
      ar: "ريل تعريفي يبرز واجهة الفندق وتفاصيل الشقق الفندقية في صلالة.",
    },
    badge: {
      en: "Hospitality Reel",
      ar: "ريل فندقي",
    },
    tags: {
      en: ["Hotels", "Property", "9:16 Reel"],
      ar: ["فنادق", "عقارات", "ريلز 9:16"],
    },
  },
  "brand-cut-02": {
    title: {
      en: "Visual Comparison — Split-Screen Story",
      ar: "مقارنة بصرية — ريل الشاشة المقسومة",
    },
    subtitle: {
      en: "Side-by-side storytelling built to deliver the message clearly in 30 seconds.",
      ar: "فكرة مبسطة بالشاشة المقسومة لتوصيل الرسالة الإعلانية بوضوح في ٣٠ ثانية.",
    },
    badge: {
      en: "AI Storytelling",
      ar: "فكرة إعلانية",
    },
    tags: {
      en: ["Split-Screen", "AI Video", "Short Cut"],
      ar: ["شاشة مقسومة", "ذكاء اصطناعي", "مونتاج قصير"],
    },
  },
  "red-19": {
    title: {
      en: "RED 19 — Sunset Building Reveal",
      ar: "RED 19 — واجهة معمارية وقت الغروب",
    },
    subtitle: {
      en: "Golden-hour architectural view paired with smooth camera motion and editing.",
      ar: "لقطات معمارية وقت الغروب مع حركة كاميرا هادئة ومونتاج نظيف.",
    },
    badge: {
      en: "Property Showcase",
      ar: "إعلان عقاري وفندقي",
    },
    tags: {
      en: ["Architecture", "AI Motion", "Hospitality"],
      ar: ["واجهات معمارية", "حركة بصرية", "ضيافة"],
    },
  },
  "poc-02": {
    title: {
      en: "Regional Presenter — Brand Intro",
      ar: "متحدث إعلاني — تقديم براند",
    },
    subtitle: {
      en: "Clean presenter reel with natural Arabic voice sync and warm interior backdrop.",
      ar: "فيديو تقديمي بمتحدث وصوت عربي طبيعي مع خلفية داخلية هادئة.",
    },
    badge: {
      en: "AI Presenter",
      ar: "متحدث بالذكاء الاصطناعي",
    },
    tags: {
      en: ["Spokesperson", "Voice Sync", "9:16"],
      ar: ["متحدث إعلاني", "مزامنة صوت", "9:16"],
    },
  },
  "red-07": {
    title: {
      en: "RED 7 — Evening Suites Showcase",
      ar: "RED 7 — شقق فندقية في صلالة",
    },
    subtitle: {
      en: "Dusk exterior lighting and calm pacing tailored for hospitality ads.",
      ar: "إضاءة مسائية للواجهة مع إيقاع مونتاج مناسب لإعلانات الضيافة.",
    },
    badge: {
      en: "Hospitality Ad",
      ar: "إعلان ضيافة",
    },
    tags: {
      en: ["Salalah", "Hospitality", "Dusk Look"],
      ar: ["صلالة", "شقق فندقية", "إضاءة مسائية"],
    },
  },
  "red-08": {
    title: {
      en: "RED 8 — Salalah Stays Hook",
      ar: "RED 8 — إعلان إقامة في صلالة",
    },
    subtitle: {
      en: "Direct opening question hook leading straight into property exterior shots.",
      ar: "بداية سريعة تجذب الانتباه تليها لقطات واضحة للمبنى والموقع.",
    },
    badge: {
      en: "Social Ad Hook",
      ar: "إعلان سوشيال",
    },
    tags: {
      en: ["Hook Intro", "Property Ad", "9:16"],
      ar: ["بداية خاطفة", "إعلان عقاري", "9:16"],
    },
  },
  "commercial-reel-04": {
    title: {
      en: "Spire Dental Clinic — Dr. Ahmed Hassanein",
      ar: "عيادة Spire — د. أحمد حسنين",
    },
    subtitle: {
      en: "On-location clinic filming with clean wireless audio, lighting, and color balance.",
      ar: "تصوير ميداني داخل العيادة مع ضبط الإضاءة ونقاء الصوت وتصحيح الألوان.",
    },
    badge: {
      en: "On-Location Shoot & Edit",
      ar: "تصوير ومونتاج ميداني",
    },
    tags: {
      en: ["Camera Shoot", "Clean Audio", "Simple Edit"],
      ar: ["تصوير كاميرا", "صوت نقي", "مونتاج وتلوين"],
    },
  },
  "commercial-reel-02": {
    title: {
      en: "Creator Talking-Head Reel",
      ar: "ريل محتوى متحدث للسوشيال ميديا",
    },
    subtitle: {
      en: "Natural skin tones, soft indoor lighting, and tight conversational cuts.",
      ar: "إضاءة داخلية ناعمة وألوان بشرة طبيعية مع تقطيع مونتاج سلس.",
    },
    badge: {
      en: "Simple Edit & Color",
      ar: "تصوير ومونتاج",
    },
    tags: {
      en: ["Talking-Head", "Color Balance", "9:16"],
      ar: ["محتوى متحدث", "تظبيط ألوان", "9:16"],
    },
  },
};

export const EDITING_COMPARISONS: EditingComparisonItem[] = [
  {
    id: "perfume-retouch",
    title: {
      en: "Studio Perfume — Manual Retouching & Lighting",
      ar: "تصوير عطور — ريتاتش يدوي وتظبيط الإضاءة",
    },
    subtitle: {
      en: "Hand-cleaned glass reflections, dust removal, and crisp tonal contrast in Photoshop & Camera Raw.",
      ar: "تنظيف انعكاسات الزجاج والشوائب يدوياً مع موازنة التباين والإضاءة باستخدام Photoshop و Camera Raw.",
    },
    tools: ["Adobe Photoshop", "Camera Raw"],
    beforeImage: "/portfolio/editing/perfume-before.webp",
    afterImage:
      "/portfolio/products/747099234_1035270735710493_5915888408787146556_n.webp",
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "cafe-color-grade",
    title: {
      en: "Cafe & Dessert — Manual Color Grading",
      ar: "حلويات وكافيهات — تصحيح وتلوين يدوي",
    },
    subtitle: {
      en: "Bringing out natural warm caramel tones, shadow depth, and appetizing texture from the raw frame.",
      ar: "إبراز درجات الألوان الدافئة وعمق الظلال وتفاصيل القوام يدوياً من ملف الكاميرا الخام.",
    },
    tools: ["Camera Raw", "Adobe Photoshop"],
    beforeImage: "/portfolio/editing/dessert-before.webp",
    afterImage:
      "/portfolio/products/472721143_605506845762786_781030843386268078_n.webp",
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "skincare-retouch",
    title: {
      en: "Commercial Product — Clean Backdrop & Color Balance",
      ar: "منتجات عناية — تنقية الخلفية وموازنة الألوان",
    },
    subtitle: {
      en: "Manual surface cleanup, accurate packaging colors, and balanced highlights.",
      ar: "تنقية خلفية الاستوديو يدوياً وضبط دقة ألوان العبوة وتوزيع الإضاءة.",
    },
    tools: ["Adobe Photoshop", "Camera Raw"],
    beforeImage: "/portfolio/editing/sunscreen-before.webp",
    afterImage:
      "/portfolio/products/771892681_1057402390163994_5293752217491420940_n.webp",
    aspectClass: "aspect-[3/2]",
  },
];

export const CAPABILITY_COLUMNS: CapabilityColumn[] = [
  {
    id: "adobe-editing",
    title: {
      en: "Adobe Creative Suite & Editing",
      ar: "برامج أدوبي والمونتاج وتعديل الصور",
    },
    description: {
      en: "Adobe Photoshop, Premiere Pro, Camera Raw, Illustrator, InDesign & DaVinci Resolve — manual retouching, color grading, and video editing.",
      ar: "أدوبي فوتوشوب، بريمير برو، كاميرا رو، إليستريتور، إن ديزاين، ودافينشي ريزولف — تعديل الصور يدوياً، تصحيح الألوان، والمونتاج.",
    },
    tools: [
      { en: "Adobe Photoshop", ar: "Adobe Photoshop" },
      { en: "Premiere Pro", ar: "Premiere Pro" },
      { en: "Camera Raw", ar: "Camera Raw" },
      { en: "Illustrator", ar: "Illustrator" },
      { en: "InDesign", ar: "InDesign" },
      { en: "DaVinci Resolve", ar: "DaVinci Resolve" },
    ],
  },
  {
    id: "ai-video-audio",
    title: {
      en: "AI Video & Audio Production",
      ar: "صناعة الفيديو والصوت بالذكاء الاصطناعي",
    },
    description: {
      en: "Magnific AI, Krea AI, Topaz Labs, Kling, Google Flow, ElevenLabs — generating commercial visuals, AI voiceovers, and high-resolution video workflows.",
      ar: "أدوات Magnific AI و Krea AI و Topaz و Kling و Google Flow و ElevenLabs — توليد المشاهد الإعلانية، التعليق الصوتي، ورفع جودة الفيديو والصور.",
    },
    tools: [
      { en: "Magnific AI", ar: "Magnific AI" },
      { en: "Krea AI", ar: "Krea AI" },
      { en: "Topaz Labs", ar: "Topaz Labs" },
      { en: "Kling", ar: "Kling" },
      { en: "Google Flow", ar: "Google Flow" },
      { en: "ElevenLabs", ar: "ElevenLabs" },
    ],
  },
  {
    id: "prompt-llm-integration",
    title: {
      en: "Prompt Engineering, LLMs & AI Integration",
      ar: "هندسة الأوامر وربط أنظمة الذكاء الاصطناعي",
    },
    description: {
      en: "Prompt Engineering Instructor, ChatGPT, Gemini, and hands-on code familiarity — integrating LLMs, voice tools (ElevenLabs), and video AI pipelines into seamless end-to-end production workflows.",
      ar: "مدرب هندسة أوامر (Prompt Engineering)، التعامل الاحترافي مع ChatGPT و Gemini والكود — وربط (Integration) أدوات الذكاء الاصطناعي والصوت (ElevenLabs) والفيديو في منظومة عمل متكاملة.",
    },
    tools: [
      {
        en: "Prompt Engineering Instructor",
        ar: "مدرب هندسة أوامر (Prompt Engineering)",
      },
      { en: "ChatGPT & Gemini", ar: "ChatGPT و Gemini" },
      {
        en: "Code & Workflow Integration",
        ar: "الكود وربط الأنظمة (Integration)",
      },
      {
        en: "LLM + Voice + Video Pipelines",
        ar: "منظومة الصوت والفيديو الذكية",
      },
    ],
  },
  {
    id: "camera-systems",
    title: {
      en: "Camera Systems & Stabilization",
      ar: "أنظمة الكاميرات والتصوير",
    },
    description: {
      en: "Proficient with Nikon, Canon, and Sony camera systems, iPhone Mobile Filmmaking, and Gimbal Stabilization.",
      ar: "إجادة التعامل مع كاميرات نيكون، كانون، وسوني، التصوير بالآيفون، واستخدام الجيمبل للتثبيت.",
    },
    tools: [
      { en: "Nikon, Canon & Sony", ar: "كاميرات نيكون وكانون وسوني" },
      { en: "iPhone Mobile Filmmaking", ar: "التصوير بالآيفون" },
      { en: "Gimbal Stabilization", ar: "استخدام الجيمبل للتثبيت" },
    ],
  },
];

export const UI_COPY = {
  nav: {
    logo: { en: "Saif", ar: "سيف" },
    location: { en: "Giza, Egypt", ar: "الجيزة، مصر" },
    reels: { en: "Reels", ar: "الريلز" },
    editing: { en: "Retouching", ar: "تعديل الصور" },
    photography: { en: "Photography", ar: "التصوير" },
    skills: { en: "Tools & Skills", ar: "الأدوات والمهارات" },
    contactCta: { en: "Contact", ar: "تواصل معي" },
  },
  hero: {
    badge: {
      en: "Based in Giza, Egypt",
      ar: "الجيزة، مصر",
    },
    name: {
      en: "Saif Mohamed",
      ar: "سيف محمد",
    },
    subtitle: {
      en: "Photographer, AI Video Creator & Photo Editor",
      ar: "مصور، صانع فيديوهات وريلز بالذكاء الاصطناعي، ومعدّل صور",
    },
    tagline: {
      en: "I shoot product, food, and event photography, produce vertical AI and live-action reels, and retouch photos by hand for clean, natural color.",
      ar: "أعمل في تصوير المنتجات والكافيهات والفعاليات، وصناعة فيديوهات الريلز الميدانية وبالذكاء الاصطناعي، مع تعديل الصور وتصحيح ألوانها يدوياً بعناية.",
    },
    exploreBtn: {
      en: "Explore Work",
      ar: "استعرض أعمالي",
    },
    collabBtn: {
      en: "Let's Work Together",
      ar: "تواصل للتعاون",
    },
    portraitCaption: {
      en: "Photography • Reels • Retouching",
      ar: "تصوير • ريلز • تعديل صور",
    },
    stats: [
      {
        value: {
          en: "40+ Reels & AI Videos",
          ar: "+40 ريل وفيديو بالذكاء الاصطناعي",
        },
        label: {
          en: "Commercial & Short-Form Video",
          ar: "إعلانات ومحتوى فيديو قصير",
        },
      },
      {
        value: {
          en: "10,000+ Photos Shot",
          ar: "+10,000 صورة تم تصويرها",
        },
        label: {
          en: "Products, Cafes & Events",
          ar: "منتجات، كافيهات وإيفنتات",
        },
      },
      {
        value: {
          en: "Manual Retouch",
          ar: "تعديل وتلوين يدوي",
        },
        label: {
          en: "Photoshop & Camera Raw",
          ar: "Photoshop و Camera Raw",
        },
      },
    ],
  },
  reels: {
    eyebrow: {
      en: "Vertical Video (9:16)",
      ar: "أعمال الفيديو القصير (9:16)",
    },
    title: {
      en: "Reels & Commercial Spots",
      ar: "الريلز والفيديوهات القصيرة",
    },
    hint: {
      en: "Hover to preview • Click to watch with sound",
      ar: "مرّر للمعاينة الصامتة • اضغط للمشاهدة بالصوت",
    },
    tabs: {
      all: { en: "All Reels", ar: "كل الريلز" },
      ai: { en: "AI Commercial Reels", ar: "ريلز بالذكاء الاصطناعي" },
      filmed: { en: "Filmed & Edited", ar: "تصوير ومونتاج ميداني" },
    },
    modalSoundOn: { en: "Sound On", ar: "الصوت مفعّل" },
    modalSoundOff: { en: "Muted", ar: "صامت" },
    modalCollabBtn: { en: "Let's Work Together", ar: "تواصل للتعاون" },
  },
  editing: {
    eyebrow: {
      en: "Hand-Crafted Post-Production",
      ar: "معالجة يدوية للألوان والإضاءة",
    },
    title: {
      en: "Manual Retouching & Color Grading",
      ar: "تعديل الصور وتصحيح الألوان يدوياً",
    },
    description: {
      en: "Move the slider to compare the raw camera shot with the final hand-retouched image—cleaned, balanced, and color-graded manually in Adobe Photoshop and Camera Raw.",
      ar: "حرّك المؤشر لمقارنة لقطة الكاميرا الخام بالنتيجة النهائية بعد تنظيف التفاصيل وضبط الإضاءة وتصحيح الألوان يدوياً باستخدام Adobe Photoshop و Camera Raw.",
    },
    beforeLabel: { en: "Before • Raw Frame", ar: "قبل • الصورة الخام" },
    afterLabel: {
      en: "After • Manual Retouch & Grade",
      ar: "بعد • تعديل وتلوين يدوي",
    },
    dragHint: {
      en: "Drag left or right to compare before and after",
      ar: "اسحب يميناً أو يساراً للمقارنة بين قبل وبعد",
    },
  },
  photography: {
    eyebrow: {
      en: "Selected Stills",
      ar: "مختارات من التصوير",
    },
    title: {
      en: "Photography Gallery",
      ar: "معرض التصوير الفوتوغرافي",
    },
    hint: {
      en: "Click any frame to open full size",
      ar: "اضغط على أي صورة لعرضها بحجم كامل",
    },
    filters: {
      all: { en: "All", ar: "الكل" },
      products: { en: "Products", ar: "منتجات" },
      cafesFood: { en: "Cafes & Food", ar: "كافيهات ومطاعم" },
      events: { en: "Events", ar: "إيفنتات ومعارض" },
      interiors: { en: "Interiors", ar: "ديكور وأثاث" },
      weddings: { en: "Weddings", ar: "حفلات وزفاف" },
    },
    showing: {
      en: (shown: number, total: number) =>
        `Showing ${shown} of ${total} curated shots (from 10,000+ archive)`,
      ar: (shown: number, total: number) =>
        `عرض ${shown} من أصل ${total} صورة مختارة (من أرشيف +10,000 صورة)`,
    },
    loadMore: {
      en: (count: number) => `Show ${count} More`,
      ar: (count: number) => `عرض ${count} صور إضافية`,
    },
  },
  archive: {
    badge: {
      en: "From the Vault • Unseen Archive 🗂️",
      ar: "من الكواليس • أرشيف غير معروض 🗂️",
    },
    caption: {
      en: "There's way more hiding in the vault 😅🔥 (40+ Reels & 10,000+ shots)... I just didn't want to melt your browser! 💻💨 Want the full unseen archive? Message me and I'll send it over.",
      ar: "والله فيه شغل أكتر بكتير من كده 😅🔥 (+40 ريل و+10,000 صورة في الأرشيف)... بس خفت أرفعهم كلهم الموقع يولّع ويهنجلك المتصفح! 💻💨 لو عايز تشوف الأرشيف كامل (واللقطات اللي متعرضتش فوق) ابعتلي رسالة وهبعتلك كله.",
    },
    cta: {
      en: "See the Full Archive 👀",
      ar: "ابعتلي الأرشيف كامل 👀",
    },
    whatsappUrl: {
      en:
        "https://wa.me/201110240042?text=" +
        encodeURIComponent(
          "Hi Saif! I checked out your portfolio and would love to see the full unseen archive."
        ),
      ar:
        "https://wa.me/201110240042?text=" +
        encodeURIComponent(
          "أهلاً سيف! شفت موقعك وحابب أشوف الأرشيف الكامل واللقطات الإضافية."
        ),
    },
  },
  skills: {
    eyebrow: {
      en: "Workflow & Tools",
      ar: "أدوات العمل والإنتاج",
    },
    title: {
      en: "Tools, Editing & Shooting Capabilities",
      ar: "الأدوات والمونتاج وإمكانيات التصوير",
    },
    subtitle: {
      en: "The software, AI video tools, and camera systems I work with regularly on projects.",
      ar: "البرامج وأدوات الفيديو وأنظمة الكاميرات التي أعتمد عليها في تنفيذ المشاريع.",
    },
  },
  contact: {
    badge: {
      en: "Giza & Cairo, Egypt",
      ar: "الجيزة والقاهرة، مصر",
    },
    title: {
      en: "Let's Work Together",
      ar: "تواصل للتعاون",
    },
    subtitle: {
      en: "Have a shoot, reel concept, or editing project in mind? Reach out on WhatsApp or drop me a message.",
      ar: "لديك فكرة تصوير أو ريلز أو تعديل صور تود العمل عليها؟ يسعدني تواصلك معي عبر واتساب أو الإيميل.",
    },
    whatsappCta: {
      en: "Message on WhatsApp",
      ar: "تواصل عبر واتساب",
    },
    emailLabel: { en: "Email", ar: "البريد الإلكتروني" },
    phoneLabel: { en: "WhatsApp / Phone", ar: "واتساب / هاتف" },
    locationLabel: { en: "Location", ar: "الموقع" },
    copyBtn: { en: "Copy", ar: "نسخ" },
    copiedBtn: { en: "Copied", ar: "تم النسخ" },
    formTitle: { en: "Send a Message", ar: "أرسل رسالة" },
    formNote: { en: "Direct reply", ar: "تواصل مباشر" },
    nameLabel: { en: "Name *", ar: "الاسم *" },
    namePlaceholder: { en: "Your name or brand", ar: "الاسم أو اسم البراند" },
    contactLabel: { en: "Phone or Email *", ar: "رقم الهاتف أو البريد *" },
    contactPlaceholder: {
      en: "+20 10... or name@email.com",
      ar: "010... أو البريد الإلكتروني",
    },
    detailsLabel: { en: "Message *", ar: "تفاصيل التعاون *" },
    detailsPlaceholder: {
      en: "Tell me a bit about your project or idea...",
      ar: "اكتب نبذة بسيطة عن المشروع أو الفكرة...",
    },
    sendWhatsappBtn: { en: "Send on WhatsApp", ar: "إرسال عبر واتساب" },
    sendEmailBtn: { en: "Send by Email", ar: "إرسال بالإيميل" },
    rights: {
      en: `© ${new Date().getFullYear()} Saif Mohamed.`,
      ar: `© ${new Date().getFullYear()} سيف محمد.`,
    },
  },
};
