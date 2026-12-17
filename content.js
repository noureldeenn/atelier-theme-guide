/* Hand-written guides. Everything else in the site is generated from the theme's settings files (data.json). */
window.GUIDE = {
  start: {
    title: { ar: "ابدأ من هنا", en: "Start here" },
    lead: {
      ar: "من الرفع حتى متجر يعمل: أربع خطوات قصيرة.",
      en: "From upload to a working store in four short steps."
    },
    steps: [
      {
        t: { ar: "ارفع القالب وفعّله", en: "Upload and activate the theme" },
        b: {
          ar: "من لوحة زد افتح قسم القوالب، ارفع ملف ZIP الخاص بأتيليه كما هو دون فك الضغط، ثم فعّل القالب. أسماء الأزرار قد تختلف قليلاً بحسب إصدار اللوحة.",
          en: "In the Zid dashboard open Themes, upload the Atelier ZIP file as it is (do not unzip it), then activate the theme. Button names can differ slightly between dashboard versions."
        }
      },
      {
        t: { ar: "افتح محرر القالب", en: "Open the Theme Editor" },
        b: {
          ar: "كل ما في هذا الدليل يُضبط من محرر القالب. على اليمين قائمة الصفحات والأقسام، وعلى اليسار المعاينة. اضغط على أي قسم لتظهر إعداداته.",
          en: "Everything in this guide is set in the Theme Editor. The pages and sections list is on one side and the live preview on the other. Click a section to see its settings."
        }
      },
      {
        t: { ar: "استورد إعدادات البداية", en: "Import the starter settings" },
        b: {
          ar: "يأتي مع القالب ملف atelier-preset.json يرتّب الصفحة الرئيسية بأقسام جاهزة ومحتوى تجريبي بالعربية والإنجليزية. استورده من الصفحة الرئيسية، أو أضف الأقسام يدوياً بزر إضافة قسم.",
          en: "The theme ships with atelier-preset.json, which lays out the home page with ready-made sections and sample content in Arabic and English. Import it on the home page, or add sections by hand with Add section."
        }
      },
      {
        t: { ar: "استبدل المحتوى التجريبي", en: "Replace the sample content" },
        b: {
          ar: "البطاقات والصور التجريبية تفتح منتجات وتصنيفات حقيقية من متجرك بمجرد وجودها. استبدل الصور والنصوص بمحتواك، ثم أوقف خيار إظهار المحتوى التجريبي في كل قسم.",
          en: "Sample cards and photos open real products and categories from your store as soon as you have some. Replace the images and text with yours, then turn off Show sample content in each section."
        }
      }
    ],
    how: {
      title: { ar: "كيف تقرأ هذا الدليل", en: "How to read this guide" },
      items: [
        { ar: "ابحث بالأعلى عن أي إعداد بالعربية أو الإنجليزية، مثل «لون القضيب» أو «rail colour»، وسينقلك مباشرة إليه.", en: "Use the search at the top to find any setting in Arabic or English, such as “rail colour”, and jump straight to it." },
        { ar: "كل قسم له صفحة: شرح قصير، ثم كل التحكمات مجمّعة كما تراها في المحرر.", en: "Every section has a page: a short explanation, then all its controls grouped the way you see them in the editor." },
        { ar: "بجانب كل تحكم: نوعه، وما يغيّره، والقيم المسموحة، والقيمة الافتراضية.", en: "Next to every control: its type, what it changes, the allowed values and the default." }
      ]
    }
  },

  sections: {
    hero: {
      what: {
        ar: "البانر الرئيسي أعلى الصفحة الرئيسية. يعرض شرائح (سلايدات) بصورة وعنوان وأزرار، ويمكن أن يتحرك تلقائياً.",
        en: "The main banner at the top of the home page. It shows slides with an image, a heading and buttons, and can move automatically."
      },
      steps: [
        { ar: "افتح القسم، وأضف شريحة من قائمة الشرائح.", en: "Open the section and add a slide from the slides list." },
        { ar: "ارفع صورة الخلفية، ويفضل صورة منفصلة للجوال.", en: "Upload the background image, ideally a separate one for mobile." },
        { ar: "اكتب العنوان والوصف ونص الزر، وضع رابط الزر.", en: "Write the heading, description and button text, and set the button link." },
        { ar: "من مجموعة التصميم اضبط الألوان والارتفاع والحركة.", en: "In the style settings adjust colors, height and motion." }
      ],
      tips: [
        { ar: "استخدم صوراً عريضة بجودة جيدة، لكن لا تتجاوز بضع مئات الكيلوبايت لتبقى الصفحة سريعة.", en: "Use wide, good-quality images, but keep each to a few hundred KB so the page stays fast." },
        { ar: "الشريحة الأولى هي الأهم: هي أول ما يراه الزائر.", en: "The first slide matters most: it is the first thing visitors see." }
      ]
    },
    "clothing-rail": {
      what: {
        ar: "تُعرض قطعك كأنها معلّقة على رف في محل حقيقي. يسحب الزائر الرف، وتفتح كل قطعة نافذة سريعة بتفاصيلها وزر «عرض المنتج» الذي ينقله لصفحة المنتج.",
        en: "Your pieces hang on a rail like in a real boutique. Visitors drag the rail, and each piece opens a quick pop-up with its details and a “View product” button that goes to the product page."
      },
      steps: [
        { ar: "أضف قسم رف الملابس إلى الصفحة الرئيسية.", en: "Add the Clothing rail section to the home page." },
        { ar: "اختر المنتجات التي تريد عرضها وحدد عددها.", en: "Pick the products to show and how many." },
        { ar: "اكتب العنوان والوصف ونص الزر ورابطه.", en: "Set the heading, description, button text and link." },
        { ar: "غيّر لون القضيب وعرض القطعة وإظهار الوسوم من إعدادات التصميم.", en: "Change the rail colour, garment width and tags in the style settings." }
      ],
      tips: [
        { ar: "قبل إضافة منتجاتك يعرض القسم قطعاً تجريبية. أوقف «إظهار المحتوى التجريبي» عند جاهزية منتجاتك.", en: "Until you add your products the section shows sample garments. Turn off “Show sample content” when your products are ready." },
        { ar: "الصور الأفضل: قطع بخلفية شفافة أو نظيفة وبنسبة متقاربة.", en: "Best images: garments on a transparent or clean background with similar proportions." }
      ]
    },
    "product-customizer": {
      what: {
        ar: "يصمّم الزائر قطعته على صورة المنتج من الأمام والخلف: يكتب نصاً ورقماً، ويضيف شعاراً، ويختار لون الكتابة وحجمها، ويرى النتيجة فوراً.",
        en: "Visitors design their own piece on the front and back product photos: they type text and a number, add a logo, choose the ink color and size, and see the result at once."
      },
      steps: [
        { ar: "أضف قسم مصمم المنتج.", en: "Add the Product customizer section." },
        { ar: "اختر المنتج المرتبط (أو التصنيف).", en: "Choose the linked product (or category)." },
        { ar: "ارفع صورة الأمام وصورة الخلف للقطعة على خلفية نظيفة.", en: "Upload the front and back images of the garment on a clean background." },
        { ar: "حدّد مناطق الطباعة التي يمكن للزائر الكتابة داخلها.", en: "Set the print zones where the visitor can place their design." },
        { ar: "فعّل أو عطّل النص والرقم والشعار بحسب ما تقدمه.", en: "Turn text, number and logo on or off to match what you offer." }
      ],
      tips: [
        { ar: "هذا القسم يعرض معاينة للزائر. تأكد بنفسك من طريقة وصول تفاصيل التصميم إلى الطلب قبل أن تعد عملاءك بها.", en: "This section shows the visitor a preview. Check for yourself how the design details reach the order before you promise it to customers." }
      ]
    },
    countdown: {
      what: {
        ar: "قسم العروض المؤقتة بعدّاد تنازلي. يعرض عرضاً رئيسياً وبطاقات عروض سريعة، وزر الإضافة يضيف المنتج مباشرة للسلة.",
        en: "The timed deals section with a countdown. It shows a main deal and quick-deal cards, and the add button puts the product straight in the cart."
      },
      steps: [
        { ar: "أضف القسم واختر المنتجات.", en: "Add the section and choose the products." },
        { ar: "اضبط وقت انتهاء العرض أو الوضع اليومي المتكرر.", en: "Set the deal end time, or the repeating daily mode." },
        { ar: "يمكنك وضع رابط المنتج وتغيير الصورة من إعدادات القسم.", en: "You can set the product link and change the image in the section settings." }
      ],
      tips: [
        { ar: "يضيف الزر للسلة مباشرة فقط إذا كان المنتج متوفراً وبلا خيارات (مثل المقاس). غير ذلك ينقل الزائر لصفحة المنتج.", en: "The button adds to the cart directly only when the product is in stock and has no options (such as size). Otherwise it takes the visitor to the product page." },
        { ar: "هذا أكبر الأقسام إعداداً. ابدأ بالمحتوى ثم التصميم ولا تغيّر كل شيء مرة واحدة.", en: "This is the section with the most settings. Start with content, then style, and don’t change everything at once." }
      ]
    },
    gallery: {
      what: {
        ar: "معرض صور بعدة أنماط، منها نمط إنستغرام: شبكة صور بمقاسات قياسية، وريلز تعمل عند ظهورها على الشاشة.",
        en: "A photo gallery with several styles, including an Instagram style: a standard-size photo grid, with reels that play as they scroll into view."
      },
      steps: [
        { ar: "أضف قسم المعرض واختر نمط إنستغرام.", en: "Add the Gallery section and choose the Instagram style." },
        { ar: "اكتب اسم حسابك لتظهر روابط المتابعة. إن تركته فارغاً يفتح موقع إنستغرام العام.", en: "Enter your account name to show the follow links. If left empty the general Instagram site opens." },
        { ar: "اختر شكل الصور من «نسبة الصورة»: ريلز 9:16 أو طولي أو مربع.", en: "Choose the photo shape with “Photo ratio”: reel 9:16, portrait or square." },
        { ar: "لكل صورة يمكنك رفع فيديو فيتحول إلى ريل.", en: "For each photo you can upload a video, which turns it into a reel." }
      ],
      tips: [
        { ar: "تعمل الريلز حتى اثنتين في وقت واحد، وتتوقف عند إخفاء التبويب أو تفعيل تقليل الحركة في الجهاز.", en: "Up to two reels play at once, and they stop when the tab is hidden or the device uses reduced motion." }
      ]
    }
  },

  theme: {
    loader: {
      title: { ar: "شاشة الترحيب", en: "Welcome loader" },
      b: {
        ar: "من إعدادات القالب العامة اختر «موعد ظهور شاشة الترحيب»: في كل زيارة، أو مرة في الجلسة، أو عند إعادة تحميل الصفحة فقط (أسرع زيارة أولى). ويمكنك إيقافها كلياً.",
        en: "In the global theme settings choose “When the welcome loader plays”: every visit, once per session, or only when the page is reloaded (fastest first visit). You can also turn it off completely."
      }
    },
    speed: {
      title: { ar: "السرعة", en: "Speed" },
      b: {
        ar: "تُحمَّل أقسام الصفحة الرئيسية السفلية تدريجياً أثناء التمرير، ويمكنك التحكم بعدد الأقسام الظاهرة فوراً من إعدادات القالب العامة.",
        en: "The lower home page sections load gradually as visitors scroll, and you can control how many show immediately in the global theme settings."
      }
    }
  },

  types: {
    checkbox: { ar: "مفتاح تشغيل/إيقاف", en: "On/off switch", h: { ar: "اضغط لتفعيله أو تعطيله.", en: "Click to turn it on or off." } },
    select: { ar: "قائمة اختيار", en: "Choice list", h: { ar: "اختر خياراً واحداً من القائمة.", en: "Pick one option from the list." } },
    text: { ar: "نص", en: "Text", h: { ar: "اكتب النص مباشرة.", en: "Type the text directly." } },
    textarea: { ar: "نص طويل", en: "Long text", h: { ar: "اكتب نصاً من عدة أسطر.", en: "Type text over several lines." } },
    color: { ar: "لون", en: "Color", h: { ar: "اختر لوناً من المنتقي أو اكتب رمز اللون.", en: "Pick a color or type its hex code." } },
    range: { ar: "شريط تمرير", en: "Slider", h: { ar: "حرّك الشريط بين الحدّين.", en: "Drag the slider between the two limits." } },
    number: { ar: "رقم", en: "Number", h: { ar: "اكتب رقماً.", en: "Type a number." } },
    image: { ar: "صورة", en: "Image", h: { ar: "ارفع صورة أو اخترها من مكتبة الوسائط.", en: "Upload an image or choose one from the media library." } },
    url: { ar: "رابط", en: "Link", h: { ar: "الصق رابطاً، أو اكتب مساراً يبدأ بـ / لصفحة داخل متجرك.", en: "Paste a link, or type a path starting with / for a page in your store." } },
    list: { ar: "قائمة عناصر", en: "Repeating items", h: { ar: "أضف عناصر متكررة بزر الإضافة وأعد ترتيبها بالسحب. لكل عنصر الحقول التالية:", en: "Add repeating items with the Add button and drag to reorder. Each item has these fields:" } },
    products: { ar: "اختيار منتجات", en: "Product picker", h: { ar: "اختر منتجات من متجرك.", en: "Choose products from your store." } },
    category: { ar: "اختيار تصنيف", en: "Category picker", h: { ar: "اختر تصنيفاً من متجرك.", en: "Choose a category from your store." } },
    video: { ar: "فيديو", en: "Video", h: { ar: "ارفع فيديو أو الصق رابطه.", en: "Upload a video or paste its link." } }
  },

  groups: {
    content: { ar: "المحتوى", en: "Content" },
    style: { ar: "التصميم", en: "Style" },
    motion: { ar: "الحركة", en: "Motion" },
    vis: { ar: "الإظهار والإخفاء", en: "Visibility" }
  }
};
