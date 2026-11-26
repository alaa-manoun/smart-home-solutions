/* =========================================================
   SMART HOME SOLUTIONS — Product data (English + Arabic)
   ---------------------------------------------------------
   Everything about a product lives here, so the cards, the
   product window and the contact form always match.
     image  = the final product photograph: black-and-gold device + packaging
     focus  = where the "Close-up" view zooms in (x%, y%)
     demo   = demonstration clip shown in the product window (null = none;
              clips showing other brands' devices were removed)
     price  = guide price in Omani rials, incl. VAT, per device
   To change a price, edit it once here.
   ========================================================= */

window.SHS = window.SHS || {};

SHS.CATEGORIES = {
  security:   { en: "Security",              ar: "الأمان" },
  lighting:   { en: "Lighting",              ar: "الإضاءة" },
  comfort:    { en: "Comfort & Automation",  ar: "الراحة والأتمتة" },
  voice:      { en: "Voice Control",         ar: "التحكم الصوتي" }
};

SHS.PRODUCTS = {
  "door-lock": {
    category: "security", price: 95, featured: true, focus: [26, 40],
    image: "assets/images/products/door-lock.jpg", thumb: "assets/images/products/door-lock-640.jpg",
    demo: null,
    en: {
      name: "Smart Door Lock", tag: "Security meets a smarter tomorrow",
      desc: "Keyless entry by fingerprint, PIN code or app.",
      summary: "A refined lock for the front door. Open it with a fingerprint, a PIN code or the app, and let it lock itself behind you.",
      features: ["Fingerprint access", "PIN code access", "App control", "Auto lock"],
      uses: ["Front doors of villas and apartments", "Home offices", "Homes that welcome guests and family"],
      app: ["Lock or unlock the door from anywhere.", "Share a temporary code with guests or family.", "See who arrived and when."],
      alt: "Black and gold Smart Door Lock with fingerprint reader and keypad, shown with its Smart Home Solutions packaging"
    },
    ar: {
      name: "قفل الباب الذكي", tag: "الأمان يلتقي بغدٍ أذكى",
      desc: "دخول بلا مفاتيح عبر البصمة أو الرمز السري أو التطبيق.",
      summary: "قفل أنيق للباب الأمامي. افتحه بالبصمة أو بالرمز السري أو من التطبيق، ودعه يُقفل تلقائياً بعد خروجك.",
      features: ["الدخول بالبصمة", "الدخول بالرمز السري", "التحكم عبر التطبيق", "القفل التلقائي"],
      uses: ["الأبواب الأمامية للفلل والشقق", "المكاتب المنزلية", "المنازل التي تستقبل الضيوف والعائلة"],
      app: ["اقفل الباب أو افتحه من أي مكان.", "شارك رمزاً مؤقتاً مع الضيوف أو العائلة.", "اعرف من وصل ومتى."],
      alt: "قفل الباب الذكي باللونين الأسود والذهبي مع قارئ بصمة ولوحة أرقام، بجانب عبوته من سمارت هوم سوليوشنز"
    }
  },
  "security-camera": {
    category: "security", price: 59, featured: true, focus: [17, 58],
    image: "assets/images/products/security-camera.jpg", thumb: "assets/images/products/security-camera-640.jpg",
    demo: null,
    en: {
      name: "Smart Security Camera", tag: "See more. Feel safer.",
      desc: "2K video, night vision and motion alerts in the app.",
      summary: "A compact camera that keeps watch day and night. It notices movement, alerts you straight away and lets you speak through it.",
      features: ["2K HD video", "Night vision", "AI motion detection", "Two-way audio"],
      uses: ["Entrances and driveways", "Living areas", "Keeping an eye on home while travelling"],
      app: ["Watch live video from anywhere.", "Get an alert when motion is detected.", "Talk to visitors through the camera."],
      alt: "Black and gold Smart Security Camera with a softly lit lens, shown with its Smart Home Solutions packaging"
    },
    ar: {
      name: "كاميرا المراقبة الذكية", tag: "شاهد أكثر. اطمئن أكثر.",
      desc: "فيديو بدقة 2K ورؤية ليلية وتنبيهات بالحركة في التطبيق.",
      summary: "كاميرا أنيقة تراقب منزلك ليلاً ونهاراً؛ تلاحظ الحركة وتنبّهك فوراً، وتتيح لك التحدث من خلالها.",
      features: ["فيديو بدقة 2K", "رؤية ليلية", "كشف الحركة بالذكاء الاصطناعي", "صوت ثنائي الاتجاه"],
      uses: ["المداخل وممرات السيارات", "مناطق المعيشة", "متابعة المنزل أثناء السفر"],
      app: ["شاهد البث المباشر من أي مكان.", "استلم تنبيهاً عند رصد أي حركة.", "تحدّث مع الزوار عبر الكاميرا."],
      alt: "كاميرا المراقبة الذكية باللونين الأسود والذهبي بعدسة مضاءة بهدوء، بجانب عبوتها"
    }
  },
  "light-switch": {
    category: "lighting", price: 29, featured: true, focus: [18, 44],
    image: "assets/images/products/light-switch.jpg", thumb: "assets/images/products/light-switch-640.jpg",
    demo: { src: "assets/video/demos/lights.mp4", poster: "assets/video/demos/lights.jpg" },
    en: {
      name: "Smart Light Switch", tag: "Control your world",
      desc: "A glass touch panel to switch and dim every room.",
      summary: "Replaces an ordinary switch with a backlit glass panel. Brighten, dim or switch off with a touch, and set the mood for every room from the app.",
      features: ["Premium touch control", "Brightness up and down", "Smart home compatible", "Easy installation"],
      uses: ["Living rooms and majlis", "Bedrooms", "Corridors and staircases"],
      app: ["Switch rooms on or off with one tap.", "Slide to set the brightness.", "Save lighting scenes for morning and evening."],
      alt: "Black glass Smart Light Switch with gold frame and softly lit controls, shown with its packaging"
    },
    ar: {
      name: "مفتاح الإضاءة الذكي", tag: "تحكّم في عالمك",
      desc: "لوحة لمس زجاجية لتشغيل الإضاءة وتعتيمها في كل غرفة.",
      summary: "يستبدل المفتاح التقليدي بلوحة زجاجية مضيئة. ارفع الإضاءة أو خفّفها أو أطفئها بلمسة، واضبط أجواء كل غرفة من التطبيق.",
      features: ["تحكم فاخر باللمس", "رفع الإضاءة وخفضها", "متوافق مع المنزل الذكي", "تركيب سهل"],
      uses: ["غرف المعيشة والمجالس", "غرف النوم", "الممرات والسلالم"],
      app: ["شغّل إضاءة الغرف أو أطفئها بلمسة.", "حرّك المؤشر لضبط السطوع.", "احفظ مشاهد إضاءة للصباح والمساء."],
      alt: "مفتاح الإضاءة الذكي بلوحة لمس زجاجية سوداء وإطار ذهبي وأزرار مضاءة بهدوء، بجانب عبوته"
    }
  },
  "curtain-controller": {
    category: "comfort", price: 75, featured: false, focus: [15, 42],
    image: "assets/images/products/curtain-controller.jpg", thumb: "assets/images/products/curtain-controller-640.jpg",
    demo: { src: "assets/video/demos/curtains.mp4", poster: "assets/video/demos/curtains.jpg" },
    en: {
      name: "Smart Curtain Controller", tag: "Automate your comfort",
      desc: "Open, pause or close your curtains, quietly.",
      summary: "A wall panel with open, pause and close controls that moves your curtains smoothly. Set them to follow the time of day, or simply ask.",
      features: ["Open and close at a touch", "Pause at any point", "Quiet, smooth operation", "Smart home integration"],
      uses: ["Bedrooms", "Living rooms with large windows", "Rooms facing the afternoon sun"],
      app: ["Open or close curtains from anywhere.", "Schedule them for sunrise and the afternoon heat.", "Link them with lights in one routine."],
      alt: "Black and gold Smart Curtain Controller wall panel with open, pause and close buttons, shown with its packaging"
    },
    ar: {
      name: "وحدة التحكم الذكية بالستائر", tag: "راحتك.. تلقائياً",
      desc: "افتح ستائرك أو أوقفها أو أغلقها بهدوء.",
      summary: "لوحة جدارية بأزرار للفتح والإيقاف والإغلاق تحرّك ستائرك بسلاسة. اضبطها لتتبع أوقات اليوم، أو اطلب ذلك ببساطة.",
      features: ["فتح وإغلاق بلمسة", "إيقاف عند أي موضع", "تشغيل هادئ وسلس", "تكامل مع المنزل الذكي"],
      uses: ["غرف النوم", "غرف المعيشة ذات النوافذ الكبيرة", "الغرف المواجهة لشمس الظهيرة"],
      app: ["افتح الستائر أو أغلقها من أي مكان.", "جدولها مع شروق الشمس وحرارة الظهيرة.", "اربطها بالإضاءة في روتين واحد."],
      alt: "وحدة التحكم الذكية بالستائر باللونين الأسود والذهبي بأزرار الفتح والإيقاف والإغلاق، بجانب عبوتها"
    }
  },
  "thermostat": {
    category: "comfort", price: 69, featured: true, focus: [79, 66],
    image: "assets/images/products/thermostat.jpg", thumb: "assets/images/products/thermostat-640.jpg",
    demo: null,
    en: {
      name: "Smart Thermostat", tag: "Comfort. Control. A smarter home.",
      desc: "Precise cooling and heating, from the wall or the app.",
      summary: "A round glass display that shows the temperature at a glance. Set the perfect temperature on the device or in the app, wherever you are.",
      features: ["Heating and cooling control", "Energy saving", "Smart home integration", "Control from anywhere"],
      uses: ["Bedrooms and living rooms", "Majlis areas", "Homes that cool all day"],
      app: ["Set the temperature from anywhere.", "Cool the house before you arrive.", "Switch between cooling and heating."],
      alt: "Black and gold Smart Thermostat with a round display showing 22°C, shown with its packaging"
    },
    ar: {
      name: "منظم الحرارة الذكي", tag: "راحة. تحكّم. منزل أذكى.",
      desc: "تحكم دقيق في التبريد والتدفئة من الجهاز أو التطبيق.",
      summary: "شاشة زجاجية دائرية تعرض درجة الحرارة بنظرة واحدة. اضبط الحرارة المثالية من الجهاز أو من التطبيق أينما كنت.",
      features: ["التحكم في التدفئة والتبريد", "توفير الطاقة", "تكامل مع المنزل الذكي", "تحكم من أي مكان"],
      uses: ["غرف النوم والمعيشة", "المجالس", "المنازل التي يعمل فيها التكييف طوال اليوم"],
      app: ["اضبط الحرارة من أي مكان.", "برّد المنزل قبل وصولك.", "بدّل بين التبريد والتدفئة."],
      alt: "منظم الحرارة الذكي باللونين الأسود والذهبي بشاشة دائرية تعرض 22 درجة، بجانب عبوته"
    }
  },
  "smart-speaker": {
    category: "voice", price: 49, featured: false, focus: [24, 63],
    image: "assets/images/products/smart-speaker.jpg", thumb: "assets/images/products/smart-speaker-640.jpg",
    demo: null,
    en: {
      name: "Smart Speaker", tag: "Voice assistant for a smarter home",
      desc: "Premium sound and hands-free control of your home.",
      summary: "Ask it to close the curtains or dim the lights and it happens. The Smart Speaker plays music in rich sound and gives you hands-free control of every connected device.",
      features: ["Voice control", "Smart home integration", "Wi-Fi connected", "Premium sound"],
      uses: ["Living rooms and kitchens", "Bedrooms", "Hands-free control for the whole family"],
      app: ["Link the speaker to your home in the app.", "Choose which rooms it can control.", "Play your music and adjust the volume."],
      alt: "Black and gold Smart Speaker with a softly lit top ring, shown with its packaging"
    },
    ar: {
      name: "السماعة الذكية", tag: "مساعد صوتي لمنزل أذكى",
      desc: "صوت فاخر وتحكم بالمنزل دون استخدام اليدين.",
      summary: "اطلب منها إغلاق الستائر أو خفض الإضاءة وسيتم ذلك. تشغّل السماعة الذكية الموسيقى بصوت غني، وتمنحك تحكماً صوتياً بكل الأجهزة المتصلة.",
      features: ["تحكم صوتي", "تكامل مع المنزل الذكي", "اتصال Wi-Fi", "صوت فاخر"],
      uses: ["غرف المعيشة والمطابخ", "غرف النوم", "تحكم دون استخدام اليدين لكل أفراد العائلة"],
      app: ["اربط السماعة بمنزلك من التطبيق.", "اختر الغرف التي يمكنها التحكم بها.", "شغّل موسيقاك واضبط مستوى الصوت."],
      alt: "السماعة الذكية باللونين الأسود والذهبي بحلقة علوية مضاءة بهدوء، بجانب عبوتها"
    }
  }
};

/* Order used on the Products page */
SHS.ORDER = ["door-lock", "security-camera", "light-switch", "curtain-controller", "thermostat", "smart-speaker"];

/* Routines for the "Experience your smart home" demo */
SHS.ROUTINES = {
  home:  { lights: true,  bright: 85, curtains: "open",   climate: true,  temp: 22, door: "unlocked", camera: false },
  movie: { lights: true,  bright: 15, curtains: "closed", climate: true,  temp: 23, door: "locked",   camera: false },
  night: { lights: false, bright: 30, curtains: "closed", climate: true,  temp: 24, door: "locked",   camera: true },
  away:  { lights: false, bright: 30, curtains: "closed", climate: false, temp: 24, door: "locked",   camera: true }
};
