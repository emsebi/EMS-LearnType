// Original bilingual educational practice passages; sources provided where applicable.
const READING_CATEGORIES = {
  "science": [
    "علم و طبیعت",
    "Science and nature"
  ],
  "tech": [
    "فناوری و امنیت",
    "Technology and security"
  ],
  "life": [
    "زندگی و مهارت",
    "Life skills"
  ],
  "health": [
    "سلامت و عادت ها",
    "Health and habits"
  ],
  "money": [
    "سواد مالی",
    "Financial literacy"
  ],
  "culture": [
    "فرهنگ و تفکر",
    "Culture and thinking"
  ]
};
const READING_LIBRARY = [
  {
    "id": 1,
    "category": "science",
    "title": {
      "fa": "روز و شب",
      "en": "Day and night"
    },
    "text": {
      "fa": "زمین به دور محور خود می چرخد. زمانی که بخش مورد نظر ما رو به خورشید است روز را تجربه می کنیم و وقتی از نور مستقیم خورشید دور می شود شب فرا می رسد. چرخش زمین همچنین توضیح می دهد چرا خورشید در آسمان از شرق به غرب حرکت می کند. این حرکت ظاهری حاصل تغییر موقعیت ناظر روی زمین است.",
      "en": "Earth rotates around its axis. When our part of the planet faces the Sun we experience daylight. As it turns away from direct sunlight we experience night. This rotation also explains why the Sun appears to travel across the sky from east to west. The apparent movement comes from our changing position on the rotating Earth."
    },
    "source": "https://science.nasa.gov/earth/facts/"
  },
  {
    "id": 2,
    "category": "science",
    "title": {
      "fa": "راز فصل ها",
      "en": "The seasons"
    },
    "text": {
      "fa": "فصل های سال بیشتر به دلیل انحراف محور زمین به وجود می آیند. هنگامی که نیمکره شمالی به سمت خورشید متمایل است نور خورشید مستقیم تر می تابد و روزها طولانی تر هستند. در همان زمان نیمکره جنوبی زمستان را تجربه می کند. بنابراین فاصله زمین تا خورشید علت اصلی تغییر فصل ها نیست.",
      "en": "The seasons are mainly caused by the tilt of the axis of Earth. When the northern hemisphere tilts toward the Sun it receives more direct sunlight and has longer days. At the same time the southern hemisphere experiences winter. The changing distance between Earth and the Sun is not the main reason for the seasons."
    },
    "source": "https://science.nasa.gov/earth/facts/"
  },
  {
    "id": 3,
    "category": "science",
    "title": {
      "fa": "سفر یک قطره آب",
      "en": "The journey of water"
    },
    "text": {
      "fa": "آب در طبیعت پیوسته میان سطح زمین و جو در حرکت است. گرمای خورشید موجب تبخیر آب می شود. بخار آب در شرایط مناسب سرد شده و قطره های کوچک ابر را تشکیل می دهد. بارش بخشی از این آب را به زمین باز می گرداند و جریان رودخانه یا نفوذ در خاک مسیر سفر را ادامه می دهد.",
      "en": "Water moves continuously between the surface of Earth and the atmosphere. Solar energy helps water evaporate from lakes and oceans. Under suitable conditions the vapor cools and forms tiny droplets in clouds. Precipitation returns some water to the ground. Rivers and underground movement continue the journey until water eventually reaches another part of the cycle."
    },
    "source": "https://www.noaa.gov/education/resource-collections/freshwater/water-cycle"
  },
  {
    "id": 4,
    "category": "science",
    "title": {
      "fa": "چهره ماه",
      "en": "Phases of the Moon"
    },
    "text": {
      "fa": "ماه از خود نور مرئی تولید نمی کند و بیشتر نور خورشید را بازتاب می دهد. در جریان گردش ماه به دور زمین بخش روشن آن از دید ما تغییر می کند. هلال و ماه کامل نتیجه همین تغییر زاویه دید هستند. سایه زمین در ماه گرفتگی نقش دارد اما دلیل عادی تغییر شکل ظاهری ماه نیست.",
      "en": "The Moon reflects sunlight rather than producing its own visible light. As it travels around Earth we see different portions of its illuminated side. A crescent and a full Moon are different views of the same object. The shadow of Earth matters during a lunar eclipse but it does not cause the ordinary phases of the Moon."
    },
    "source": "https://science.nasa.gov/moon/"
  },
  {
    "id": 5,
    "category": "science",
    "title": {
      "fa": "هوا و اقلیم",
      "en": "Weather and climate"
    },
    "text": {
      "fa": "هوا وضعیت جو در زمان و مکان مشخص است. ممکن است امروز باران ببارد و فردا آسمان صاف باشد. اقلیم به الگوهای آب و هوا در دوره های طولانی اشاره دارد. برای شناخت اقلیم یک منطقه باید داده های سال های متعدد را بررسی کرد. یک روز سرد یا گرم به تنهایی برای نتیجه گیری درباره تغییر اقلیم کافی نیست.",
      "en": "Weather describes the atmosphere at a particular time and place. Rain may fall today while tomorrow brings clear skies. Climate describes patterns of weather over long periods. Understanding the climate of a region requires observations collected across many years. A single unusually cold or warm day is not enough to establish a long term climate trend."
    },
    "source": null
  },
  {
    "id": 6,
    "category": "science",
    "title": {
      "fa": "زمین لرزه",
      "en": "Earthquakes"
    },
    "text": {
      "fa": "صفحه های سنگی بزرگ سطح زمین به آرامی حرکت می کنند. در بعضی گسل ها اصطکاک مانع حرکت آزادانه می شود و تنش به مرور افزایش می یابد. هنگامی که سنگ ها ناگهان جابجا می شوند انرژی به شکل موج های لرزه ای آزاد می شود. بررسی این موج ها به شناخت ساختار داخلی زمین نیز کمک می کند.",
      "en": "Large rocky plates at the surface of Earth move slowly. Along some faults friction prevents smooth movement and stress builds over time. When rocks suddenly slip the stored energy travels outward as seismic waves. Instruments record these waves and help scientists investigate earthquakes as well as the structure of the interior of our planet."
    },
    "source": "https://www.usgs.gov/programs/earthquake-hazards/science-earthquakes"
  },
  {
    "id": 7,
    "category": "science",
    "title": {
      "fa": "نور و صدا",
      "en": "Light and sound"
    },
    "text": {
      "fa": "صدا برای انتشار به محیط مادی مانند هوا یا آب نیاز دارد. نور می تواند در فضای خالی نیز حرکت کند. سرعت نور بسیار بیشتر از سرعت صدا در هوا است. به همین دلیل هنگام یک رعد و برق دور ابتدا درخشش را می بینیم و سپس صدای آن را می شنویم. اختلاف زمان به فاصله رویداد بستگی دارد.",
      "en": "Sound needs a material medium such as air or water in order to travel. Light can move through empty space. Light also travels much faster than sound in air. During a distant thunderstorm we therefore see the flash before we hear the thunder. The delay between these observations depends on the distance to the event."
    },
    "source": null
  },
  {
    "id": 8,
    "category": "science",
    "title": {
      "fa": "گیاه و نور",
      "en": "Plants and light"
    },
    "text": {
      "fa": "گیاهان سبز از انرژی نور برای ساخت مواد آلی از آب و دی اکسید کربن استفاده می کنند. در فرایند فتوسنتز اکسیژن نیز آزاد می شود. گیاهان علاوه بر نور به شرایط مناسبی مانند آب و مواد معدنی نیاز دارند. مقدار مناسب هر عامل به نوع گیاه و محیط رشد آن بستگی دارد.",
      "en": "Green plants use light energy to make organic compounds from water and carbon dioxide. Oxygen is released during photosynthesis. Plants also need suitable conditions for growth including water and mineral nutrients. The right amount of each resource depends on the species and its environment. A plant adapted to shade may not thrive in intense direct sunlight."
    },
    "source": null
  },
  {
    "id": 9,
    "category": "tech",
    "title": {
      "fa": "نام دامنه",
      "en": "Domain names"
    },
    "text": {
      "fa": "برای باز کردن یک سایت معمولا نام آن را به خاطر می سپاریم و نه نشانی عددی سرور را. سامانه نام دامنه میان این نام ها و اطلاعات مورد نیاز شبکه ارتباط برقرار می کند. ذخیره موقت پاسخ ها نیز تعداد درخواست های تکراری را کاهش می دهد. به همین دلیل تغییر یک رکورد همیشه برای همه کاربران بلافاصله دیده نمی شود.",
      "en": "People usually remember website names rather than the numerical addresses of servers. The domain name system connects these names with information needed by network applications. Cached answers can reduce repeated requests and improve response times. A changed record may therefore take time to appear for every user because older cached answers may remain valid until they expire."
    },
    "source": null
  },
  {
    "id": 10,
    "category": "tech",
    "title": {
      "fa": "رمز عبور مستقل",
      "en": "Unique passwords"
    },
    "text": {
      "fa": "استفاده از یک رمز عبور برای چند حساب ریسک مشترکی ایجاد می کند. اگر اطلاعات یکی از سرویس ها افشا شود مهاجم ممکن است همان رمز را در سرویس های دیگر امتحان کند. رمزهای طولانی و متفاوت همراه با یک مدیر رمز عبور معتبر می توانند این خطر را کاهش دهند. محافظت از خود مدیر رمز نیز اهمیت دارد.",
      "en": "Using the same password for several accounts creates a shared risk. If one service exposes credentials an attacker may try the same password elsewhere. Long unique passwords stored in a reputable password manager can reduce this risk. The password manager itself deserves careful protection because it holds the keys to many important accounts."
    },
    "source": "https://www.cisa.gov/secure-our-world"
  },
  {
    "id": 11,
    "category": "tech",
    "title": {
      "fa": "احراز هویت چندمرحله ای",
      "en": "Multifactor authentication"
    },
    "text": {
      "fa": "احراز هویت چندمرحله ای یک لایه دیگر به فرایند ورود اضافه می کند. در این حالت داشتن رمز عبور به تنهایی همیشه کافی نیست. روش هایی مانند کلید امنیتی یا برنامه تولید رمز یکبار مصرف می توانند کمک کنند. همه روش ها امنیت یکسانی ندارند و بهتر است درخواست های ورود ناشناس را تایید نکنیم.",
      "en": "Multifactor authentication adds another layer to the sign in process. Knowing a password alone may no longer be enough to access an account. Security keys and authenticator applications are examples of additional methods. These methods do not all provide the same level of protection. Never approve an unexpected sign in request simply to make a notification disappear."
    },
    "source": "https://www.cisa.gov/secure-our-world"
  },
  {
    "id": 12,
    "category": "tech",
    "title": {
      "fa": "پیام فریبنده",
      "en": "Phishing messages"
    },
    "text": {
      "fa": "پیام های فریبنده اغلب تلاش می کنند کاربر را برای تصمیم فوری تحت فشار قرار دهند. ممکن است فرستنده ظاهرا یک بانک یا همکار باشد و درخواست ورود به حساب یا پرداخت پول کند. به جای اعتماد به لینک داخل پیام بهتر است از مسیر شناخته شده و مستقل به سرویس مراجعه کنیم و هویت فرستنده را بررسی کنیم.",
      "en": "Phishing messages often pressure people to make quick decisions. A sender may pretend to be a bank or a colleague and request a payment or account sign in. Instead of trusting the link in the message use a familiar independent route to the service. Verify unusual requests through a separate trusted communication channel."
    },
    "source": "https://www.cisa.gov/cybersecurity-awareness-month"
  },
  {
    "id": 13,
    "category": "tech",
    "title": {
      "fa": "نسخه پشتیبان",
      "en": "Backup and recovery"
    },
    "text": {
      "fa": "داشتن فایل پشتیبان به تنهایی تضمین نمی کند که بازیابی موفق خواهد بود. بهتر است نسخه های مهم در محل های مستقل نگهداری شوند و بازیابی آنها به صورت دوره ای آزمایش شود. یک نسخه جدا از سامانه اصلی می تواند در برابر حذف تصادفی یا برخی حملات مفید باشد. زمان بازیابی نیز بخشی از برنامه پشتیبان گیری است.",
      "en": "A backup file alone does not guarantee successful recovery. Important copies should be stored in independent locations and restoration should be tested periodically. A copy isolated from the main system can help protect against accidental deletion and certain attacks. A good backup plan also considers how much time recovery will take and how much recent work might be lost."
    },
    "source": null
  },
  {
    "id": 14,
    "category": "tech",
    "title": {
      "fa": "حافظه و ذخیره سازی",
      "en": "Memory and storage"
    },
    "text": {
      "fa": "حافظه اصلی رایانه فضای کاری سریع برای برنامه های در حال اجرا فراهم می کند. اطلاعات آن معمولا با قطع برق از بین می رود. ذخیره ساز برای نگهداری بلندمدت فایل ها و برنامه ها استفاده می شود. افزایش ظرفیت حافظه و افزایش فضای دیسک دو کار متفاوت هستند و هر کدام مشکل خاصی را برطرف می کنند.",
      "en": "Main memory provides a fast working area for running applications. Its contents are usually lost when power is removed. Storage holds files and programs for longer periods. Increasing memory capacity and adding disk space address different problems. A computer that struggles with many open applications may need more memory even when its storage device has plenty of free space."
    },
    "source": null
  },
  {
    "id": 15,
    "category": "tech",
    "title": {
      "fa": "به روزرسانی نرم افزار",
      "en": "Software updates"
    },
    "text": {
      "fa": "برخی به روزرسانی ها تنها ظاهر یا قابلیت های یک برنامه را تغییر نمی دهند. آنها ممکن است ضعف های امنیتی شناخته شده را نیز اصلاح کنند. نصب نسخه های معتبر از مسیر رسمی و برنامه ریزی برای به روزرسانی سامانه های مهم به کاهش خطر کمک می کند. در محیط کاری بهتر است تغییرات حساس ابتدا در محیط آزمایشی بررسی شوند.",
      "en": "Software updates do more than introduce new features or change an interface. They can fix known security weaknesses. Installing trusted updates from official channels helps reduce exposure to threats. In a workplace critical changes should be tested before broad deployment. A clear recovery plan makes it easier to respond if an update causes an unexpected problem."
    },
    "source": "https://www.cisa.gov/cybersecurity-awareness-month"
  },
  {
    "id": 16,
    "category": "tech",
    "title": {
      "fa": "تاخیر و سرعت شبکه",
      "en": "Latency and bandwidth"
    },
    "text": {
      "fa": "پهنای باند بیان می کند چه مقدار داده در یک بازه زمانی می تواند از یک مسیر عبور کند. تاخیر زمان لازم برای رسیدن داده یا دریافت پاسخ را توصیف می کند. ارتباطی با ظرفیت زیاد ممکن است تاخیر بالایی داشته باشد. برای تماس تصویری و بازی تعاملی کاهش تاخیر اهمیت دارد اما برای انتقال فایل بزرگ ظرفیت مسیر نیز مهم است.",
      "en": "Bandwidth describes how much data a connection can carry over a given period. Latency describes the time required for data to travel or for a response to return. A high capacity connection can still have considerable delay. Interactive conversations depend on timely responses while large file transfers also benefit from higher bandwidth."
    },
    "source": null
  },
  {
    "id": 17,
    "category": "life",
    "title": {
      "fa": "مدیریت زمان",
      "en": "Time management"
    },
    "text": {
      "fa": "وقتی چند کار همزمان داریم انتخاب یک اولویت روشن از شروع تصادفی همه کارها مفیدتر است. می توان کارهای بزرگ را به بخش های کوچک تقسیم کرد و برای هر بخش نتیجه مشخصی در نظر گرفت. نوشتن کار بعدی پیش از پایان روز نیز شروع فعالیت در روز بعد را آسان تر می کند و از فراموش شدن جزئیات جلوگیری می کند.",
      "en": "When several tasks compete for attention a clear priority can be more useful than starting everything at once. Large tasks can be divided into smaller steps with concrete outcomes. Writing down the next action before ending a work session makes it easier to resume later. This simple habit also reduces the chance of forgetting an important detail."
    },
    "source": null
  },
  {
    "id": 18,
    "category": "life",
    "title": {
      "fa": "یادگیری با توضیح دادن",
      "en": "Learning through explanation"
    },
    "text": {
      "fa": "پس از خواندن یک مطلب تلاش کن مفهوم اصلی آن را با زبان خودت توضیح بدهی. اگر نتوانستی بخشی را روشن بیان کنی همان قسمت نیاز به بررسی دوباره دارد. استفاده از مثال ساده و ارتباط دادن موضوع با تجربه روزمره به فهم بهتر کمک می کند. هدف تکرار واژه ها نیست بلکه فهم ارتباط میان ایده ها است.",
      "en": "After reading a subject try to explain its main idea in your own words. If part of the explanation is unclear it may need further study. A simple example can connect an abstract idea with everyday experience. The goal is not to repeat the original wording but to understand the relationships between ideas."
    },
    "source": null
  },
  {
    "id": 19,
    "category": "life",
    "title": {
      "fa": "یادداشت موثر",
      "en": "Useful notes"
    },
    "text": {
      "fa": "یادداشت خوب قرار نیست تمام جمله های یک سخنرانی را تکرار کند. می توان نکته های اصلی را همراه با مثال و پرسش های حل نشده ثبت کرد. پس از پایان جلسه مرور یادداشت ها فرصت مناسبی برای تکمیل بخش های مبهم است. یک عنوان روشن و تاریخ مشخص پیدا کردن اطلاعات را در آینده آسان تر می کند.",
      "en": "Useful notes do not need to reproduce every sentence of a presentation. Record the main ideas along with examples and unanswered questions. Reviewing those notes soon after the session creates an opportunity to clarify uncertain details. A descriptive title and a date also make information easier to locate when you need it again."
    },
    "source": null
  },
  {
    "id": 20,
    "category": "life",
    "title": {
      "fa": "حل مسئله",
      "en": "Problem solving"
    },
    "text": {
      "fa": "پیش از تغییر یک سامانه بهتر است مشکل را به صورت روشن تعریف کنیم. مشاهده دقیق شرایط وقوع خطا می تواند محدوده جستجو را کوچک کند. اگر چند عامل را همزمان تغییر دهیم تشخیص علت واقعی دشوار می شود. تغییر مرحله ای همراه با ثبت نتیجه به ما کمک می کند راه حل قابل تکرار پیدا کنیم.",
      "en": "Before changing a system define the problem clearly. Observing the circumstances in which an error occurs can narrow the search. Changing several variables at once makes it harder to determine the actual cause. A controlled sequence of changes with recorded results can help produce a solution that other people are able to repeat."
    },
    "source": null
  },
  {
    "id": 21,
    "category": "life",
    "title": {
      "fa": "گفتگوی موثر",
      "en": "Effective communication"
    },
    "text": {
      "fa": "وقتی نظر شخص دیگری را می شنویم بهتر است پیش از پاسخ دادن از درک درست آن مطمئن شویم. پرسیدن یک سوال روشن می تواند از سوء تفاهم جلوگیری کند. بیان خواسته به صورت مشخص نیز بهتر از انتظار داشتن برای حدس زدن طرف مقابل است. احترام به تفاوت دیدگاه ها به معنای موافقت با همه آنها نیست.",
      "en": "When listening to another person make sure you understand the message before replying. A clear question can prevent unnecessary misunderstanding. Stating a request directly is often better than expecting others to guess what you need. Respecting a different point of view does not require agreement with it. A useful conversation can reveal information that both people were missing."
    },
    "source": null
  },
  {
    "id": 22,
    "category": "life",
    "title": {
      "fa": "پروژه کوچک",
      "en": "A small project"
    },
    "text": {
      "fa": "یک پروژه کوچک زمانی موفق تر است که نتیجه نهایی آن از ابتدا مشخص باشد. به جای اضافه کردن همه امکانات ممکن می توان ابتدا ضروری ترین نیاز را برطرف کرد. پس از آزمایش نسخه اولیه بازخورد کاربران مسیر بهبود را نشان می دهد. نگهداری مستندات کوتاه نیز استفاده و توسعه بعدی را آسان تر می کند.",
      "en": "A small project benefits from a clear definition of its intended result. Instead of adding every possible feature begin with the most important need. Feedback from people who use an early version can guide further improvement. Short documentation makes later maintenance easier and helps new users understand how to get started."
    },
    "source": null
  },
  {
    "id": 23,
    "category": "health",
    "title": {
      "fa": "حرکت روزانه",
      "en": "Daily movement"
    },
    "text": {
      "fa": "فعالیت بدنی تنها به ورزش در باشگاه محدود نمی شود. پیاده روی و دوچرخه سواری و بسیاری از کارهای روزمره نیز به حرکت بدن نیاز دارند. انتخاب فعالیت مناسب با توانایی و شرایط فرد اهمیت دارد. ایجاد فرصت های کوچک برای حرکت در طول روز می تواند به شکل گیری عادت فعال تر کمک کند.",
      "en": "Physical activity is not limited to exercise in a gym. Walking and cycling and many ordinary household tasks also involve movement. Choose activities appropriate to your abilities and circumstances. Finding small opportunities to move throughout the day can help build a more active routine. Regular activity supports both physical health and general well being."
    },
    "source": "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
  },
  {
    "id": 24,
    "category": "health",
    "title": {
      "fa": "محیط مطالعه",
      "en": "A comfortable workspace"
    },
    "text": {
      "fa": "برای کار طولانی با رایانه بهتر است نور محیط و موقعیت صفحه نمایش مناسب باشد. دست ها باید بتوانند بدون فشار غیر ضروری روی صفحه کلید حرکت کنند. تغییر وضعیت بدن و فاصله گرفتن کوتاه از صفحه نمایش می تواند فرصتی برای استراحت فراهم کند. هدف ایجاد شرایط راحت و قابل تنظیم برای کار روزانه است.",
      "en": "A comfortable workspace starts with suitable lighting and a useful screen position. Your hands should be able to move across the keyboard without unnecessary tension. Changing position and taking short breaks from the display can provide opportunities to rest. The goal is to create an adjustable environment that supports comfortable daily work."
    },
    "source": null
  },
  {
    "id": 25,
    "category": "health",
    "title": {
      "fa": "برنامه خواب",
      "en": "A sleep routine"
    },
    "text": {
      "fa": "داشتن زمان نسبتا منظم برای خواب و بیداری می تواند به ایجاد یک برنامه روزانه پایدار کمک کند. محیط آرام و کاهش مزاحمت ها پیش از خواب از عادت های مفید هستند. نیاز به خواب در افراد مختلف یکسان نیست. اگر مشکل خواب ادامه پیدا کند بررسی علت آن با متخصص سلامت مناسب تر از توصیه های تصادفی است.",
      "en": "A reasonably regular schedule for sleeping and waking can support a stable daily routine. A quiet environment and fewer disturbances before bedtime are useful habits. Sleep needs vary among individuals. If difficulty sleeping continues it is better to discuss the underlying problem with a qualified health professional rather than rely on random advice."
    },
    "source": null
  },
  {
    "id": 26,
    "category": "health",
    "title": {
      "fa": "خواندن برچسب مواد غذایی",
      "en": "Food labels"
    },
    "text": {
      "fa": "برچسب مواد غذایی می تواند اطلاعاتی درباره ترکیبات و مقدار مواد مغذی در اختیار خریدار قرار دهد. مقایسه دو محصول زمانی مفیدتر است که مبنای مقایسه یکسان باشد. مقدار نوشته شده برای یک وعده ممکن است با کل بسته تفاوت داشته باشد. توجه به این تفاوت از برداشت اشتباه درباره مقدار مصرف جلوگیری می کند.",
      "en": "Food labels can provide information about ingredients and nutrient amounts. Comparing two products is more useful when the comparison uses equivalent serving sizes or weights. A value listed for one serving may differ considerably from the amount in an entire package. Paying attention to that distinction helps avoid confusion about how much you consume."
    },
    "source": null
  },
  {
    "id": 27,
    "category": "health",
    "title": {
      "fa": "استراحت در تمرین",
      "en": "Breaks during practice"
    },
    "text": {
      "fa": "هنگام تمرین یک مهارت تکراری بهتر است به نشانه های خستگی توجه کنیم. اگر انگشتان یا مچ دست ناراحت شوند ادامه تمرین با فشار بیشتر راه مناسبی نیست. توقف کوتاه و بررسی وضعیت نشستن می تواند مفید باشد. در صورت درد مداوم بهتر است از راهنمایی متخصص سلامت استفاده شود.",
      "en": "During repeated skill practice pay attention to signs of fatigue. If fingers or wrists become uncomfortable it is not helpful to force yourself to continue at greater intensity. A short break and a review of your working position may help. Persistent pain deserves attention from a qualified health professional instead of being ignored."
    },
    "source": null
  },
  {
    "id": 28,
    "category": "money",
    "title": {
      "fa": "صندوق اضطراری",
      "en": "Emergency savings"
    },
    "text": {
      "fa": "هزینه های پیش بینی نشده می توانند برنامه مالی یک خانواده را تغییر دهند. کنار گذاشتن مبلغی متناسب با شرایط برای موارد ضروری می تواند وابستگی به بدهی را کاهش دهد. مقدار مناسب پس انداز اضطراری برای همه یکسان نیست و به هزینه های ضروری و درآمد و وضعیت زندگی بستگی دارد. دسترسی به این پول در زمان نیاز نیز مهم است.",
      "en": "Unexpected expenses can disrupt a household budget. Setting aside a suitable amount for emergencies may reduce the need to borrow when a problem occurs. The appropriate amount depends on necessary expenses and income stability and personal circumstances. An emergency fund should also be accessible when needed rather than tied to an unsuitable long term commitment."
    },
    "source": "https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/"
  },
  {
    "id": 29,
    "category": "money",
    "title": {
      "fa": "سود مرکب",
      "en": "Compound interest"
    },
    "text": {
      "fa": "در سود مرکب بازده دوره های گذشته نیز می تواند بخشی از مبنای محاسبه بازده آینده باشد. زمان در این فرایند نقش مهمی دارد اما نرخ بازده همیشه ثابت نیست. همین مفهوم در مورد بعضی بدهی ها نیز اهمیت دارد. پیش از انتخاب یک محصول مالی باید شرایط محاسبه سود و هزینه ها و خطرهای آن را بررسی کرد.",
      "en": "With compound interest previous interest can become part of the amount used to calculate future interest. Time matters in this process but rates are not always constant. The same concept can also affect certain debts. Before choosing a financial product examine how interest is calculated along with the applicable fees and risks."
    },
    "source": "https://www.consumerfinance.gov/ask-cfpb/how-does-compound-interest-work-en-1683/"
  },
  {
    "id": 30,
    "category": "money",
    "title": {
      "fa": "بودجه ماهانه",
      "en": "Monthly budgeting"
    },
    "text": {
      "fa": "بودجه بندی با شناخت درآمد و هزینه های واقعی آغاز می شود. ثبت هزینه ها برای مدتی مشخص می تواند تفاوت میان تصور ما و الگوی واقعی مصرف را نشان دهد. جدا کردن هزینه های ضروری از انتخاب های اختیاری به تصمیم گیری کمک می کند. بودجه باید با تغییر شرایط زندگی بازبینی شود و قرار نیست برای همیشه ثابت بماند.",
      "en": "A budget begins with a clear picture of income and actual spending. Recording expenses for a period of time can reveal differences between expectations and real habits. Separating essential costs from optional purchases helps with decision making. A budget should be reviewed as circumstances change rather than treated as a permanent fixed plan."
    },
    "source": null
  },
  {
    "id": 31,
    "category": "money",
    "title": {
      "fa": "قیمت و ارزش",
      "en": "Price and value"
    },
    "text": {
      "fa": "ارزان ترین گزینه همیشه کم هزینه ترین انتخاب در طول زمان نیست. هزینه نگهداری و مصرف انرژی و مدت استفاده می توانند نتیجه مقایسه را تغییر دهند. هنگام خرید یک ابزار بهتر است نیاز واقعی و عمر مورد انتظار آن را نیز در نظر بگیریم. این روش به مقایسه ارزش گزینه ها فراتر از قیمت اولیه کمک می کند.",
      "en": "The cheapest option is not always the least expensive over time. Maintenance costs and energy consumption and useful life can change a comparison. When buying a tool consider the actual need and how long it is expected to remain useful. This approach makes it easier to compare value beyond the initial purchase price."
    },
    "source": null
  },
  {
    "id": 32,
    "category": "money",
    "title": {
      "fa": "تورم و قدرت خرید",
      "en": "Inflation and purchasing power"
    },
    "text": {
      "fa": "تورم به افزایش سطح عمومی قیمت ها در یک دوره زمانی اشاره دارد. اگر درآمد ثابت بماند و قیمت کالاها افزایش پیدا کند قدرت خرید ممکن است کاهش یابد. تغییر قیمت یک کالا به تنهایی برای اندازه گیری تورم کافی نیست. سبد کالاها و خدمات مورد بررسی و دوره مقایسه نیز در محاسبه اهمیت دارند.",
      "en": "Inflation refers to a rise in the general level of prices over a period of time. If income stays the same while prices rise purchasing power may fall. A change in the price of one item alone is not enough to measure inflation. The basket of goods and services and the period being compared both matter."
    },
    "source": null
  },
  {
    "id": 33,
    "category": "culture",
    "title": {
      "fa": "بررسی خبر",
      "en": "Evaluating information"
    },
    "text": {
      "fa": "پیش از بازنشر یک خبر بهتر است منبع اصلی و تاریخ انتشار آن را بررسی کنیم. یک عنوان جذاب همیشه تصویر دقیقی از محتوای خبر ارائه نمی دهد. مقایسه گزارش های مستقل و توجه به تفاوت میان ادعا و شواهد می تواند به ارزیابی بهتر کمک کند. وجود یک تصویر نیز به تنهایی صحت خبر را ثابت نمی کند.",
      "en": "Before sharing a news story check its original source and publication date. An attractive headline does not always represent the full report accurately. Comparing independent accounts and distinguishing claims from evidence can improve your evaluation. A photograph alone does not establish that the story or its description is correct."
    },
    "source": null
  },
  {
    "id": 34,
    "category": "culture",
    "title": {
      "fa": "کتاب و تجربه",
      "en": "Reading and experience"
    },
    "text": {
      "fa": "کتاب خواندن فرصتی برای آشنایی با دیدگاه ها و تجربه هایی فراهم می کند که شاید در زندگی روزمره با آنها روبرو نشویم. در هنگام مطالعه می توان پرسش های تازه را یادداشت کرد و درباره آنها بیشتر تحقیق کرد. ارزش مطالعه تنها به تعداد صفحه های خوانده شده نیست بلکه به کیفیت توجه و فهم مطالب نیز مربوط است.",
      "en": "Reading offers an opportunity to encounter perspectives and experiences that may not arise in everyday life. As you read you can record new questions and investigate them later. The value of reading is not measured only by the number of pages completed. Attention and understanding also influence what you gain from a book."
    },
    "source": null
  },
  {
    "id": 35,
    "category": "culture",
    "title": {
      "fa": "تفاوت نظر و واقعیت",
      "en": "Opinion and evidence"
    },
    "text": {
      "fa": "واقعیت قابل بررسی با نظر شخصی تفاوت دارد. یک فرد می تواند درباره موضوعی احساس یا ترجیح خاصی داشته باشد اما این ترجیح به تنهایی درستی یک ادعای قابل آزمون را ثابت نمی کند. در گفتگوی علمی باید شواهد و روش بررسی روشن باشند. پذیرش امکان اشتباه نیز بخشی از یادگیری و اصلاح دیدگاه است.",
      "en": "A verifiable fact differs from a personal opinion. Someone can have a preference or a feeling about a subject without that preference proving a testable claim. Scientific discussion requires clear evidence and a method of investigation. Being willing to acknowledge the possibility of error is an important part of learning and revising a view."
    },
    "source": null
  },
  {
    "id": 36,
    "category": "culture",
    "title": {
      "fa": "میانگین و پراکندگی",
      "en": "Averages and variation"
    },
    "text": {
      "fa": "دو گروه ممکن است میانگین یکسانی داشته باشند اما اعضای آنها بسیار متفاوت باشند. برای فهم کامل داده ها بهتر است علاوه بر میانگین به گستره و توزیع مقادیر نیز توجه کنیم. یک عدد خلاصه همیشه همه ویژگی های یک مجموعه را نشان نمی دهد. انتخاب نمودار مناسب گاهی تفاوت های مهم را آشکار می کند.",
      "en": "Two groups can have the same average while their individual values differ greatly. Understanding data often requires looking beyond the mean to the range and distribution of observations. A single summary number cannot describe every feature of a collection. A suitable chart can sometimes reveal important differences that would otherwise remain hidden."
    },
    "source": null
  },
  {
    "id": 37,
    "category": "culture",
    "title": {
      "fa": "نگهداری دانش",
      "en": "Preserving knowledge"
    },
    "text": {
      "fa": "نوشتن روش انجام یک کار به دیگران کمک می کند از تجربه قبلی استفاده کنند. مستندات زمانی ارزش بیشتری دارند که روشن و به روز باشند و شرایط لازم را توضیح دهند. ثبت دلیل انتخاب یک روش نیز به اندازه ثبت خود روش مفید است. این کار انتقال دانش را هنگام تغییر اعضای یک گروه آسان تر می کند.",
      "en": "Writing down a procedure helps others benefit from previous experience. Documentation is more valuable when it is clear and current and explains its prerequisites. Recording the reason for choosing a method can be as useful as recording the method itself. This practice makes knowledge transfer easier when members of a team change."
    },
    "source": null
  },
  {
    "id": 38,
    "category": "culture",
    "title": {
      "fa": "نقشه و مقیاس",
      "en": "Maps and scale"
    },
    "text": {
      "fa": "نقشه بخشی از جهان واقعی را در اندازه کوچک تر نمایش می دهد. مقیاس ارتباط فاصله روی نقشه با فاصله واقعی را مشخص می کند. همه نقشه ها برای یک هدف ساخته نمی شوند و ممکن است اطلاعات متفاوتی را برجسته کنند. برای استفاده درست باید نوع نقشه و واحد اندازه گیری و علائم راهنمای آن را بشناسیم.",
      "en": "A map represents part of the real world at a reduced size. Its scale relates a distance on the map to a distance in the world. Maps are designed for different purposes and may emphasize different kinds of information. To use one correctly understand its scale and units and the symbols explained in its legend."
    },
    "source": null
  }
];
