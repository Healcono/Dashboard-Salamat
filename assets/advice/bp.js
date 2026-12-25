/* Personal advice of the blood pressure assessment. Fields: see sleep.js. Persian only, as the app shows now. */
(window.HC_ADVICE = window.HC_ADVICE || {}).bp = {
  personal: true,
  src: {
    whoht: { n: 'WHO Hypertension', t: 'WHO. Hypertension: fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/hypertension' },
    esh: { n: 'ESH 2023', t: 'Mancia G, et al. 2023 ESH Guidelines for the management of arterial hypertension. J Hypertens 2023;41(12):1874–2071.', u: 'https://doi.org/10.1097/HJH.0000000000003480' },
    whogl: { n: 'WHO 2021', t: 'WHO. Guideline for the pharmacological treatment of hypertension in adults. 2021.', u: 'https://www.who.int/publications-detail-redirect/9789240033986' },
    cdcbp: { n: 'CDC Measuring', t: 'CDC. Measuring your blood pressure.', u: 'https://www.cdc.gov/high-blood-pressure/measure/index.html' },
    nhsAlc: { n: 'NHS Alcohol', t: 'NHS. Alcohol misuse.', u: 'https://www.nhs.uk/conditions/alcohol-misuse/' },
    older: { n: 'Obesity in older adults', t: 'Joint position statement on obesity in older adults (summary). Am Fam Physician 2006;73(11):2074.', u: 'https://www.aafp.org/afp/2006/0601/p2074.html' }
  },
  why: {
    b1: 'آخرین فشار خونتان ۱۳۰ تا ۱۳۹ یا ۸۵ تا ۸۹ بوده است',
    b2: 'آخرین فشار خونتان ۱۴۰/۹۰ یا بیشتر بوده است',
    b3: 'آخرین فشار خونتان ۱۶۰/۱۰۰ یا بیشتر بوده است',
    b4: 'آخرین فشار خونتان ۱۸۰/۱۱۰ یا بیشتر بوده است',
    b0: 'عدد فشار خونتان را نمی‌دانید',
    dx: 'پزشک به شما گفته فشار خون بالا دارید',
    ill: 'دیابت یا بیماری کلیه، قلب یا مغز دارید',
    fam: 'در خانواده‌تان فشار خون بالا یا سکتهٔ زودهنگام بوده است',
    pill: 'داروی فشار خون را گاهی فراموش می‌کنید یا خودسرانه قطع کرده‌اید',
    l1: 'بیشتر روزها نمک اضافه یا غذای شور می‌خورید',
    l2: 'هر روز به اندازهٔ کافی میوه و سبزی نمی‌خورید',
    l3: 'بیش از ۳ بار در هفته غذای سرخ‌شده یا چرب می‌خورید',
    l4: 'کمتر از ۱۵۰ دقیقه در هفته فعالیت بدنی دارید',
    l5: 'سیگار، قلیان یا تنباکوی دیگری مصرف می‌کنید',
    l6: 'الکل مصرف می‌کنید',
    l7: 'اضافه‌وزن دارید',
    many: { is: 1, fa: 'بیشتر عادت‌های این بخش جای بهتر شدن دارد' },
    w1: 'به‌تازگی یکی از نشانه‌های هشدار را داشته‌اید'
  },
  tips: {
    urgent: { kind: 'safe', src: ['esh', 'whoht'], about: 'فشار ۱۸۰/۱۱۰ یا بیشتر، یا نشانه‌های هشدار', step: 'فشار ۱۸۰/۱۱۰ یا بیشتر، یا نشانه‌های هشدار همراه فشار بالا را همان روز با پزشک یا اورژانس (۱۱۵) در میان بگذارید؛ با درد قفسهٔ سینه، تنگی نفس یا ضعف یک‌طرفه بلافاصله ۱۱۵.' },
    noExercise: { kind: 'note' }, // 160/100 or more, or warning signs: no new exercise before the doctor has seen it
    care: { kind: 'note' }, // high reading, known high blood pressure (a.shift is that check box here), or another long-term condition
    signs: { area: 'wrn', kind: 'safe', noPlan: 1, src: ['whoht'], tip: 'این نشانه‌ها همراه فشار بالا می‌تواند اورژانس باشد؛ همان لحظه با ۱۱۵ تماس بگیرید یا به نزدیک‌ترین اورژانس بروید.' },
    wait: { area: 'wrn', kind: 'safe', noPlan: 1, src: ['whoht'], tip: 'تا رسیدن کمک، بنشینید یا دراز بکشید و رانندگی نکنید؛ فشار را بارها اندازه نگیرید و دارو اضافه نخورید مگر پزشک گفته باشد.' },
    severe: { area: 'bp', kind: 'safe', noPlan: 1, src: ['esh', 'whoht'], tip: 'فشار ۱۸۰/۱۱۰ یا بیشتر را همان روز با پزشک یا اورژانس (۱۱۵) در میان بگذارید؛ با درد قفسهٔ سینه، تنگی نفس یا ضعف یک‌طرفه بلافاصله با ۱۱۵ تماس بگیرید.' },
    high: { area: 'bp', kind: 'doctor', src: ['esh', 'whoht'], about: 'فشار ۱۴۰/۹۰ یا بیشتر', tip: 'فشار ۱۴۰/۹۰ یا بیشتر را حتماً به پزشک نشان دهید. تشخیص فشار خون بالا به اندازه‌گیری در دو روز مختلف نیاز دارد.', step: 'فشار ۱۴۰/۹۰ یا بیشتر را حتماً به پزشک نشان دهید.' },
    target: { area: 'bp', kind: 'doctor', noPlan: 1, src: ['whoht'], tip: 'با بیماری‌هایی که دارید، هدف معمولاً کمتر از ۱۳۰/۸۰ است؛ عدد مناسب شما را پزشک تعیین می‌کند.' },
    log: { area: 'bp', kind: 'habit', topic: 'measure', src: ['esh', 'cdcbp'], about: 'فشار ۱۳۰/۸۵ یا بیشتر', tip: 'چند روز، صبح و عصر، فشارتان را در خانه بسنجید، یادداشت کنید و برگه را نزد پزشک یا مرکز بهداشت ببرید. در خانه، ۱۳۵/۸۵ یا بیشتر نشانهٔ فشار بالاست.', step: 'چند روز، صبح و عصر، فشارتان را بسنجید و یادداشت کنید.' },
    how: { area: 'bp', kind: 'habit', noPlan: 1, src: ['cdcbp', 'esh'], tip: 'درست اندازه بگیرید: دست‌کم ۵ دقیقه آرام بنشینید، پشت صاف و بازو هم‌سطح قلب باشد، در ۳۰ دقیقهٔ پیش چای، قهوه یا سیگار نخورده باشید؛ دو بار با فاصلهٔ یک تا دو دقیقه بگیرید و میانگین را بنویسید.' },
    edge: { area: 'bp', kind: 'habit', noPlan: 1, src: ['esh', 'whoht'], tip: 'این عدد هنوز فشار خون بالا نیست، ولی به مرز آن نزدیک است: عادت‌های زیر را جدی بگیرید و دست‌کم سالی یک بار فشارتان را بسنجید.' },
    unknown: { area: 'bp', kind: 'doctor', src: ['esh', 'whoht'], about: 'ندانستن عدد فشار خون', tip: 'همین هفته فشار خونتان را در مرکز بهداشت یا داروخانه اندازه بگیرید؛ بیشتر مبتلایان علامتی ندارند.', step: 'همین هفته فشار خونتان را در مرکز بهداشت یا داروخانه اندازه بگیرید.' },
    medicine: { area: 'tx', kind: 'doctor', src: ['whogl', 'whoht'], about: 'مصرف نامرتب داروی فشار خون', tip: 'دارو را خودسرانه قطع یا کم و زیاد نکنید؛ فشار خون بدون علامت هم خطرناک است. اگر عوارض دارد، با پزشک در میان بگذارید تا دارو عوض شود.', step: 'داروی فشار خون را خودسرانه قطع یا کم و زیاد نکنید؛ اگر عوارض دارد، با پزشک در میان بگذارید.' },
    remind: { area: 'tx', kind: 'habit', topic: 'pillbox', src: ['whogl', 'whoht'], about: 'مصرف نامرتب داروی فشار خون', tip: 'برای خوردن دارو یادآور بگذارید یا از جعبهٔ دارویی هفتگی استفاده کنید، و نوبت‌های ویزیت را از دست ندهید.', step: 'برای داروی فشار خون یادآور گوشی یا جعبهٔ دارویی هفتگی بگذارید.' },
    lifeDoc: { area: 'life', kind: 'doctor', noPlan: 1, src: ['whoht'], tip: 'چند عادت مهم با هم نیاز به تغییر دارند؛ از پزشک یا مرکز بهداشت بخواهید کمک کند از کدام شروع کنید.' },
    salt: { area: 'life', kind: 'habit', topic: 'salt', src: ['whoht'], about: 'نمک یا غذای شور در بیشتر روزها', tip: 'نمک را به کمتر از ۵ گرم در روز (حدود یک قاشق چای‌خوری، معادل کمتر از ۲ گرم سدیم) برسانید: نمکدان را از سفره بردارید و ترشی، شور، کنسرو و چیپس را کم کنید.', step: 'نمکدان را از سفره بردارید و ترشی، شور، کنسرو و چیپس را کم کنید.' },
    tobacco: { area: 'life', kind: 'habit', topic: 'tobacco', src: ['whoht'], about: 'مصرف سیگار، قلیان یا تنباکو', tip: 'تنباکو (سیگار و قلیان) را کنار بگذارید.', step: 'تنباکو (سیگار و قلیان) را کنار بگذارید.' },
    move: { area: 'life', kind: 'habit', topic: 'move', src: ['whoht'], about: 'فعالیت کمتر از ۱۵۰ دقیقه در هفته', tip: 'کم‌کم به دست‌کم ۱۵۰ دقیقه فعالیت متوسط در هفته (مثلاً ۳۰ دقیقه، ۵ روز) و در ۲ روز یا بیشتر تمرین قدرتی برسید؛ کمتر بنشینید.', step: 'دست‌کم ۱۵۰ دقیقه فعالیت متوسط در هفته را هدف بگیرید، مثلاً ۳۰ دقیقه در ۵ روز.' },
    moveCare: { area: 'life', kind: 'doctor', noPlan: 1, src: ['esh'], tip: 'فعالیت بدنی برای فشار خون خوب است، ولی پیش از افزایش شدت آن با پزشک صحبت کنید.' },
    moveWait: { area: 'life', kind: 'doctor', noPlan: 1, src: ['esh'], tip: 'تا وقتی پزشک فشار خون یا این نشانه‌ها را بررسی نکرده، ورزش تازه یا سنگینی شروع نکنید؛ بعد از آن، فعالیت منظم به پایین آمدن فشار کمک می‌کند.' },
    fruit: { area: 'life', kind: 'habit', topic: 'fruit', src: ['whoht'], about: 'میوه و سبزی کمتر از اندازهٔ کافی', tip: 'میوه و سبزی بیشتری بخورید؛ هدف حدود ۵ وعده در روز است.', step: 'هر روز یک وعده میوه یا سبزی به غذایتان اضافه کنید.' },
    fat: { area: 'life', kind: 'habit', topic: 'fat', src: ['whoht'], about: 'غذای سرخ‌شده یا چرب بیش از ۳ بار در هفته', tip: 'غذاهای پر از چربی سیر و ترانس (سرخ‌کردنی، کره، دنبه، فست‌فود) را کم کنید.', step: 'این هفته یک وعده سرخ‌کردنی یا فست‌فود را با غذای آب‌پز یا بخارپز عوض کنید.' },
    weight: { area: 'life', kind: 'habit', topic: 'weight', src: ['whoht'], about: 'اضافه‌وزن', tip: 'کاهش وزن، حتی چند کیلو، به پایین آمدن فشار کمک می‌کند؛ آن را آهسته و با اصلاح غذا و حرکت پیش ببرید.', step: 'برای کاهش آهستهٔ وزن، از یک تغییر کوچک در غذا یا حرکت شروع کنید.' },
    weight65: { area: 'life', kind: 'doctor', src: ['whoht', 'older'], about: 'اضافه‌وزن در ۶۵ سال یا بیشتر', tip: 'کاهش وزن به پایین آمدن فشار کمک می‌کند، ولی در سن شما با راهنمایی پزشک یا کارشناس تغذیه باشد تا عضله و استخوان از دست نرود.', step: 'دربارهٔ کاهش وزن بی‌خطر با پزشک یا کارشناس تغذیه صحبت کنید.' },
    alcohol: { area: 'life', kind: 'habit', noPlan: 1, src: ['whoht', 'nhsAlc'], tip: 'الکل را کم یا قطع کنید؛ اگر هر روز یا زیاد می‌نوشید، ناگهانی قطع نکنید و اول با پزشک صحبت کنید.' },
    yearly: { area: 'risk', kind: 'habit', noPlan: 1, src: ['esh'], tip: 'این سابقه خطر شما را بالا می‌برد؛ فشار خون را دست‌کم سالی یک بار، یا بیشتر طبق نظر پزشک، اندازه بگیرید.' },
    check: { area: 'risk', kind: 'doctor', src: ['whoht', 'whogl'], about: 'دیابت یا بیماری کلیه، قلب یا مغز', tip: 'قند، چربی خون و کلیه را طبق نظر پزشک کنترل کنید و هدف فشار خونتان را از او بپرسید؛ ممکن است پایین‌تر از ۱۳۰/۸۰ باشد.', step: 'هدف فشار خون و نوبت آزمایش قند، چربی و کلیه را از پزشک بپرسید.' }
  },
  pick: function (a) {
    var o = [], v = a.v, bp = v('b1'), w = v('w1') > 0, B = 'b' + bp, stop = bp >= 3 || w;
    var ill = v('r2') > 0, care = bp >= 2 || ill || a.shift;
    if (bp === 4 || w) o.push(['urgent', w ? 'w1' : 'b4']);
    if (w) o.push(['signs', 'w1'], ['wait', 'w1']);
    if (bp === 4) o.push(['severe', 'b4']);
    if (bp >= 2) o.push(['high', B]);
    if (care) o.push(['care']);
    if (stop) o.push(['noExercise']);
    if (bp >= 1 && ill) o.push(['target', 'ill']);
    if (bp === -1) o.push(['unknown', 'b0'], ['how', 'b0']);
    if (bp === 1) o.push(['edge', 'b1']);
    if (v('t2') === 2) o.push(['medicine', 'pill'], ['remind', 'pill']);
    if (bp >= 1 && bp <= 3) o.push(['log', B], ['how', B]);
    if (a.st('life') === 'ref') o.push(['lifeDoc', 'many']);
    if (v('l5') > 0) o.push(['tobacco', 'l5']);
    if (v('l1') > 0) o.push(['salt', 'l1']);
    if (v('l4') > 0) {
      if (stop) o.push(['moveWait', bp >= 3 ? 'b3' : 'w1']); else o.push(['move', 'l4']);
      if (!stop && care) o.push(['moveCare', bp >= 2 ? 'b2' : ill ? 'ill' : 'dx']);
    }
    if (v('l7') > 0) o.push([a.age >= 65 ? 'weight65' : 'weight', 'l7']);
    if (v('l2') > 0) o.push(['fruit', 'l2']);
    if (v('l3') > 0) o.push(['fat', 'l3']);
    if (v('l6') > 0) o.push(['alcohol', 'l6']);
    if (v('r1') > 0) o.push(['yearly', 'fam']);
    if (ill) o.push(['check', 'ill']);
    return o;
  }
};
