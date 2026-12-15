// Public configuration only. Never place passwords, OAuth tokens or API secrets here.
window.MAGIC_SITE = {
  hubPublic: false,
  hubOrigin: 'https://magic-kids-hub.baseem-n.chatgpt.site',
  email: 'magickids@magickidsinstitute.com',
  // Timed pop-up shown once per visit when the website / installed app opens. The first entry that is enabled
  // and inside its dates (and its optional daily `hours`, Israel time) is shown. The Christmas set is shown at
  // night only, 21:00–08:00, until 25.12; during the day and afterwards the flu notice is shown instead.
  // Set enabled:false to stop an entry.
  announcements: [{
    id: 'xmas-baby-set-2026',
    enabled: true,
    from: '2026-12-14',
    until: '2026-12-25',
    hours: { from: '21:00', until: '08:00' },
    seconds: 8,
    image: {
      src: '/assets/my-first-christmas.gif?v=20261214',
      poster: '/assets/my-first-christmas-poster.jpg?v=20261214',
      width: 520,
      height: 320,
      alt: {
        he: 'סט My First Christmas לתינוק: בגד גוף אדום עם סנטה, מכנסי פסים וכובע תואם',
        ar: 'طقم My First Christmas للرضّع: بودي أحمر عليه بابا نويل، بنطال مخطّط وقبعة مطابقة',
        en: 'My First Christmas baby set: red bodysuit with Santa, striped pants and a matching hat'
      }
    },
    links: [
      { href: 'https://app.magickidsinstitute.com/store/baby-christmas-set-70?lang={lang}', label: { he: 'מידה 70<small><bdi>0–6</bdi> חודשים</small>', ar: 'مقاس 70<small><bdi>0–6</bdi> أشهر</small>', en: 'Size 70<small>0–6 months</small>' } },
      { href: 'https://app.magickidsinstitute.com/store/baby-christmas-set-80?lang={lang}', label: { he: 'מידה 80<small><bdi>6–12</bdi> חודשים</small>', ar: 'مقاس 80<small><bdi>6–12</bdi> شهرًا</small>', en: 'Size 80<small>6–12 months</small>' } },
      { href: 'https://app.magickidsinstitute.com/store/baby-christmas-set-90?lang={lang}', label: { he: 'מידה 90<small><bdi>12–18</bdi> חודשים</small>', ar: 'مقاس 90<small><bdi>12–18</bdi> شهرًا</small>', en: 'Size 90<small>12–18 months</small>' } }
    ],
    text: {
      he: { badge: 'חדש בחנות MKS', title: 'הו הו הו, סנטה אחד לא הספיק', body: 'סט My First Christmas לתינוקות, 3 חלקים: בגד גוף אדום עם סנטה, מכנסי פסים עם עוד סנטה וכובע תואם. 60 ₪, במשלוח בתוספת 20 ₪. הזחילה באחריות התינוק.', pick: 'בחרו מידה:', close: 'סגירה' },
      ar: { badge: 'جديد في متجر MKS', title: 'هو هو هو، بابا نويل واحد لا يكفي', body: 'طقم My First Christmas للرضّع، 3 قطع: بودي أحمر عليه بابا نويل، بنطال مخطّط عليه بابا نويل آخر وقبعة مطابقة. 60 ₪، بالتوصيل مع إضافة 20 ₪. الحَبْو على مسؤولية الطفل.', pick: 'اختاروا المقاس:', close: 'إغلاق' },
      en: { badge: 'New at the MKS store', title: 'Ho ho ho. One Santa was not enough', body: 'The My First Christmas baby set, 3 pieces: a red bodysuit with Santa, striped pants with another Santa and a matching hat. ₪60, delivery only (+₪20). Crawling is the baby\'s job.', pick: 'Pick a size:', close: 'Close' }
    }
  }, {
    id: 'flu-2026',
    enabled: true,
    from: '2026-10-24',
    until: '2027-02-28',
    seconds: 5,
    href: 'https://app.magickidsinstitute.com/book/pediatrics?visit=flu&lang={lang}',
    text: {
      he: { badge: 'חדש במרפאת הילדים', title: 'חיסוני השפעת התחילו', body: 'עונת חיסוני השפעת נפתחה במרפאת הילדים של ד״ר בסים נמוז. קבעו תור לחיסון לילדכם בלחיצה אחת – הביקור קצר ומתקיים בתופיק זיאד 21, שפרעם.', button: 'לקביעת תור לחיסון שפעת', close: 'סגירה' },
      ar: { badge: 'جديد في عيادة الأطفال', title: 'بدأت تطعيمات الإنفلونزا', body: 'افتُتح موسم تطعيم الإنفلونزا في عيادة الأطفال عند د. بسيم نموز. احجزوا موعدًا لتطعيم طفلكم بضغطة واحدة – الزيارة قصيرة وتتم في توفيق زياد 21، شفاعمرو.', button: 'لحجز موعد لتطعيم الإنفلونزا', close: 'إغلاق' },
      en: { badge: 'New at the pediatric clinic', title: 'Flu vaccinations have started', body: 'Flu season vaccinations are open at Dr. Baseem Namouz\'s pediatric clinic. Book your child\'s shot in one click – a short visit at 21 Tawfiq Ziad St., Shefa-Amr.', button: 'Book a flu vaccination', close: 'Close' }
    }
  }],
  season: {
    id: 'halloween-2026',
    theme: 'halloween',
    enabled: true,
    from: '2026-10-30',
    until: '2026-11-01',
    text: {
      he: { title: 'האלווין שמח! 🎃', body: 'מתחפשים, חוגגים ונהנים – בבטחה. מאחלים צוות מכון ילדי הקסם ומרפאת הילדים של ד״ר בסים נמוז.', close: 'סגירה' },
      ar: { title: 'هالوين سعيد! 🎃', body: 'نتنكّر ونحتفل ونستمتع – بأمان. مع تحيات طاقم معهد أطفال السحر وعيادة الأطفال عند د. بسيم نموز.', close: 'إغلاق' },
      en: { title: 'Happy Halloween! 🎃', body: 'Dress up, celebrate and have fun – safely. Warm wishes from the Magic Kids Institute and Dr. Baseem Namouz\'s pediatric clinic team.', close: 'Close' }
    }
  },
  google: {
    analyticsId: '',
    searchConsoleVerification: 'LjZCVtc87yINa1o5VCj9Q1-DzfNCDUXYzW8ieMbuuFQ',
    calendarBookingUrl: '',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=%D7%AA%D7%95%D7%A4%D7%99%D7%A7%20%D7%96%D7%99%D7%90%D7%93%2021%20%D7%A9%D7%A4%D7%A8%D7%A2%D7%9D'
  }
};
