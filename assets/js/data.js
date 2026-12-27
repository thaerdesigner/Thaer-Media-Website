/* ============================================================
   data.js — محتوى الموقع
   ============================================================
   كل النصوص والصور والروابط التي تتكرر في الموقع موجودة هنا،
   لتعديلها من مكان واحد دون لمس ملفات HTML أو CSS.

   - كل نص له لغتان: { ar: "...", en: "..." } — عدّل الاثنتين معاً.
   - مسارات الصور تبدأ من جذر الموقع (assets/...)، ويجب أن تكون
     الصورة موجودة فعلاً في المسار المكتوب. استخدم أسماء ملفات
     إنجليزية بلا مسافات (مثل 23.jpg أو new-brand.jpg).
   - القوائم [ ... ] يمكن الإضافة إليها بنسخ عنصر { ... } كامل
     وتعديل قيمه. لا تحذف الفواصل أو الأقواس.
   - بعد أي تعديل افتح الموقع وتأكد أنه يعمل كالمعتاد.
   ============================================================ */

const SITE_DATA = window.SITE_DATA = {

  /* بيانات التواصل — تُستخدم في النماذج وزر واتساب والفوتر */
  contact: {
    whatsappNumber: "970599351383",          // أرقام فقط، مع رمز الدولة
    email: "thaeralqrenawi@gmail.com"
  },

  /* تسجيلات الورشة — رابط تطبيق الويب من Google Apps Script.
     يحفظ كل تسجيل في الشيت، ويعرض في الموقع الاسم ووقت التسجيل واسم الورشة فقط.
     اتركه فارغاً "" لإيقاف الحفظ والإشعارات. */
  registrations: {
    workshop: { ar: "من المنشور إلى المبيعات", en: "From Posts to Sales" },   // اسم الورشة الظاهر في الإشعار
    hide: ["تجربة الموقع احذفني رجاء"],                                     // أسماء لا تظهر في الإشعارات
    endpoint: "https://script.google.com/macros/s/AKfycbzZYd4U41f8RqVzGMJXSCyZi_zVU7zBya3E5Pc0njIS6GfpXZQ6TSTVOVCgyhHGS1TmwA/exec",
    /* المراكز: الرمز يُكتب في رابط التسجيل، والاسم يُحفظ في عمود «المركز» بالشيت.
       رابط كل مركز:  https://thaerdesigner.com/socialmedia.courses1/?from=الرمز
       لإضافة مركز جديد: أضف سطراً بنفس الشكل (الرمز بالإنجليزية الصغيرة بدون مسافات).
       لا يظهر اسم المركز في أي مكان بالموقع. */
    centers: {
      talent: "Talent Space",
      bidaya: "Bidaya Center"
    }
  },

  /* ======================== صفحة الأسعار (prices/) ========================
     - usd: السعر بالدولار، ils: السعر بالشيكل (اترك أحدهما إن لم يوجد).
     - from: true  ← يظهر «يبدأ من» والسعر النهائي بعد النقاش.
     - quote: true ← بدون سعر، يظهر «حسب الطلب» وزر «اطلب عرض سعر».
     - qty: true   ← يستطيع العميل اختيار العدد (unit = اسم الوحدة).
     - per: عدد التصاميم في الباقة، لحساب سعر التصميم الواحد تلقائياً.
     - reach: [أقل, أكثر] الوصول المتوقع للحملة.
     - badge: شارة صغيرة فوق البطاقة (اختياري).
     - tag: تصنيف صغير يظهر فوق اسم الباقة (مثل «موشن جرافيك»).
     - desc: وصف قصير تحت اسم الباقة. hideName: true ← لا يظهر اسم الباقة في البطاقة.
     - notes: true ← تظهر سطور الملاحظات (features) وسطر التعديلات في البطاقة.
     - perks: مزايا مميزة تظهر في صندوق خاص داخل البطاقة وفي رسالة الطلب (perksTitle عنوانها).
     - teaser: السعر الظاهر لهذا القسم في صندوق الأسعار بالصفحة الرئيسية.
     ======================================================================== */
  pricing: {
    revisions: { ar: "التعديل الأول مجاني ويشمل كل ملاحظاتك دفعة واحدة، وكل تعديل بعده بـ 5 دولارات.", en: "The first revision is free and covers all your notes in one round; each revision after that is $5." },
    categories: [
      {
        id: "ads",
        title: { ar: "الحملات الإعلانية", en: "Ad campaigns" },
        intro: { ar: "حملات ممولة على منصات التواصل بمدة ووصول متوقع لكل باقة.", en: "Sponsored social media campaigns, each with a set duration and expected reach." },
        teaser: { ar: "تبدأ من 37$ ما يعادل 110 شيكل", en: "From $37 (≈ ₪110)" },
        note: { ar: "أرقام الوصول تقديرية، وتعتمد على الجمهور المستهدف وجودة المحتوى والميزانية.", en: "Reach figures are estimates and depend on the target audience, content quality and budget." },
        items: [
          { id: "ads-5",  name: { ar: "حملة 5 أيام",  en: "5-day campaign" },  usd: 37,  ils: 110, reach: [30000, 50000] },
          { id: "ads-7",  name: { ar: "حملة 7 أيام",  en: "7-day campaign" },  usd: 67,  ils: 200, reach: [50000, 70000] },
          { id: "ads-10", name: { ar: "حملة 10 أيام", en: "10-day campaign" }, usd: 90,  ils: 270, reach: [80000, 100000] },
          { id: "ads-15", name: { ar: "حملة 15 يوماً", en: "15-day campaign" }, usd: 117, ils: 350, reach: [100000, 130000] },
          { id: "ads-30", name: { ar: "عرض الملوك الخاص — 30 يوماً", en: "The Kings’ offer — 30 days" }, usd: 167, ils: 500, reach: [300000, 500000],
            badge: { ar: "الأوفر والأنسب لأصحاب الأنشطة التجارية", en: "Best value for business owners" },
            perksTitle: { ar: "مزايا حصرية لهذا العرض", en: "Exclusive to this offer" },
            perks: [
              { ar: "تصاميم الحملة مجانية", en: "Campaign designs included free" },
              { ar: "ترويج من 3 إلى 4 منشورات", en: "Promote 3 to 4 posts" }
            ] }
        ]
      },
      {
        id: "social",
        title: { ar: "تصاميم السوشيال ميديا", en: "Social media designs" },
        intro: { ar: "تصاميم منشورات لحساباتك، بتصميم منفرد أو بباقات أوفر.", en: "Post designs for your accounts, one at a time or in better-value packs." },
        teaser: { ar: "10$ ما يعادل 30 شيكل", en: "$10 (≈ ₪30)" },
        revisions: true,
        items: [
          { id: "social-1",  name: { ar: "تصميم منفرد", en: "Single design" }, usd: 10, ils: 30, qty: true, unit: { ar: "تصميم", en: "design" },
            desc: { ar: "اطلب تصميماً لنشاطك التجاري بشكل لافت ومميز للنشر عبر منصات التواصل الاجتماعي.", en: "Order an eye-catching, distinctive design for your business to post on social media." } },
          { id: "social-5",  name: { ar: "باقة 5 تصاميم", en: "5-design pack" }, usd: 45, ils: 135, per: 5,
            desc: { ar: "اطلب الآن باقة من 5 تصاميم احترافية لنشاطك التجاري عبر منصات التواصل الاجتماعي.", en: "Order a pack of 5 professional designs for your business on social media." } },
          { id: "social-10", name: { ar: "باقة 10 تصاميم", en: "10-design pack" }, usd: 80, ils: 240, per: 10,
            desc: { ar: "اطلب الآن باقة من 10 تصاميم احترافية لنشاطك التجاري عبر منصات التواصل الاجتماعي.", en: "Order a pack of 10 professional designs for your business on social media." } },
          { id: "social-15", name: { ar: "باقة 15 تصميم", en: "15-design pack" }, usd: 120, ils: 360, per: 15,
            desc: { ar: "اطلب الآن باقة من 15 تصميم احترافي لنشاطك التجاري عبر منصات التواصل الاجتماعي.", en: "Order a pack of 15 professional designs for your business on social media." } },
          { id: "social-20", name: { ar: "باقة 20 تصميم", en: "20-design pack" }, usd: 150, ils: 450, per: 20,
            desc: { ar: "اطلب الآن باقة من 20 تصميم احترافي لنشاطك التجاري عبر منصات التواصل الاجتماعي.", en: "Order a pack of 20 professional designs for your business on social media." } },
          { id: "social-30", name: { ar: "باقة 30 تصميم", en: "30-design pack" }, usd: 200, ils: 600, per: 30,
            desc: { ar: "اطلب الآن باقة من 30 تصميم احترافي لنشاطك التجاري عبر منصات التواصل الاجتماعي.", en: "Order a pack of 30 professional designs for your business on social media." } }
        ]
      },
      {
        id: "print",
        title: { ar: "تصاميم المطبوعات", en: "Print designs" },
        intro: { ar: "بروشورات وبطاقات ولافتات وكل ما يُطبع لنشاطك.", en: "Brochures, cards, signs and everything your business prints." },
        teaser: { ar: "يبدأ من 17$ ما يعادل 50 شيكل", en: "From $17 (≈ ₪50)" },
        revisions: true,
        items: [
          { id: "print", name: { ar: "تصميم مطبوعات", en: "Print design" }, hideName: true, usd: 17, ils: 50, from: true, notes: true,
            desc: { ar: "اطلب الآن تصميماً احترافياً لمطبوعاتك، من البروشورات والبطاقات إلى اللافتات والمنيو والرول أب، جاهزاً للطباعة.", en: "Order professional designs for your printed materials, from brochures and cards to signs, menus and roll-ups, ready for print." },
            features: [{ ar: "السعر حسب تعقيد التصميم والتعديلات", en: "Price depends on the design’s complexity and revisions" }] }
        ]
      },
      {
        id: "content",
        title: { ar: "صناعة المحتوى", en: "Content creation" },
        intro: { ar: "موشن جرافيك ومونتاج فيديو، والسعر حسب المدة وتعقيد المادة.", en: "Motion graphics and video editing, priced by length and complexity." },
        teaser: { ar: "يبدأ من 50$ ما يعادل 150 شيكل", en: "From $50 (≈ ₪150)" },
        revisions: true,
        items: [
          { id: "motion",    tag: { ar: "موشن جرافيك", en: "Motion graphics" }, name: { ar: "باقة 30 ثانية بدون تعليق صوتي", en: "30-second pack, no voice-over" }, usd: 50, ils: 150, qty: true, unit: { ar: "فيديو", en: "video" },
            desc: { ar: "اطلب الآن فيديو موشن جرافيك احترافي ومميز يظهر علامتك التجارية، بدون تعليق صوتي وبسعر مميز.", en: "Order a professional, distinctive motion graphic that showcases your brand, without voice-over, at a special price." } },
          { id: "motion-vo", tag: { ar: "موشن جرافيك", en: "Motion graphics" }, name: { ar: "باقة 30 ثانية مع تعليق صوتي", en: "30-second pack with voice-over" }, usd: 80, ils: 240, qty: true, unit: { ar: "فيديو", en: "video" },
            desc: { ar: "اطلب الآن فيديو موشن جرافيك احترافي ومميز يظهر علامتك التجارية، مع تعليق صوتي احترافي وبسعر مميز.", en: "Order a professional, distinctive motion graphic that showcases your brand, with a professional voice-over, at a special price." } },
          { id: "montage",   tag: { ar: "مونتاج فيديو", en: "Video editing" }, name: { ar: "باقة 60 ثانية مونتاج فيديو", en: "60-second video editing pack" }, usd: 50, ils: 150, qty: true, unit: { ar: "فيديو", en: "video" },
            desc: { ar: "اطلب الآن مونتاج مميز لفيديوهاتك بطريقة احترافية وجميلة بسعر مميز.", en: "Order standout, professional and beautiful editing for your videos at a special price." } }
        ]
      },
      {
        id: "brand",
        title: { ar: "تصاميم البراند (الهوية البصرية)", en: "Brand designs (visual identity)" },
        intro: { ar: "شعار وهوية بصرية متكاملة، والسعر حسب نطاق العمل.", en: "A logo and a complete visual identity, priced by the scope of work." },
        teaser: { ar: "حسب الطلب", en: "Custom quote" },
        revisions: true,
        items: [
          { id: "brand", name: { ar: "هوية بصرية", en: "Visual identity" }, hideName: true, quote: true, notes: true,
            desc: { ar: "اطلب الآن شعاراً وهوية بصرية متكاملة تعبّر عن نشاطك التجاري، وتمنحه حضوراً مميزاً ومتناسقاً في كل مكان يظهر فيه.", en: "Order a logo and a complete visual identity that expresses your business and gives it a distinctive, consistent presence wherever it appears." },
            features: [{ ar: "نحدّد السعر بعد معرفة احتياجك", en: "We set the price once we know what you need" }] }
        ]
      }
    ]
  },

  /* حسابات التواصل الاجتماعي — تظهر في فوتر كل الصفحات */
  socials: [
    { key: "whatsapp",  url: "https://wa.me/970599351383" },
    { key: "email",     url: "mailto:thaeralqrenawi@gmail.com" },
    { key: "instagram", url: "https://www.instagram.com/thaerdesigner/" },
    { key: "facebook",  url: "https://www.facebook.com/thaerdesigner12" },
    { key: "linkedin",  url: "https://www.linkedin.com/in/thaerdesigner/" },
    { key: "behance",   url: "https://www.behance.net/gallery/215783633/My-Portfolio-2022-2024" },
    { key: "x",         url: "https://x.com/thaerdesigner" },
    { key: "threads",   url: "https://www.threads.net/@thaerdesigner" },
    { key: "tiktok",    url: "https://www.tiktok.com/@thaerdesigner" },
    { key: "snapchat",  url: "https://www.snapchat.com/add/thaerdesigner" }
  ],

  /* روابط القائمة العلوية — "#" تعني قسماً داخل الصفحة الرئيسية */
  nav: [
    { href: "#home",         ar: "الرئيسية",     en: "Home" },
    { href: "#services",     ar: "خدماتنا",      en: "Services" },
    { ar: "الدورات", en: "Courses", menu: [
        { href: "courses.online",          icon: "online", ar: "الكورس أونلاين",  en: "Online course",
          tagAr: "<span class='num-ltr'>$15</span> · خصم <span class='num-ltr'>30%</span>", tagEn: "$15 · 30% off" },
        { href: "socialmedia.courses1/", icon: "room",   ar: "الورشة الوجاهية", en: "In-person workshop",
          tagAr: "<span class='num-ltr'>15</span> ساعة تدريب عملي", tagEn: "15 hours of hands-on training" },
        { href: "sponsor/",              icon: "heart",  ar: "اكفل طالباً",     en: "Sponsor a student",
          tagAr: "<span class='num-ltr'>$50</span> تكفل طالباً كاملاً", tagEn: "$50 sponsors a full student" }
    ] },
    { href: "prices/",       ar: "الأسعار",      en: "Prices" },
    { href: "#work",         ar: "أعمالنا",      en: "Work" },
    { href: "#about",        ar: "من نحن",       en: "About" },
    { href: "#process",      ar: "كيف نعمل",     en: "Process" },
    { href: "#testimonials", ar: "آراء العملاء", en: "Reviews" },
    { href: "contact/",      ar: "تواصل معنا",   en: "Contact" }
  ],

  /* ======================== الصفحة الرئيسية ======================== */
  home: {
    metrics: [
      { value: 12,  ar: "سنة خبرة",    en: "Years of experience" },
      { value: 500, ar: "مشروع منجز",  en: "Completed projects" },
      { value: 100, ar: "عميل مميز",   en: "Valued clients" }
    ],

    /* السلايدات الإعلانية — صورة لكل لغة بمقاس 1440×480 */
    slides: [
      /* النص مكتوب في الصفحة نفسها وليس داخل الصورة: kind سطر صغير، title العنوان، lead بقية الجملة، cta الزر
         video = مقطع أو أكثر بدون صوت، poster = صورته قبل التحميل، duration = مدة بقاء الشريحة */
      { video: [{ src: "assets/ad-slides/workshop.mp4", poster: "assets/ad-slides/workshop.webp", scenes: true }], duration: 10000, live: true,
        kind:  { ar: "من داخل القاعة الآن", en: "Live from the training room" },
        title: { ar: "ورشة من المنشور إلى المبيعات", en: "Workshop: From Posts to Sales" },
        lead:  { ar: "تدريب عملي وجاهي، خطوة بخطوة", en: "Hands-on, in-person training, step by step" },
        cta:   { ar: "سجّل مقعدك الآن", en: "Reserve your seat" },
        altAr: "مشاهد من داخل ورشة من المنشور إلى المبيعات", altEn: "Scenes from inside the From Posts to Sales workshop" },
      { video: [{ src: "assets/ad-slides/lesson.mp4", poster: "assets/ad-slides/lesson.webp", scenes: true }, { src: "assets/ad-slides/lesson-screen.mp4", poster: "assets/ad-slides/lesson-screen.webp" }], duration: 10000,
        altAr: "لقطات من شرح الدورة النظري والعملي", altEn: "Clips from the course's theory and hands-on sessions" },
      { photo: "assets/images/course-instructor.webp",
        kind:  { ar: "دورة", en: "Course" },
        title: { ar: "التواصل الاجتماعي", en: "Social media" },
        lead:  { ar: "واستخدام منصات الذكاء الاصطناعي", en: "and AI platform usage" },
        altAr: "دورة التواصل الاجتماعي واستخدام منصات الذكاء الاصطناعي", altEn: "Social media and AI platforms course" },
      { photo: "assets/ad-slides/portrait-02.webp",
        kind:  { ar: "تعلّم أساسيات", en: "Learn the basics of" },
        title: { ar: "العمل الحر واستخدام منصات التواصل", en: "Freelancing on social media" },
        lead:  { ar: "لعمل دخل إضافي", en: "to generate extra income" },
        altAr: "تعلّم أساسيات العمل الحر عبر منصات التواصل", altEn: "Learn the basics of freelancing on social media" },
      { photo: "assets/ad-slides/portrait-03.webp",
        kind:  { ar: "اكتسب الفرصة في تعلّم", en: "Seize the opportunity to learn" },
        title: { ar: "أساسيات التواصل الاجتماعي", en: "Social media fundamentals" },
        lead:  { ar: "ومنصات الذكاء الاصطناعي", en: "and artificial intelligence platforms" },
        altAr: "اكتسب الفرصة في تعلّم أساسيات التواصل الاجتماعي ومنصات الذكاء الاصطناعي", altEn: "Learn social media and AI platform essentials" },
      { photo: "assets/ad-slides/portrait-04.webp",
        kind:  { ar: "فرصتك الذهبية لتتعلّم", en: "Your golden opportunity to learn" },
        title: { ar: "كيف تبني مصدر دخل إضافي", en: "How to build an extra source of income" },
        lead:  { ar: "من خلال منصات التواصل", en: "through social media platforms" },
        altAr: "فرصتك لبناء مصدر دخل إضافي عبر منصات التواصل", altEn: "Build an additional income source through social media" }
    ],
    slidesLink: "socialmedia.courses1/",

    /* بطاقات الخدمات — icon: اسم الأيقونة (social, identity, ads, print, content, marketing) */
    services: [
      { href: "work.social/",   icon: "social",
        title: { ar: "تصاميم السوشيال ميديا", en: "Social media design" },
        desc:  { ar: "تصاميم تميّز حضورك، وتلفت انتباه جمهورك، وتحمل طابع علامتك التجارية.", en: "Designs that set your presence apart, catch your audience’s eye and carry your brand’s character." } },
      { href: "work.brand/", icon: "identity",
        title: { ar: "تصاميم الهوية البصرية", en: "Visual identity design" },
        desc:  { ar: "نصمّم لمشروعك الشعار الأمثل، ونمنحه هوية بصرية متكاملة ومميزة.", en: "We design the right logo for your business and build a complete, distinctive identity around it." } },
      { href: "work.print/",    icon: "print",
        title: { ar: "تصاميم المطبوعات", en: "Print design" },
        desc:  { ar: "ننجز تصاميم مطبوعاتك باحترافية ولمسات فنية تمنحها حضوراً إبداعياً.", en: "Print designs made with professionalism and artistic touches that make them stand out." } },
      { href: "work.ads/",      icon: "ads",
        title: { ar: "نتائج الحملات الإعلانية", en: "Ad campaign results" },
        desc:  { ar: "نطلق حملاتك ونتابعها باستمرار، لتصل إلى جمهورك المستهدف بدقة.", en: "We launch and monitor your campaigns so they reach exactly the right audience." } },
      { href: "work.video/",    icon: "content",
        title: { ar: "صناعة المحتوى", en: "Content creation" },
        desc:  { ar: "نرتّب أفكارك ونصنع محتوى يليق بعلامتك التجارية، من الموشن جرافيك إلى مونتاج الفيديو.", en: "We shape your ideas into content worthy of your brand, from motion graphics to video editing." } },
      { href: "contact/",       icon: "marketing",
        title: { ar: "حلول تسويقية", en: "Marketing solutions" },
        desc:  { ar: "نساعدك على حل تحديات حساباتك على منصات التواصل من خلال استشارات مفصّلة وفعّالة.", en: "We help you solve your social media challenges through detailed, effective consultations." } }
    ],

    /* بطاقات "أعمالنا" — أغلفة من الأعمال الحقيقية بخلفية شفافة (لون الخلفية من home.css حسب الوضع) */
    workTeaser: [
      { href: "work.social/",   coverAr: "assets/work-covers/social.webp",   coverEn: "assets/work-covers/social.webp",   title: { ar: "تصاميم السوشيال ميديا", en: "Social media design" } },
      { href: "work.brand/", coverAr: "assets/work-covers/brand.webp", coverEn: "assets/work-covers/brand.webp", title: { ar: "تصاميم الهوية البصرية", en: "Visual identity design" } },
      { href: "work.print/",    coverAr: "assets/work-covers/print.webp",   coverEn: "assets/work-covers/print.webp",   title: { ar: "تصاميم المطبوعات",      en: "Print design" } },
      { href: "work.ads/",      coverAr: "assets/work-covers/ads.webp",    coverEn: "assets/work-covers/ads.webp",    title: { ar: "نتائج الحملات الإعلانية", en: "Ad campaign results" } },
      /* غلاف عريض متحرك (فيديو قصير بدون صوت) — poster صورة تظهر قبل تحميل الفيديو */
      { href: "work.video/", wide: true, coverVideo: "assets/work-covers/video/reel-dark.mp4", poster: "assets/work-covers/video/reel-dark.webp",
        coverVideoLight: "assets/work-covers/video/reel-light.mp4", posterLight: "assets/work-covers/video/reel-light.webp", title: { ar: "صناعة المحتوى", en: "Content creation" } }
    ],

    process: [
      { title: { ar: "نسمع",  en: "We listen" },  desc: { ar: "نفهم تفاصيل نشاطك، ونتعرّف على جمهورك واحتياجك.", en: "We get to know your business, your audience and what you need." } },
      { title: { ar: "نخطّط", en: "We plan" },    desc: { ar: "نرسم لك خطة واضحة واستراتيجية فعّالة.", en: "We draw up a clear plan and an effective strategy." } },
      { title: { ar: "نبتكر", en: "We create" },  desc: { ar: "نحوّل خطتك إلى محتوى مرئي ومكتوب يلفت الانتباه.", en: "We turn your plan into visual and written content that stands out." } },
      { title: { ar: "ننفّذ", en: "We execute" }, desc: { ar: "ننفّذ أعمالك لتكون جاهزة للانتشار.", en: "We produce your work so it is ready to reach your audience." } },
      { title: { ar: "نراجع ونسلّم", en: "We review and deliver" }, desc: { ar: "نراجع معك كل تفاصيل العمل، ثم نبدأ النشر.", en: "We review every detail with you, then go live." } }
    ],

    /* آراء العملاء — ردود العملاء كما وصلت (بصيغة المخاطبة).
       logo: شعار العميل (مربع، يظهر داخل الدائرة)، وإن لم يتوفر يظهر initial: الحرف، service: الخدمة التي قُدّمت للعميل */
    testimonials: [
      { quote: { ar: "ما شاء الله. والله صرلنا أكثر من سنة شغالين مع بعض، وكل شهر بتطلع التصاميم أحلى من اللي قبله، الناس صارت تعرف منشوراتنا حتى قبل ما تشوف اسمنا", en: "Honestly, we’ve been working together for over a year and every month the designs get better than the last. People now recognize our posts before they even see our name." },
        author: { ar: "Golden Dent Clinic", en: "Golden Dent Clinic" }, logo: "assets/images/clients/golden-dent.webp", initial: "G", service: { ar: "تصاميم السوشيال ميديا", en: "Social media design" } },
      { quote: { ar: "أكثر إشي مريحني معك إنك بتفهم شو بدي من أول مرة، ما بضطر أعيد وأزيد، ببعتلك الفكرة بترجعلي بتصميم أحسن من اللي كنت متخيلاه", en: "What I love most is that you get what I want the first time. I never have to repeat myself; I send you the idea and you come back with a design better than I imagined." },
        author: { ar: "مركز تولين للعناية بالشعر والبشرة", en: "Tuleen Hair & Skin Care Center" }, logo: "assets/images/clients/tuleen.webp", initial: "ت", service: { ar: "تصاميم السوشيال ميديا", en: "Social media design" } },
      { quote: { ar: "للأمانة الهوية اللي عملتها إلنا فرقت معنا كثير، اليوم الزباين بحكولنا إنه شكلنا صار زي الشركات الكبيرة، وهاد بيّن بالمبيعات كثير، بجد شكراً لجهودك", en: "To be honest, the identity you made for us changed a lot. Customers now tell us we look like a big company, and it really shows in our sales. Thank you so much for your effort." },
        author: { ar: "UniWay للدراسة في ماليزيا", en: "UniWay — Study in Malaysia" }, logo: "assets/images/clients/uniway.webp", initial: "U", service: { ar: "الهوية البصرية", en: "Visual identity" } },
      { quote: { ar: "قبل ما نشتغل مع بعض كنا ندفع على الإعلانات وما نعرف وين بتروح المصاري. هالوقت صار في تقرير واضح، والرسائل صارت توصلنا بتكلفة أقل بكثيييير من قبل", en: "Before we worked together, we paid for ads without knowing where the money went. Now there’s a clear report, and messages reach us at a much, much lower cost than before." },
        author: { ar: "مركز السعد التعليمي", en: "Al-Saad Educational Center" }, logo: "assets/images/clients/al-saad.webp", initial: "س", service: { ar: "الحملات الإعلانية", en: "Ad campaigns" } },
      { quote: { ar: "أول حملة عملتها إلنا جابت رسائل أكثر من كل الحملات اللي قبلها مع بعض، صدقاً من وقتها ما بنطلق أي إعلان إلا من عندك", en: "The first campaign you ran for us brought more messages than all our previous campaigns combined. Since then, we don’t launch any ad without you." },
        author: { ar: "متجر ميديكال ستور", en: "Medical Store" }, logo: "assets/images/clients/medical-store.webp", initial: "M", service: { ar: "الحملات الإعلانية", en: "Ad campaigns" } },
      { quote: { ar: "اليافطة اللي صممتها للمحل غيّرت شكل الواجهة كلها، ناس كثير صارت توقف تصوّرها، وصارت علامتنا بالشارع", en: "The sign you designed changed our whole storefront. Lots of people stop to take photos of it, and it has become our landmark on the street." },
        author: { ar: "دوندورما", en: "Dondurma" }, icon: "cake", initial: "د", service: { ar: "المطبوعات", en: "Print design" } },
      { quote: { ar: "عن جد شغلك الإعلامي كثير مميز، الفيديوهات اللي بتعملها بتوصل الرسالة صح، آخر فيديو نزلناه انتشر أكثر من أي إشي نزلناه قبل، يعطيك العافية", en: "Your media work is truly special. Your videos get the message across just right; our latest video spread more than anything we’ve posted before. Thank you!" },
        author: { ar: "Twix", en: "Twix" }, logo: "assets/images/clients/twix.webp", initial: "T", service: { ar: "صناعة المحتوى", en: "Content creation" } },
      { quote: { ar: "بصراحة أكثر إشي بميزك الالتزام: بتسلّم بالموعد، وبترد على طول، وبتتعامل مع المشروع كأنه مشروعك", en: "Honestly, what sets you apart is commitment: you deliver on time, reply right away, and treat the project as if it were your own." },
        author: { ar: "معرض Milano للبدل الشبابية", en: "Milano Youth Suits Showroom" }, logo: "assets/images/clients/milano.webp", initial: "M", service: { ar: "تعاون مستمر", en: "Ongoing partnership" } }
    ]
  },

  /* ======================== معارض الأعمال ======================== */
  /* title: عنوان الصفحة، alt: وصف الصورة لمحركات البحث وقارئات الشاشة.
     في المطبوعات: cover غلاف البطاقة، image التصميم الذي يظهر عند التكبير. */
  work: {
    social: {
      path: "work.social/",
      title: { ar: "تصاميم السوشيال ميديا", en: "Social media design" },
      intro: { ar: "مختارات من تصاميم منصات التواصل التي صمّمناها لعلامات تجارية في مجالات مختلفة.", en: "A selection of social media designs we created for brands across different industries." },
      gallery: []   // تُملأ تلقائياً من socialOrder أسفل الملف
    },
    identity: {
      path: "work.brand/",
      title: { ar: "تصاميم الهوية البصرية", en: "Visual identity design" },
      intro: { ar: "هويات بصرية متكاملة، من الشعار إلى تطبيقاته على المطبوعات والوسائط.", en: "Complete visual identities, from the logo to its applications across print and media." },
      gallery: [
        { image: "assets/gallery/identity/thaer-media.webp", alt: { ar: "هوية Thaer Media البصرية", en: "Thaer Media visual identity" } },
        { image: "assets/gallery/identity/busma.webp",       alt: { ar: "هوية بصمة البصرية",        en: "Busma visual identity" } },
        { image: "assets/gallery/identity/mahara.webp",      alt: { ar: "هوية مركز مهارة البصرية",   en: "Mahara Center visual identity" } },
        { image: "assets/gallery/identity/tomoh.webp",       alt: { ar: "هوية طموح البصرية",        en: "Tomoh visual identity" } }
      ]
    },
    print: {
      path: "work.print/",
      title: { ar: "تصاميم المطبوعات", en: "Print design" },
      intro: { ar: "لافتات ومنيو ورول أب وتصاميم عرض، معروضة كما تظهر في مكانها الحقيقي.", en: "Signage, menus, roll-ups and displays, shown as they appear in place." },
      gallery: [
        { cover: "assets/gallery/print/covers/02.webp", image: "assets/gallery/print/artwork/02.webp", alt: { ar: "لافتة محل بمقاس 430×110 سم", en: "Storefront sign, 430×110 cm" } },
        { cover: "assets/gallery/print/covers/03.webp", image: "assets/gallery/print/artwork/03.webp", alt: { ar: "لوحة إعلانية بمقاس 220×100 سم", en: "Billboard, 220×100 cm" } },
        { cover: "assets/gallery/print/covers/04.webp", image: "assets/gallery/print/artwork/04.webp", alt: { ar: "لافتة محل بمقاس 600×90 سم", en: "Storefront sign, 600×90 cm" } },
        { cover: "assets/gallery/print/covers/05.webp", image: "assets/gallery/print/artwork/05.webp", alt: { ar: "لافتة محل تجاري", en: "Storefront sign" } },
        { cover: "assets/gallery/print/covers/06.webp", image: "assets/gallery/print/artwork/06.webp", alt: { ar: "تصميم جانب ثلاجة عرض", en: "Display freezer side panel" } },
        { cover: "assets/gallery/print/covers/07.webp", image: "assets/gallery/print/artwork/07.webp", alt: { ar: "تصميم واجهة ثلاجة عرض", en: "Display freezer front panel" } },
        { cover: "assets/gallery/print/covers/01.webp", image: "assets/gallery/print/artwork/01.webp", alt: { ar: "لافتة بمقاس 364×118 سم", en: "Sign, 364×118 cm" } },
        { cover: "assets/gallery/print/covers/08.webp", image: "assets/gallery/print/artwork/08.webp", alt: { ar: "قائمة طعام (منيو) كاملة", en: "Full restaurant menu" } },
        { cover: "assets/gallery/print/covers/09.webp", image: "assets/gallery/print/artwork/09.webp", alt: { ar: "لافتة دوندورما بمقاس 430×100 سم", en: "Dondurma sign, 430×100 cm" } },
        { cover: "assets/gallery/print/covers/10.webp", image: "assets/gallery/print/artwork/10.webp", alt: { ar: "لافتة مطحنة طيبة للتوابل والبهارات والعطارة", en: "Taiba spice mill sign" } },
        { cover: "assets/gallery/print/covers/11.webp", image: "assets/gallery/print/artwork/11.webp", alt: { ar: "جدار الشعار بمقاس 500×280 سم", en: "Logo wall, 500×280 cm" } },
        { cover: "assets/gallery/print/covers/12.webp", image: "assets/gallery/print/artwork/12.webp", alt: { ar: "لافتة بمقاس 320×125 سم", en: "Sign, 320×125 cm" } },
        { cover: "assets/gallery/print/covers/13.webp", image: "assets/gallery/print/artwork/13.webp", alt: { ar: "لافتة مشروع فتيات القرآن", en: "Quran Girls project banner" } },
        { cover: "assets/gallery/print/covers/18.webp", image: "assets/gallery/print/artwork/18.webp", alt: { ar: "لافتة عيادة الدكتور نجدت", en: "Dr. Najdat clinic sign" } },
        { cover: "assets/gallery/print/covers/14.webp", image: "assets/gallery/print/artwork/14.webp", alt: { ar: "رول أب رمضاني بمقاس 200×80 سم", en: "Ramadan roll-up, 200×80 cm" } },
        { cover: "assets/gallery/print/covers/15.webp", image: "assets/gallery/print/artwork/15.webp", alt: { ar: "لافتة برنامج التدريب على البروتوكول الدولي لرعاية الجروح", en: "International wound care protocol training banner" } },
        { cover: "assets/gallery/print/covers/16.webp", image: "assets/gallery/print/artwork/16.webp", alt: { ar: "لافتة إعلانية بمقاس 220×100 سم", en: "Advertising banner, 220×100 cm" } },
        { cover: "assets/gallery/print/covers/17.webp", image: "assets/gallery/print/artwork/17.webp", alt: { ar: "لافتة صيدلية الطاهر بمقاس 430×110 سم", en: "Al-Taher pharmacy sign, 430×110 cm" } },
        { cover: "assets/gallery/print/covers/20.webp", image: "assets/gallery/print/artwork/20.webp", alt: { ar: "لافتة بمقاس 150×120 سم", en: "Sign, 150×120 cm" } },
        { cover: "assets/gallery/print/covers/22.webp", image: "assets/gallery/print/artwork/22.webp", alt: { ar: "لافتة إعلانية", en: "Advertising sign" } },
        { cover: "assets/gallery/print/covers/19.webp", image: "assets/gallery/print/artwork/19.webp", alt: { ar: "لافتة طولية", en: "Vertical banner" } },
        { cover: "assets/gallery/print/covers/21.webp", image: "assets/gallery/print/artwork/21.webp", alt: { ar: "ستاند عرض", en: "Display stand" } }
      ]
    },
    ads: {
      path: "work.ads/",
      title: { ar: "نتائج الحملات الإعلانية", en: "Ad campaign results" },
      intro: { ar: "نتائج حقيقية من تقارير حملات أدرناها: تفاعل، ووصول، ومحادثات بتكلفة مدروسة.", en: "Real results from campaigns we managed: engagement, reach and conversations at a measured cost." },
      gallery: [
        { image: "assets/gallery/ads/06.webp", alt: { ar: "تقرير حملة تفاعل", en: "Engagement campaign report" } },
        { image: "assets/gallery/ads/09.webp", alt: { ar: "تقرير حملة تفاعل", en: "Engagement campaign report" } },
        { image: "assets/gallery/ads/04.webp", alt: { ar: "تقرير حملة وصول ووعي", en: "Reach and awareness campaign report" } },
        { image: "assets/gallery/ads/05.webp", alt: { ar: "تقرير حملة رسائل", en: "Messaging campaign report" } },
        { image: "assets/gallery/ads/01.webp", alt: { ar: "تقرير حملة تفاعل", en: "Engagement campaign report" } },
        { image: "assets/gallery/ads/08.webp", alt: { ar: "تقرير حملة تفاعل", en: "Engagement campaign report" } },
        { image: "assets/gallery/ads/02.webp", alt: { ar: "تقرير حملة رسائل", en: "Messaging campaign report" } },
        { image: "assets/gallery/ads/07.webp", alt: { ar: "تقرير حملة رسائل", en: "Messaging campaign report" } },
        { image: "assets/gallery/ads/10.webp", alt: { ar: "تقرير حملة رسائل", en: "Messaging campaign report" } },
        { image: "assets/gallery/ads/03.webp", alt: { ar: "تقرير حملة وصول ووعي", en: "Reach and awareness campaign report" } }
      ]
    },
    /* معرض الفيديو (مونتاج وموشن جرافيك) — فيديوهات عمودية 9:16 قصيرة.
       لكل فيديو: video ملف الفيديو، poster غلافه (1080×1920، المحتوى الأساسي في
       منتصفه بمقاس 4:5)، duration مدته كما تظهر على البطاقة، alt وصف قصير. */
    video: {
      path: "work.video/",
      type: "video",
      title: { ar: "صناعة المحتوى", en: "Content creation" },
      intro: { ar: "مونتاج فيديو وموشن جرافيك لمحتوى قصير يلفت الانتباه على منصات التواصل.", en: "Video editing and motion graphics for short-form content that stands out on social media." },
      gallery: [
        { video: "assets/gallery/video/01.mp4", poster: "assets/gallery/video/posters/01.webp", duration: "1:16", alt: { ar: "على مائدة الكرامة 2 — سفينة الكرامة", en: "Dignity Table 2 — Karama Ship" } },
        { video: "assets/gallery/video/02.mp4", poster: "assets/gallery/video/posters/02.webp", duration: "0:40", alt: { ar: "موشن جرافيك — الأردن 2", en: "Motion graphics — Jordan 2" } },
        { video: "assets/gallery/video/03.mp4", poster: "assets/gallery/video/posters/03.webp", duration: "1:09", alt: { ar: "حفل تكريم طالبات البراعم — أكاديمية الماهر بالقرآن", en: "Honoring ceremony — Al-Maher Quran Academy" } },
        { video: "assets/gallery/video/13.mp4", poster: "assets/gallery/video/posters/13.webp", duration: "1:32", alt: { ar: "حملة الشتاء الدافئ 1", en: "Warm Winter Campaign 1" } },
        { video: "assets/gallery/video/05.mp4", poster: "assets/gallery/video/posters/05.webp", duration: "1:05", alt: { ar: "حملة ري الظمآن 4 — سفينة الكرامة", en: "Quench the Thirsty campaign 4 — Karama Ship" } },
        { video: "assets/gallery/video/06.mp4", poster: "assets/gallery/video/posters/06.webp", duration: "0:23", alt: { ar: "تلاوة قرآن كريم — فاطمة الشناوي", en: "Quran recitation — Fatima Al-Shinnawi" } },
        { video: "assets/gallery/video/07.mp4", poster: "assets/gallery/video/posters/07.webp", duration: "1:22", alt: { ar: "فعالية عيد الفطر — أكاديمية الماهر بالقرآن", en: "Eid al-Fitr event — Al-Maher Quran Academy" } },
        { video: "assets/gallery/video/08.mp4", poster: "assets/gallery/video/posters/08.webp", duration: "0:32", alt: { ar: "موشن جرافيك — الأردن", en: "Motion graphics — Jordan" } },
        { video: "assets/gallery/video/09.mp4", poster: "assets/gallery/video/posters/09.webp", duration: "1:19", alt: { ar: "على مائدة الكرامة 1 — سفينة الكرامة", en: "Dignity Table 1 — Karama Ship" } },
        { video: "assets/gallery/video/10.mp4", poster: "assets/gallery/video/posters/10.webp", duration: "0:28", alt: { ar: "حلقة الماهر — أكاديمية الماهر بالقرآن", en: "Al-Maher circle — Al-Maher Quran Academy" } },
        { video: "assets/gallery/video/11.mp4", poster: "assets/gallery/video/posters/11.webp", duration: "0:40", alt: { ar: "تلاوة قرآن كريم — فرح المغاري", en: "Quran recitation — Farah Al-Maghari" } },
        { video: "assets/gallery/video/12.mp4", poster: "assets/gallery/video/posters/12.webp", duration: "0:23", alt: { ar: "مقتطفات حلقة أبو بكر الصديق — أكاديمية الماهر بالقرآن", en: "Abu Bakr circle highlights — Al-Maher Quran Academy" } }
      ]
    }
  }
};

/* ترتيب صور السوشيال ميديا (أسماء الملفات داخل assets/gallery/social/).
   الصور الطولية (4:5) أولاً، ثم المربعة (1:1). لإضافة صورة جديدة
   ارفعها باسم رقمي جديد (مثل 35.jpg) وأضف رقمها هنا في المكان المناسب.
   يمكنك أيضاً وضع نسخة مصغّرة منها (عرض 640px) في مجلد social/thumbs
   بنفس الاسم لتسريع تحميل المعرض؛ إن لم توجد تُستخدم الصورة الأصلية. */
const socialOrder = ["02","04","03","05","06","07","09","10","08","11","13","12","14","15","16","17","19","18","20","21","22","23","24","01","32","33","34","25","26","27","28","29","31","30"];
SITE_DATA.work.social.gallery = socialOrder.map((file, index) => ({
  image: "assets/gallery/social/" + file + ".webp",
  thumb: "assets/gallery/social/thumbs/" + file + ".webp",
  alt: { ar: "تصميم سوشيال ميديا " + (index + 1), en: "Social media design " + (index + 1) }
}));
