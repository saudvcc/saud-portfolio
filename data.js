/* هذا هو الملف الوحيد اللي تعدّله: الاسم، النبذة، التواصل، المقاطع */
window.PORTFOLIO = {

  // ── 1) الاسم والتعريف ──
  name: "سعود بن فهد",
  nameEn: "Saud bin Fahad",
  role: "مصور وصانع محتوى فيديو",
  roleEn: "Videographer & video content creator",
  photo: "covers/saud.jpg",
  bio: [
    "بدأت التصوير بعمر عشر سنوات من وقتها وأنا أنتبه كيف زاوية واحدة أو لحظة تُلتقط في وقتها تقدر تغيّر إحساس المشهد كله اليوم أصنع محتوى فيديو يبدأ من سؤال واحد وش أبي المشاهد يحس ومن هذا السؤال أبني القصة من أول لقطة توقفه إلى آخر لقطة تبقى في باله",
    "اشتغلت على مشاريع في الترفيه والمطاعم والمقاهي وصالونات الحلاقة ومنتجات الأم والطفل والمنتجات الاستهلاكية أكثر ما أستمتع فيه هو رواية القصة بالفيديو كيف أغيّر الإيقاع وأتنقّل بين التفاصيل والمشهد الكامل وأعطي المشاهد سبب يكمل"
  ],
  // النبذة بالإنجليزي
  bioEn: [
    "I started filming when I was ten. Ever since, I've noticed how a single angle, or a moment caught at the right time, can change the whole feeling of a scene. Today I make video content that starts with one question: what do I want the viewer to feel? From that question I build the story, from the first shot that stops them to the last one that stays on their mind.",
    "I've worked on projects in entertainment, restaurants, cafes, barbershops, mom and baby products, and consumer goods. What I enjoy most is telling the story through video: how I change the rhythm, move between the details and the full scene, and give the viewer a reason to keep watching."
  ],

  // ── موسيقى الخلفية: حط الملف في مجلد audio واكتب مساره هنا (فاضي = بدون موسيقى) ──
  music: "audio/bg.mp3",   // مثل: "audio/bg.mp3"

  // ── 2) التواصل (اللي تتركه فاضي ما يظهر في الموقع) ──
  contact: {
    whatsapp: "966542880050",
    email: "saudvcc@gmail.com",      // مثل: name@example.com
    instagram: ""   // اسم الحساب فقط بدون @
  },

  // ── 3) الفيديو الافتتاحي ──
  hero: { video: "videos/hero-h.mp4", cover: "covers/hero-h.jpg", videoMobile: "videos/hero-v.mp4", coverMobile: "covers/hero-v.jpg" },

  showDemo: false,

  /* ── 4) إضافة سريعة من اسم الملف: التصنيف_عنوان-المقطع.mp4 في videos، وغلافه بنفس الاسم jpg في covers
     التصنيف: ترفيه | مطاعم | مقاهي | حلاقة | أم-وطفل | منتجات | عبايات | سرد | مقابلات  (أضف _مختار لو تبيه مختار) */
  files: [],

  /* ── 5) المقاطع. featured: true = ضمن المختارة (أول 8 بالترتيب)
     title/titleEn العنوان، description/descriptionEn وصف اختياري */
  works: [
    { title: "قصة الايفون العنابي", titleEn: "The Ennabi iPhone story", category: "سرد القصص", video: "videos/story-01.mp4", cover: "covers/story-01.jpg", description: "", descriptionEn: "", featured: true, client: "المشوى العنابي", clientEn: "Ennabi Grill", result: "" },
    { title: "رحلة تفصيل العباية", titleEn: "Making an abaya", category: "العبايات", video: "videos/abaya-01.mp4", cover: "covers/abaya-01.jpg", description: "", descriptionEn: "", featured: true, client: "شار", clientEn: "Shaar", result: "" },
    { title: "من الجريل للطاولة", titleEn: "From grill to table", category: "المطاعم", video: "videos/rest-04.mp4", cover: "covers/rest-04.jpg", description: "", descriptionEn: "", featured: true, client: "برجر تشبي", clientEn: "Chubby'B", result: "" },
    { title: "هل تثق بذوق خويك بالأكل", titleEn: "Do you trust your friend's taste in food?", category: "مقابلات", video: "videos/talk-01.mp4", cover: "covers/talk-01.jpg", description: "", descriptionEn: "", featured: false, client: "", clientEn: "", result: "" },
    { title: "وش الشي اللي كل ما زاد نقص", titleEn: "What shrinks the more it grows?", category: "مقابلات", video: "videos/talk-02.mp4", cover: "covers/talk-02.jpg", description: "", descriptionEn: "", featured: false, client: "", clientEn: "", result: "" },
    { title: "البرقر بالشوكة والسكين", titleEn: "A burger with a fork and knife?", category: "مقابلات", video: "videos/talk-03.mp4", cover: "covers/talk-03.jpg", description: "", descriptionEn: "", featured: false, client: "", clientEn: "", result: "" },
    { title: "تحدي مسك الكوب", titleEn: "The cup-catching challenge", category: "مقابلات", video: "videos/talk-04.mp4", cover: "covers/talk-04.jpg", description: "", descriptionEn: "", featured: false, client: "", clientEn: "", result: "" },
    { title: "برو ماكس من أول خطوة لآخر لمسة", titleEn: "Pro Max, first step to last touch", category: "المطاعم", video: "videos/rest-07.mp4", cover: "covers/rest-07.jpg", description: "", descriptionEn: "", featured: false, client: "المشوى العنابي", clientEn: "Ennabi Grill", result: "" },
    { title: "القضايا السرية", titleEn: "The secret case files", category: "الترفيه", video: "videos/ent-11.mp4", cover: "covers/ent-11.jpg", description: "", descriptionEn: "", featured: true, client: "أنون سكيب", clientEn: "Unknown Escape Game", result: "" },
    { title: "قهوة مقطرة", titleEn: "Pour over", category: "المقاهي", video: "videos/cafe-02.mp4", cover: "covers/cafe-02.jpg", description: "", descriptionEn: "", featured: true, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "بوكس بيجون الكامل", titleEn: "The full Pigeon box", category: "الأم والطفل", video: "videos/mom-02.mp4", cover: "covers/mom-02.jpg", description: "", descriptionEn: "", featured: true, client: "رميز", clientEn: "Rmeez", result: "" },
    { title: "وينتر وندرلاند", titleEn: "Winter Wonderland", category: "الترفيه", video: "videos/ent-02.mp4", cover: "covers/ent-02.jpg", description: "", descriptionEn: "", featured: true, client: "تكوين", clientEn: "Taqueen", result: "" },
    { title: "كاميل الألماني", titleEn: "Kamill from Germany", category: "المنتجات الاستهلاكية", video: "videos/prod-02.mp4", cover: "covers/prod-02.jpg", description: "", descriptionEn: "", featured: false, client: "رميز", clientEn: "Rmeez", result: "" },
    { title: "تكوين في إثراء", titleEn: "Taqueen at Ithra", category: "الترفيه", video: "videos/ent-03.mp4", cover: "covers/ent-03.jpg", description: "", descriptionEn: "", featured: true, client: "تكوين", clientEn: "Taqueen", result: "" },
    { title: "مجموعة لانسينوه للرضاعة", titleEn: "Lansinoh breastfeeding set", category: "الأم والطفل", video: "videos/mom-01.mp4", cover: "covers/mom-01.jpg", description: "", descriptionEn: "", featured: false, client: "رميز", clientEn: "Rmeez", result: "" },
    { title: "تصميم التغليف", titleEn: "Designing the packaging", category: "العبايات", video: "videos/abaya-02.mp4", cover: "covers/abaya-02.jpg", description: "", descriptionEn: "", featured: false, client: "شار", clientEn: "Shaar", result: "" },
    { title: "توي تاون", titleEn: "Toy Town", category: "الترفيه", video: "videos/ent-01.mp4", cover: "covers/ent-01.jpg", description: "", descriptionEn: "", featured: false, client: "تكوين", clientEn: "Taqueen", result: "" },
    { title: "تحضير البرجر", titleEn: "Making the burger", category: "المطاعم", video: "videos/rest-01.mp4", cover: "covers/rest-01.jpg", description: "", descriptionEn: "", featured: false, client: "برجر تشبي", clientEn: "Chubby'B", result: "" },
    { title: "اسبريسو رمضان", titleEn: "Ramadan espresso", category: "المقاهي", video: "videos/cafe-01.mp4", cover: "covers/cafe-01.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "ويليدا سكن فود", titleEn: "Weleda Skin Food", category: "المنتجات الاستهلاكية", video: "videos/prod-01.mp4", cover: "covers/prod-01.jpg", description: "", descriptionEn: "", featured: false, client: "رميز", clientEn: "Rmeez", result: "" },
    { title: "ويليدا للأطفال", titleEn: "Weleda Baby", category: "الأم والطفل", video: "videos/mom-03.mp4", cover: "covers/mom-03.jpg", description: "", descriptionEn: "", featured: false, client: "رميز", clientEn: "Rmeez", result: "" },
    { title: "قبل وبعد تجهيز معجنات الشلال", titleEn: "Before and after: Alshallal fit-out", category: "الترفيه", video: "videos/ent-04.mp4", cover: "covers/ent-04.jpg", description: "", descriptionEn: "", featured: false, client: "تكوين", clientEn: "Taqueen", result: "" },
    { title: "أنت إيش تشوف", titleEn: "What do you see?", category: "المطاعم", video: "videos/rest-02.mp4", cover: "covers/rest-02.jpg", description: "", descriptionEn: "", featured: false, client: "برجر تشبي", clientEn: "Chubby'B", result: "" },
    { title: "لما الباريستا متعود على التصوير", titleEn: "When the barista loves the camera", category: "المقاهي", video: "videos/cafe-03.mp4", cover: "covers/cafe-03.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "جيرماكير للأطفال", titleEn: "Germacare baby care", category: "الأم والطفل", video: "videos/mom-04.mp4", cover: "covers/mom-04.jpg", description: "", descriptionEn: "", featured: false, client: "رميز", clientEn: "Rmeez", result: "" },
    { title: "احتفالات الأعداد الكبيرة", titleEn: "Group visits", category: "الترفيه", video: "videos/ent-05.mp4", cover: "covers/ent-05.jpg", description: "", descriptionEn: "", featured: false, client: "أنون سكيب", clientEn: "Unknown Escape Game", result: "" },
    { title: "بطاطس حارة", titleEn: "Spicy potatoes", category: "المطاعم", video: "videos/rest-03.mp4", cover: "covers/rest-03.jpg", description: "", descriptionEn: "", featured: false, client: "المشوى العنابي", clientEn: "Ennabi Grill", result: "" },
    { title: "تحدي الباريستا", titleEn: "Barista challenge", category: "المقاهي", video: "videos/cafe-04.mp4", cover: "covers/cafe-04.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "رضّاعة بيجون سوفت تتش", titleEn: "Pigeon SofTouch bottle", category: "الأم والطفل", video: "videos/mom-05.mp4", cover: "covers/mom-05.jpg", description: "", descriptionEn: "", featured: false, client: "رميز", clientEn: "Rmeez", result: "" },
    { title: "احتفال التخرج 2026", titleEn: "Graduation 2026 setup", category: "الترفيه", video: "videos/ent-06.mp4", cover: "covers/ent-06.jpg", description: "", descriptionEn: "", featured: false, client: "أنون سكيب", clientEn: "Unknown Escape Game", result: "" },
    { title: "تدري وش أصعب من الجوع", titleEn: "What's harder than hunger?", category: "المطاعم", video: "videos/rest-05.mp4", cover: "covers/rest-05.jpg", description: "", descriptionEn: "", featured: false, client: "المشوى العنابي", clientEn: "Ennabi Grill", result: "" },
    { title: "العميل اللي يطلب عشان يصور", titleEn: "POV: ordering just to film it", category: "المقاهي", video: "videos/cafe-05.mp4", cover: "covers/cafe-05.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "جولة في المكان", titleEn: "A tour of the venue", category: "الترفيه", video: "videos/ent-07.mp4", cover: "covers/ent-07.jpg", description: "", descriptionEn: "", featured: false, client: "أنون سكيب", clientEn: "Unknown Escape Game", result: "" },
    { title: "برو ماكس مع الغيوم", titleEn: "Pro Max on a cloudy day", category: "المطاعم", video: "videos/rest-06.mp4", cover: "covers/rest-06.jpg", description: "", descriptionEn: "", featured: false, client: "المشوى العنابي", clientEn: "Ennabi Grill", result: "" },
    { title: "لكل مناسبة كوب", titleEn: "A cup for every occasion", category: "المقاهي", video: "videos/cafe-06.mp4", cover: "covers/cafe-06.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "تجربة تتحداك", titleEn: "A challenge that can beat you", category: "الترفيه", video: "videos/ent-08.mp4", cover: "covers/ent-08.jpg", description: "", descriptionEn: "", featured: false, client: "أنون سكيب", clientEn: "Unknown Escape Game", result: "" },
    { title: "عرض السفرة", titleEn: "The spread", category: "المطاعم", video: "videos/rest-08.mp4", cover: "covers/rest-08.jpg", description: "", descriptionEn: "", featured: false, client: "معجنات الشلال", clientEn: "Alshallal Pastries", result: "" },
    { title: "مقابلات مع الزوار", titleEn: "Interviews at the bar", category: "المقاهي", video: "videos/cafe-07.mp4", cover: "covers/cafe-07.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "موظف في الشركة", titleEn: "The office employee", category: "الترفيه", video: "videos/ent-09.mp4", cover: "covers/ent-09.jpg", description: "", descriptionEn: "", featured: false, client: "أنون سكيب", clientEn: "Unknown Escape Game", result: "" },
    { title: "من الفرن للعلبة", titleEn: "From oven to box", category: "المطاعم", video: "videos/rest-09.mp4", cover: "covers/rest-09.jpg", description: "", descriptionEn: "", featured: false, client: "معجنات الشلال", clientEn: "Alshallal Pastries", result: "" },
    { title: "صرنا نفتح 24/7", titleEn: "Now open 24/7", category: "المقاهي", video: "videos/cafe-08.mp4", cover: "covers/cafe-08.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "مو مجرد لعبة هروب", titleEn: "More than an escape game", category: "الترفيه", video: "videos/ent-10.mp4", cover: "covers/ent-10.jpg", description: "", descriptionEn: "", featured: false, client: "أنون سكيب", clientEn: "Unknown Escape Game", result: "" },
    { title: "المنيو والمعجنات", titleEn: "Menu and pastries", category: "المطاعم", video: "videos/rest-10.mp4", cover: "covers/rest-10.jpg", description: "", descriptionEn: "", featured: false, client: "معجنات الشلال", clientEn: "Alshallal Pastries", result: "" },
    { title: "ليل لاين", titleEn: "Night at Line", category: "المقاهي", video: "videos/cafe-09.mp4", cover: "covers/cafe-09.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "الوقت انتهى", titleEn: "Time's up", category: "الترفيه", video: "videos/ent-12.mp4", cover: "covers/ent-12.jpg", description: "", descriptionEn: "", featured: false, client: "أنون سكيب", clientEn: "Unknown Escape Game", result: "" },
    { title: "لكل جمعة", titleEn: "For every gathering", category: "المطاعم", video: "videos/rest-11.mp4", cover: "covers/rest-11.jpg", description: "", descriptionEn: "", featured: false, client: "معجنات الشلال", clientEn: "Alshallal Pastries", result: "" },
    { title: "القهوة ضد الماتشا", titleEn: "Coffee vs matcha", category: "المقاهي", video: "videos/cafe-10.mp4", cover: "covers/cafe-10.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "داخل الغرفة", titleEn: "Inside the room", category: "الترفيه", video: "videos/ent-13.mp4", cover: "covers/ent-13.jpg", description: "", descriptionEn: "", featured: false, client: "أنون سكيب", clientEn: "Unknown Escape Game", result: "" },
    { title: "على نار الفرن", titleEn: "Straight from the oven", category: "المطاعم", video: "videos/rest-12.mp4", cover: "covers/rest-12.jpg", description: "", descriptionEn: "", featured: false, client: "معجنات الشلال", clientEn: "Alshallal Pastries", result: "" },
    { title: "موسم الشوكولاتة الساخنة", titleEn: "Hot chocolate season", category: "المقاهي", video: "videos/cafe-11.mp4", cover: "covers/cafe-11.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "عندك 60 دقيقة", titleEn: "You have 60 minutes", category: "الترفيه", video: "videos/ent-14.mp4", cover: "covers/ent-14.jpg", description: "", descriptionEn: "", featured: false, client: "أنون سكيب", clientEn: "Unknown Escape Game", result: "" },
    { title: "مقاطع تطلع لك وأنت صايم", titleEn: "What you see while fasting", category: "المقاهي", video: "videos/cafe-12.mp4", cover: "covers/cafe-12.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "المهمة", titleEn: "The mission", category: "الترفيه", video: "videos/ent-15.mp4", cover: "covers/ent-15.jpg", description: "", descriptionEn: "", featured: false, client: "أنون سكيب", clientEn: "Unknown Escape Game", result: "" },
    { title: "اقتراح المحصول", titleEn: "Recommending a bean", category: "المقاهي", video: "videos/cafe-13.mp4", cover: "covers/cafe-13.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "تجارب وضحك مع أنون", titleEn: "Fun times at Unknown", category: "الترفيه", video: "videos/ent-16.mp4", cover: "covers/ent-16.jpg", description: "", descriptionEn: "", featured: false, client: "أنون سكيب", clientEn: "Unknown Escape Game", result: "" },
    { title: "كيف خلص البانوفي", titleEn: "How did the banoffee run out?", category: "المقاهي", video: "videos/cafe-14.mp4", cover: "covers/cafe-14.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "مو مجرد ألعاب هروب", titleEn: "Not just escape games", category: "الترفيه", video: "videos/ent-17.mp4", cover: "covers/ent-17.jpg", description: "", descriptionEn: "", featured: false, client: "أنون سكيب", clientEn: "Unknown Escape Game", result: "" },
    { title: "فرع الجسر", titleEn: "Al Jisr branch", category: "المقاهي", video: "videos/cafe-15.mp4", cover: "covers/cafe-15.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "مغامرات مع الأصدقاء", titleEn: "Adventures with friends", category: "الترفيه", video: "videos/ent-18.mp4", cover: "covers/ent-18.jpg", description: "", descriptionEn: "", featured: false, client: "أنون سكيب", clientEn: "Unknown Escape Game", result: "" },
    { title: "مقابلات طلاب كلية المانع", titleEn: "Almana College interviews", category: "المقاهي", video: "videos/cafe-16.mp4", cover: "covers/cafe-16.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "مدمنين الاسبريسو في رمضان", titleEn: "Espresso lovers in Ramadan", category: "المقاهي", video: "videos/cafe-17.mp4", cover: "covers/cafe-17.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "فن الحليب", titleEn: "Latte art", category: "المقاهي", video: "videos/cafe-18.mp4", cover: "covers/cafe-18.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "اسبريسو يعدّل النفسية", titleEn: "An espresso to lift your mood", category: "المقاهي", video: "videos/cafe-19.mp4", cover: "covers/cafe-19.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "عن افتتاح فرع الجسر", titleEn: "About the Al Jisr opening", category: "المقاهي", video: "videos/cafe-20.mp4", cover: "covers/cafe-20.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "جولة مع الباريستا", titleEn: "A tour with the barista", category: "المقاهي", video: "videos/cafe-21.mp4", cover: "covers/cafe-21.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
    { title: "ليلة احتفال في لاين", titleEn: "Celebration night at Line", category: "المقاهي", video: "videos/cafe-22.mp4", cover: "covers/cafe-22.jpg", description: "", descriptionEn: "", featured: false, client: "لاين اسبريسو بار", clientEn: "Line Espresso Bar", result: "" },
  ]
};
