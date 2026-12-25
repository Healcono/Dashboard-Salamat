/* Personal advice of the reproductive health assessment. Fields: see sleep.js. Persian only.
 * «برنامهٔ من» gets only a neutral sentence from here, because other people may see the home page. */
(window.HC_ADVICE = window.HC_ADVICE || {}).reproductive = {
  personal: true,
  src: {
    cdc: { n: 'CDC STI 2021', t: 'Workowski KA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep 2021;70(4):1–187.', u: 'https://doi.org/10.15585/mmwr.rr7004a1' },
    whosti: { n: 'WHO STIs', t: 'WHO. Sexually transmitted infections (STIs): fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-(stis)' },
    whocc: { n: 'WHO Cervical cancer', t: 'WHO. Cervical cancer: fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/cervical-cancer' },
    whoccg: { n: 'WHO Screening 2021', t: 'WHO guideline for screening and treatment of cervical pre-cancer lesions, 2nd ed. 2021.', u: 'https://www.who.int/publications/i/item/9789240030824' }
  },
  why: {
    k: { is: 1, fa: 'بعضی پاسخ‌های بخش دانش درست نبود' },
    kPrev: { is: 1, fa: 'در پاسخ‌هایتان، راهی که محافظت نمی‌کند محافظ دانسته شده بود' },
    v1: 'رابطهٔ محافظت‌نشده را خطر نمی‌دانید',
    v2: 'خود را به‌خاطر سالم بودن دور از این عفونت‌ها می‌دانید',
    v3: 'احتمال ابتلای خود را کم می‌دانید',
    v4: 'با خطر ناباروری در این عفونت‌ها موافق نبودید',
    e1: 'از استفادهٔ درست از کاندوم مطمئن نیستید',
    e2: 'از شناختن نشانه‌ها مطمئن نیستید',
    e3: 'از شناختن عوامل خطر یا پیشگیری مطمئن نیستید',
    i: { is: 1, fa: 'قصد پیشگیری در پاسخ‌هایتان هنوز محکم نیست' },
    young: { is: 1, fa: 'سن شما کمتر از ۳۰ سال است' },
    age: { is: 1, fa: 'سن شما ۳۰ سال یا بیشتر است' },
    old: { is: 1, fa: 'سن شما ۶۵ سال یا بیشتر است' },
    low: 'در بعضی کارهای مربوط به پاپ‌اسمیر به خودتان مطمئن نیستید',
    all: { is: 1, fa: 'این نکته برای همهٔ زنان مهم است' }
  },
  tips: {
    kPrev: { area: 'k', kind: 'habit', noPlan: 1, src: ['cdc', 'whosti'], tip: 'کاندوم (درست و در هر رابطه) خطر را کم می‌کند؛ قرص‌های پیشگیری از بارداری، شست‌وشو یا ادرار کردن بعد از رابطه محافظت نمی‌کنند.' },
    kTest: { area: 'k', kind: 'habit', noPlan: 1, src: ['cdc', 'whosti'], tip: 'بسیاری از این عفونت‌ها علامت ندارند؛ نبود علامت یعنی سالم بودن نیست. اگر نگرانی دارید، آزمایش بدهید و پاسخ‌های بخش «مرور پاسخ‌ها» را بخوانید.' },
    kVac: { area: 'k', kind: 'habit', noPlan: 1, src: ['cdc', 'whosti'], tip: 'دربارهٔ واکسن HPV و هپاتیت B و آزمایش‌های لازم با ماما یا پزشک صحبت کنید.' },
    unprot: { area: 'v', kind: 'habit', noPlan: 1, src: ['cdc', 'whosti'], tip: 'رابطهٔ محافظت‌نشده راه اصلی انتقال این عفونت‌هاست؛ در این شرایط آزمایش و محافظت مهم‌تر می‌شود.' },
    noSign: { area: 'v', kind: 'habit', noPlan: 1, src: ['whosti', 'cdc'], tip: 'احتمال ابتلا به رفتار و شرایط مربوط است، نه به ظاهر سالم؛ فرد بی‌علامت هم می‌تواند ناقل باشد.' },
    real: { area: 'v', kind: 'habit', noPlan: 1, src: ['cdc', 'whosti'], tip: 'خطر را واقع‌بینانه بسنجید، نه با ترس: اگر شریک جنسی تازه یا چندگانه دارید یا از وضعیت شریک مطمئن نیستید، آزمایش و محافظت مهم‌تر است.' },
    infert: { area: 'v', kind: 'habit', noPlan: 1, src: ['cdc'], tip: 'بعضی از این عفونت‌ها، مثل سوزاک و کلامیدیا، اگر درمان نشوند می‌توانند به لگن برسند و باعث ناباروری شوند؛ درمان به‌موقع جلوی آن را می‌گیرد.' },
    condom: { area: 'e', kind: 'habit', noPlan: 1, src: ['cdc', 'whosti'], tip: 'استفادهٔ درست از کاندوم را با راهنمایی ماما یا مرکز بهداشت مرور کنید؛ این مهارت با آموزش بهتر می‌شود.' },
    signs: { area: 'e', kind: 'doctor', noPlan: 1, src: ['cdc', 'whosti'], tip: 'ترشح غیرعادی، سوزش ادرار، و زخم یا تاول تناسلی را بشناسید و اگر پیش آمد به پزشک مراجعه کنید.' },
    risks: { area: 'e', kind: 'habit', noPlan: 1, src: ['cdc', 'whosti'], tip: 'گفت‌وگو با شریک دربارهٔ آزمایش و محافظت را از قبل تمرین کنید.' },
    plan: { area: 'i', kind: 'habit', noPlan: 1, src: ['cdc'], tip: 'یک برنامهٔ مشخص بنویسید: چه چیزی همراه داشته باشید، چه زمانی آزمایش دهید و با چه کسی صحبت کنید.' },
    helpI: { area: 'i', kind: 'habit', noPlan: 1, src: ['cdc'], tip: 'اگر محدودیتی (فرهنگی، رابطه‌ای یا دسترسی) مانع است، از ماما یا مشاور سلامت جنسی کمک بگیرید.' },
    midwife: { kind: 'doctor', src: ['whosti'], about: 'نتیجهٔ این ارزیابی', step: 'نتیجهٔ این ارزیابی را با ماما یا پزشک مرور کنید.' },
    screen30: { area: 'p', kind: 'doctor', src: ['whocc', 'whoccg'], about: 'غربالگری در سن شما', tip: 'از ۳۰ سالگی غربالگری منظم توصیه می‌شود: آزمایش HPV هر ۵ سال (در راهنمای WHO هر ۵ تا ۱۰ سال)، و اگر فقط پاپ‌اسمیر در دسترس است، هر ۳ سال. تاریخ آخرین آزمایش خود را از ماما یا پزشک پیگیری کنید.', step: 'از ماما یا پزشک بپرسید نوبت غربالگری بعدی شما کی است.' },
    screenYoung: { area: 'p', kind: 'habit', noPlan: 1, src: ['whocc', 'whoccg'], tip: 'سازمان جهانی بهداشت غربالگری را از ۳۰ سالگی، و برای زنان دارای HIV از ۲۵ سالگی توصیه می‌کند. دربارهٔ زمان شروع خودتان و واکسن HPV از ماما یا پزشک بپرسید.' },
    screenOld: { area: 'p', kind: 'doctor', src: ['whocc', 'whoccg'], about: 'غربالگری در سن شما', tip: 'اگر غربالگری‌های قبلی را مرتب انجام نداده‌اید یا نتیجه‌ای غیرطبیعی داشته‌اید، از ماما یا پزشک بپرسید آیا هنوز به آزمایش نیاز دارید.', step: 'از ماما یا پزشک بپرسید آیا هنوز به غربالگری نیاز دارید.' },
    prevent: { area: 'p', kind: 'habit', noPlan: 1, src: ['whocc'], tip: 'سرطان دهانهٔ رحم با غربالگری منظم و درمان ضایعات پیش‌سرطانی تا حد زیادی قابل پیشگیری است؛ یکی از راهکارهای بالا را همین هفته انجام دهید.' },
    bleed: { area: 'p', kind: 'safe', noTop: 1, noPlan: 1, src: ['whocc'], tip: 'هر خونریزی غیرعادی (بین دوره‌ها، بعد از رابطه یا پس از یائسگی) را سریعاً به پزشک نشان دهید؛ منتظر نوبت غربالگری نمانید.' }
  },
  pick: function (a) {
    var o = [], R = a.R;
    if (R.mod === 'pap') {
      o.push(['bleed', 'all'], a.age < 30 ? ['screenYoung', 'young'] : a.age < 65 ? ['screen30', 'age'] : ['screenOld', 'old']);
      if (R.low.length) o.push(['prevent', 'low']);
      return o;
    }
    // answers by section, in the order of the questionnaire; attitude items count when the person leans to the unsafe side (2 or less of 4)
    var s = function (sec) { return a.sec(sec).map(function (x) { return x <= 2; }); }, weak = R.kn / R.kmax < 0.7;
    if (R.wrong.some(function (q) { return a.k(q) <= 2; })) o.push(['kPrev', 'kPrev']);
    if (weak) o.push(['kTest', 'k'], ['kVac', 'k']);
    var v = s('v'), e = s('e');
    if (v[0]) o.push(['unprot', 'v1']);
    if (v[1]) o.push(['noSign', 'v2']);
    if (v[2]) o.push(['real', 'v3']);
    if (v[3]) o.push(['infert', 'v4']);
    if (e[0]) o.push(['condom', 'e1']);
    if (e[1]) o.push(['signs', 'e2']);
    if (e[2] || e[3]) o.push(['risks', 'e3']);
    if (R.i < 2.5 || s('i').some(Boolean)) o.push(['plan', 'i'], ['helpI', 'i']);
    if (o.length) o.push(['midwife', 'k']);
    return o;
  }
};
