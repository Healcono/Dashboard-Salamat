/* Personal advice of the lifestyle assessment. Fields: see sleep.js. Persian only, as the app shows now.
 * The quick form asks fewer questions; an answer that was not asked is undefined and leads to no advice. */
(window.HC_ADVICE = window.HC_ADVICE || {}).lifestyle = {
  personal: true,
  src: {
    who_pa: { n: 'WHO 2020', t: 'Bull FC, et al. WHO 2020 guidelines on physical activity and sedentary behaviour. Br J Sports Med 2020;54:1451–62.', u: 'https://doi.org/10.1136/bjsports-2020-102955' },
    who_diet: { n: 'WHO Healthy diet', t: 'WHO. Healthy diet: fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet' },
    who_nut_eu: { n: 'WHO Europe', t: 'WHO Europe. Nutrition: maintaining a healthy lifestyle.', u: 'https://who.int/europe/news-room/fact-sheets/item/nutrition---maintaining-a-healthy-lifestyle' },
    sleep: { n: 'AASM/SRS 2015', t: 'Watson NF, et al. Recommended amount of sleep for a healthy adult (AASM and SRS).', u: 'https://aasm.org/aasm-and-srs-publish-new-sleep-duration-consensus-statement/' },
    nsf: { n: 'NSF 2015', t: 'National Sleep Foundation sleep duration recommendations. Sleep Health 2015.', u: 'https://www.eurekalert.org/news-releases/554948' },
    habits: { n: 'AASM Healthy sleep habits', t: 'American Academy of Sleep Medicine. Healthy sleep habits.', u: 'https://aasm.org/wp-content/uploads/2026/11/healthy-sleep-habits-AASM.pdf' },
    who_tob: { n: 'WHO Tobacco', t: 'WHO. Tobacco: fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/tobacco' },
    who_quit: { n: 'WHO Quitting', t: 'WHO. Health benefits of smoking cessation.', u: 'https://www.who.int/news-room/questions-and-answers/item/tobacco-health-benefits-of-smoking-cessation' },
    who_alc: { n: 'WHO Alcohol 2023', t: 'WHO. No level of alcohol consumption is safe for our health (2023).', u: 'https://www.who.int/azerbaijan/news/item/04-01-2023-no-level-of-alcohol-consumption-is-safe-for-our-health' },
    auditc: { n: 'AUDIT-C 1998', t: 'Bush K, et al. The AUDIT alcohol consumption questions. Arch Intern Med 1998;158:1789–95.', u: 'https://doi.org/10.1001/archinte.158.16.1789' },
    nhsAlc: { n: 'NHS Alcohol', t: 'NHS. Alcohol misuse.', u: 'https://www.nhs.uk/conditions/alcohol-misuse/' },
    who5: { n: 'WHO-5 review 2015', t: 'Topp CW, et al. The WHO-5 Well-Being Index: a systematic review. Psychother Psychosom 2015;84:167–76.', u: 'https://doi.org/10.1159/000376585' },
    dep: { n: 'WHO Depression', t: 'WHO. Depression: fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/depression' },
    five: { n: 'NHS Five steps', t: 'NHS. Five steps to mental wellbeing.', u: 'https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/five-steps-to-mental-wellbeing' },
    who_obes: { n: 'WHO BMI', t: 'WHO Global Health Observatory. Body mass index.', u: 'https://www.who.int/data/gho/data/themes/topics/topic-details/GHO/body-mass-index' },
    waist: { n: 'Lean 1995', t: 'Lean MEJ, et al. Waist circumference as a measure for indicating need for weight management. BMJ 1995;311:158–61.', u: 'https://pubmed.ncbi.nlm.nih.gov/7613427/' },
    who_htn: { n: 'WHO Hypertension', t: 'WHO. Hypertension: fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/hypertension' },
    older: { n: 'Obesity in older adults', t: 'Joint position statement on obesity in older adults (summary). Am Fam Physician 2006;73(11):2074.', u: 'https://www.aafp.org/afp/2006/0601/p2074.html' }
  },
  why: {
    ill: 'بیماری مزمن یا محدودیت دارید',
    preg: 'باردارید یا تازه زایمان کرده‌اید',
    none: 'هیچ فعالیت متوسط یا شدیدی ندارید',
    some: { is: 1, fa: 'فعالیت هوازی شما کمتر از حداقل توصیه‌شده است' },
    str: 'کمتر از ۲ روز در هفته تمرین قدرتی دارید',
    age: { is: 1, fa: 'سن شما ۶۵ سال یا بیشتر است' },
    walk: 'روزی کمتر از ۳۰ دقیقه پیاده یا با دوچرخه رفت‌وآمد می‌کنید',
    fv: 'روزی کمتر از ۵ وعده میوه و سبزی می‌خورید',
    sug: 'مرتب نوشیدنی شیرین، شیرینی یا شکلات می‌خورید',
    legume: 'هر روز حبوبات، مغزها یا غلات کامل نمی‌خورید',
    fish: 'کمتر از ۲ بار در هفته ماهی می‌خورید',
    procf: 'هر هفته فست‌فود یا غذای فرآوری‌شده و چرب می‌خورید',
    salt: 'غذایتان کم‌نمک نیست',
    s7: 'کمتر از ۷ ساعت می‌خوابید',
    s9: 'بیش از ۹ ساعت می‌خوابید',
    sq: 'از کیفیت خوابتان راضی نیستید',
    sreg: 'ساعت خوابتان بیشتر وقت‌ها منظم نیست',
    ts: 'دخانیات مصرف می‌کنید',
    ex: 'کمتر از یک سال است ترک کرده‌اید',
    mixed: { is: 1, fa: 'پاسخ‌هایتان دربارهٔ دخانیات با هم نمی‌خواند' },
    tsh: 'در معرض دود دست‌دوم هستید',
    af: 'نوشیدنی الکلی مصرف می‌کنید',
    audit: { is: 1, fa: 'نمرهٔ شما در پرسش‌های الکل به حدی رسیده که ارزیابی بیشتر لازم است' },
    heavy: 'هر هفته چند بار یا زیاد می‌نوشید',
    mind: { is: 1, fa: 'نمرهٔ بهزیستی شما پایین است' },
    mid: { is: 1, fa: 'نمرهٔ بهزیستی شما جای بهتر شدن دارد' },
    sit: 'روزی ۶ ساعت یا بیشتر می‌نشینید',
    scr: 'روزی ۴ ساعت یا بیشتر از وقت آزادتان جلوی صفحه است',
    sitAny: 'بخش زیادی از روز را نشسته یا جلوی صفحه‌اید',
    thin: { is: 1, fa: 'نمایهٔ تودهٔ بدنی شما کمتر از ۱۸٫۵ است' },
    over: { is: 1, fa: 'نمایهٔ تودهٔ بدنی شما ۲۵ یا بیشتر است' },
    wc: { is: 1, fa: 'دور کمر شما بالاتر از حد هشدار است' },
    chk: 'بیش از یک سال است فشار خون یا چکاپ نداشته‌اید'
  },
  tips: {
    care: { kind: 'note' }, // long-term condition or pregnancy: exercise steps of the plan carry the doctor sentence
    ask: { area: 'act', kind: 'doctor', noPlan: 1, src: ['who_pa'], tip: 'پیش از شروع یا افزایش فعالیت بدنی با پزشک خود مشورت کنید تا برنامه با وضعیت شما بخواند.' },
    move: { area: 'act', kind: 'habit', topic: 'move', src: ['who_pa'], about: 'فعالیت هوازی کمتر از حداقل توصیه‌شده', tip: 'هر مقدار حرکت بهتر از هیچ است: از ۱۰ دقیقه پیاده‌روی تند در روز شروع کنید و هر هفته کمی اضافه کنید. هدف، ۱۵۰ تا ۳۰۰ دقیقه فعالیت متوسط یا ۷۵ تا ۱۵۰ دقیقه فعالیت شدید در هفته است.', step: 'از ۱۰ دقیقه پیاده‌روی تند در روز شروع کنید و هر هفته کمی بیفزایید.' },
    strength: { area: 'act', kind: 'habit', topic: 'strength', src: ['who_pa'], about: 'تمرین قدرتی کمتر از ۲ روز در هفته', tip: 'دست‌کم ۲ روز در هفته تمرین تقویت عضلات اصلی بدن (پا، لگن، کمر، شکم، سینه، شانه، بازو) را اضافه کنید.', step: 'دو روز در هفته تمرین قدرتی ساده انجام دهید، مثل برخاستن چندباره از صندلی.' },
    balance: { area: 'act', kind: 'habit', topic: 'balance', src: ['who_pa'], about: 'سن ۶۵ سال یا بیشتر', tip: 'دست‌کم ۳ روز در هفته تمرین تعادل و قدرت داشته باشید تا خطر زمین خوردن کم شود؛ کنار دیوار یا میز محکم تمرین کنید.', step: 'سه روز در هفته، کنار دیوار یا میز محکم، تمرین تعادل انجام دهید.' },
    daily: { area: 'act', kind: 'habit', topic: 'move', src: ['who_pa'], about: 'رفت‌وآمد پیادهٔ کم', tip: 'بخشی از رفت‌وآمد روزانه را پیاده بروید؛ همین هم جزو فعالیت شما حساب می‌شود.', step: 'یک مسیر کوتاه روزانه را به جای وسیلهٔ نقلیه پیاده بروید.' },
    own: { area: 'diet', kind: 'doctor', noPlan: 1, src: ['who_diet'], tip: 'اگر پزشک رژیم خاصی داده است، پیش از هر تغییر عمدهٔ غذایی با او یا کارشناس تغذیه مشورت کنید.' },
    fruit: { area: 'diet', kind: 'habit', topic: 'fruit', src: ['who_diet'], about: 'میوه و سبزی کمتر از ۵ وعده در روز', tip: 'میوه و سبزی را به دست‌کم ۴۰۰ گرم (۵ وعده) در روز برسانید؛ سیب‌زمینی جزو آن نیست.', step: 'هر روز یک وعده میوه یا سبزی به غذایتان اضافه کنید؛ هدف ۵ وعده در روز است.' },
    sugar: { area: 'diet', kind: 'habit', topic: 'sugar', src: ['who_diet'], about: 'نوشیدنی شیرین یا شیرینی', tip: 'نوشیدنی شیرین را با آب جایگزین کنید. قند آزاد باید کمتر از ۱۰٪ انرژی روزانه باشد (حدود ۵۰ گرم یا ۱۲ قاشق چای‌خوری)؛ کمتر از ۵٪ فایدهٔ بیشتری دارد.', step: 'هر روز یک نوشیدنی یا خوراکی شیرین را با آب یا میوهٔ تازه عوض کنید.' },
    legume: { area: 'diet', kind: 'habit', topic: 'pulses', src: ['who_diet', 'who_nut_eu'], about: 'حبوبات، مغزها و غلات کامل کم', tip: 'هر روز یکی از حبوبات، غلات کامل یا مغزهای بی‌نمک را در غذایتان بگذارید (مغزها فقط اگر حساسیت ندارید).', step: 'این هفته یک وعده غذای دیگر با عدس، لوبیا یا نخود بپزید.' },
    fish: { area: 'diet', kind: 'habit', topic: 'fish', src: ['who_nut_eu'], about: 'ماهی کمتر از ۲ بار در هفته', tip: 'بخشی از چربی اشباع را با چربی‌های غیراشباع عوض کنید: ماهی، مغزها یا روغن‌های گیاهی مایع.', step: 'این هفته یک وعده گوشت قرمز یا سرخ‌کردنی را با ماهی عوض کنید (اگر حساسیت ندارید).' },
    procf: { area: 'diet', kind: 'habit', topic: 'fat', src: ['who_diet'], about: 'فست‌فود یا غذای فرآوری‌شده و چرب', tip: 'فست‌فود، سوسیس، چیپس و سرخ‌کردنی را کم کنید و غذا را بیشتر آب‌پز یا بخارپز بخورید؛ چربی اشباع و ترانس را پایین می‌آورد.', step: 'این هفته یک وعده فست‌فود یا سرخ‌کردنی را با غذای آب‌پز یا بخارپز عوض کنید.' },
    salt: { area: 'diet', kind: 'habit', topic: 'salt', src: ['who_diet', 'who_nut_eu'], about: 'نمک یا غذای شور', tip: 'نمک را زیر ۵ گرم در روز (حدود یک قاشق چای‌خوری) نگه دارید و همان مقدار هم یددار باشد؛ نمکدان را از سفره بردارید.', step: 'نمکدان را از سفره بردارید و ترشی، شور، کنسرو و چیپس را کم کنید.' },
    sleep7: { area: 'sleep', kind: 'habit', topic: 'hours', src: ['sleep'], about: 'خواب کمتر از ۷ ساعت', tip: 'بزرگسالان ۱۸ تا ۶۰ سال بهتر است به‌طور منظم ۷ ساعت یا بیشتر بخوابند؛ خواب کمتر با خطر بیشتر چاقی، دیابت، فشار خون، بیماری قلبی و افسردگی همراه است.', step: 'زمان خوابتان را طوری بچینید که دست‌کم ۷ ساعت برای خواب بماند.' },
    sleep65: { area: 'sleep', kind: 'habit', topic: 'hours', src: ['nsf'], about: 'مدت خواب', tip: 'برای ۶۵ سال و بالاتر ۷ تا ۸ ساعت خواب پیشنهاد می‌شود.', step: 'زمان خوابتان را طوری بچینید که ۷ تا ۸ ساعت برای خواب بماند.' },
    regular: { area: 'sleep', kind: 'habit', topic: 'regular', src: ['habits'], about: 'ساعت خواب نامنظم یا کیفیت پایین خواب', tip: 'ساعت خواب و بیداری را ثابت نگه دارید، حتی آخر هفته‌ها.', step: 'ساعت خواب و بیداری را ثابت نگه دارید، حتی آخر هفته‌ها.' },
    room: { area: 'sleep', kind: 'habit', topic: 'room', src: ['habits'], about: 'کیفیت پایین خواب', tip: 'اتاق را تاریک، آرام و خنک کنید؛ دست‌کم ۳۰ دقیقه پیش از خواب صفحه‌ها را کنار بگذارید و عصر و شب کافئین نخورید.', step: 'دست‌کم ۳۰ دقیقه پیش از خواب، گوشی و صفحه‌ها را کنار بگذارید.' },
    sleepDoc: { area: 'sleep', kind: 'doctor', src: ['sleep'], about: 'خواب', tip: 'اگر با وجود خواب کافی خسته‌اید، یا خروپف شدید و توقف نفس دارید، یا بی‌خوابی ادامه دارد، برای بررسی به پزشک مراجعه کنید.', step: 'اگر خستگی، خروپف با توقف نفس یا بی‌خوابی ادامه دارد، به پزشک مراجعه کنید.' },
    quit: { area: 'tob', kind: 'habit', topic: 'tobacco', src: ['who_tob'], about: 'مصرف دخانیات', tip: 'هیچ مقدار دخانیات بی‌خطر نیست، قلیان و سیگار الکترونیک هم همین‌طور. یک روز مشخص برای ترک تعیین کنید و از پزشک یا مرکز بهداشت کمک بگیرید؛ مشاوره و دارو شانس ترک موفق را بیش از دو برابر می‌کند.', step: 'یک روز برای ترک دخانیات تعیین کنید و از پزشک یا مرکز بهداشت کمک بگیرید.' },
    gain: { area: 'tob', kind: 'habit', noPlan: 1, src: ['who_quit'], tip: 'فایدهٔ ترک زود شروع می‌شود: یک سال بعد، خطر بیماری قلبی حدود نصفِ یک فرد سیگاری است.' },
    keepOff: { area: 'tob', kind: 'habit', noPlan: 1, src: ['who_quit', 'who_tob'], tip: 'ترک کردن کار بزرگی است. از موقعیت‌هایی که وسوسه‌تان می‌کند دور بمانید و اگر سخت شد، از پزشک یا مرکز بهداشت کمک بگیرید.' },
    unsure: { area: 'tob', kind: 'habit', noPlan: 1, src: ['who_tob'], tip: 'اگر گاهی یا هر روز دخانیات مصرف می‌کنید، از پزشک یا مرکز بهداشت برای ترک کمک بگیرید؛ مشاوره و دارو شانس ترک موفق را بیش از دو برابر می‌کند.' },
    smoke: { area: 'tob', kind: 'habit', topic: 'smoke', src: ['who_tob'], about: 'دود دست‌دوم', tip: 'دود دست‌دوم هم مقدار بی‌خطر ندارد؛ خانه و خودرو را بدون دود نگه دارید.', step: 'خانه و خودرو را بدون دود نگه دارید.' },
    alcPreg: { area: 'alc', kind: 'safe', noPlan: 1, src: ['nhsAlc', 'who_alc'], tip: 'در بارداری هیچ مقدار الکل بی‌خطر شناخته نشده است؛ آن را کنار بگذارید و اگر سخت است، با پزشک یا ماما صحبت کنید. گفت‌وگو محرمانه است.' },
    alcStop: { area: 'alc', kind: 'safe', noPlan: 1, src: ['nhsAlc'], tip: 'اگر هر روز یا زیاد می‌نوشید، ناگهانی و بدون نظر پزشک قطع نکنید؛ می‌تواند خطرناک باشد. برای کم کردن امن با پزشک صحبت کنید. با تشنج، گیجی یا توهم، با ۱۱۵ تماس بگیرید.' },
    alcDoc: { area: 'alc', kind: 'doctor', src: ['auditc', 'nhsAlc'], about: 'نتیجهٔ این ارزیابی', tip: 'با پزشک دربارهٔ مصرف الکل صحبت کنید؛ گفت‌وگو محرمانه است و این نمره تشخیص نیست.', step: 'نتیجهٔ همهٔ بخش‌های این ارزیابی را با پزشک مرور کنید.' },
    alcLess: { area: 'alc', kind: 'habit', noPlan: 1, src: ['who_alc', 'nhsAlc'], tip: 'هیچ مقدار الکلی برای سلامت بی‌خطر نیست؛ هرچه کمتر، ایمن‌تر. روزهای بدون الکل بگذارید و مقدار مصرف را یادداشت کنید.' },
    mindDoc: { area: 'mind', kind: 'doctor', src: ['who5', 'dep'], about: 'نتیجهٔ این ارزیابی', tip: 'با فردی مورد اعتماد صحبت کنید و اگر حال بد بیش از دو هفته ادامه دارد، به روان‌شناس یا پزشک مراجعه کنید. اگر افکار آسیب به خود دارید، همین حالا با اورژانس ۱۱۵ یا اورژانس اجتماعی ۱۲۳ تماس بگیرید.', step: 'با فردی مورد اعتماد، روان‌شناس یا پزشک دربارهٔ حالتان صحبت کنید.' },
    connect: { area: 'mind', kind: 'habit', topic: 'talk', src: ['five'], about: 'نتیجهٔ این ارزیابی', tip: 'هر روز برای سه چیز وقت بگذارید: ارتباط با یک نفر، کمی حرکت و یک کار مورد علاقه.', step: 'این هفته با یک دوست یا عضو خانواده رودررو یا تلفنی گپ بزنید.' },
    sit: { area: 'sed', kind: 'habit', topic: 'sit', src: ['who_pa'], about: 'نشستن طولانی', tip: 'زمان نشستن را کم کنید و جای آن را با حرکت، با هر شدتی، پر کنید؛ میان کار بلند شوید و قدم بزنید.', step: 'میان نشستن‌های طولانی بلند شوید و چند قدم راه بروید.' },
    screen: { area: 'sed', kind: 'habit', topic: 'screen', src: ['who_pa'], about: 'زمان صفحه در وقت آزاد', tip: 'زمان تفریحی جلوی صفحه را محدود کنید و بخشی از آن را با کاری در حال حرکت عوض کنید.', step: 'هر روز بخشی از زمان صفحه را با قدم زدن یا کاری در حال حرکت عوض کنید.' },
    thin: { area: 'body', kind: 'doctor', src: ['who_obes'], about: 'وزن کم', tip: 'علت وزن کم را با پزشک بررسی کنید.', step: 'علت وزن کم را با پزشک بررسی کنید.' },
    weight: { area: 'body', kind: 'habit', topic: 'weight', src: ['who_obes', 'waist'], about: 'وزن یا دور کمر', tip: 'تغییر آهسته و پایدار در غذا و حرکت را به رژیم‌های سخت ترجیح دهید. از پزشک بپرسید کدام هدف وزن برای شما مناسب است.', step: 'برای کاهش آهستهٔ وزن، از یک تغییر کوچک در غذا یا حرکت شروع کنید.' },
    weight65: { area: 'body', kind: 'doctor', src: ['older', 'who_obes'], about: 'وزن یا دور کمر در ۶۵ سال یا بیشتر', tip: 'در سن شما کاهش وزن باید با راهنمایی پزشک یا کارشناس تغذیه باشد تا عضله و استخوان از دست نرود.', step: 'دربارهٔ کاهش وزن بی‌خطر با پزشک یا کارشناس تغذیه صحبت کنید.' },
    check: { area: 'body', kind: 'doctor', src: ['who_htn'], about: 'بیش از یک سال بدون چکاپ', tip: 'فشار خونتان را بسنجید و دربارهٔ آزمایش قند و چربی با پزشک یا مرکز بهداشت صحبت کنید؛ دست‌کم سالی یک بار یا طبق نظر پزشک.', step: 'فشار خونتان را بسنجید و دربارهٔ آزمایش قند و چربی از پزشک یا مرکز بهداشت بپرسید.' }
  },
  pick: function (a) {
    var o = [], v = a.v, D = a.R.D, old = a.age >= 65, low = function (k) { return D[k] !== undefined && D[k] < 70; };
    var lt = function (q, x) { return v(q) !== undefined && v(q) < x; }; // asked, and short of the goal
    if (a.ill || a.preg) o.push(['care']);
    if (low('act') && (a.ill || a.preg)) o.push(['ask', a.preg ? 'preg' : 'ill']);
    if (low('act')) {
      var eq = v('mod') + 2 * v('vig');
      if (eq < 150) o.push(['move', eq === 0 ? 'none' : 'some']);
      if (lt('str', 2)) o.push(['strength', 'str']);
      if (old && lt('bal', 100)) o.push(['balance', 'age']);
      if (lt('walk', 30)) o.push(['daily', 'walk']);
    }
    if (a.ill && low('diet')) o.push(['own', 'ill']);
    // a weak area: every answer short of the goal, weakest first; a good area: only its worst answers
    [['salt', 'salt', 100], ['sugar', 'sug', 100], ['fruit', 'fv', 5], ['procf', 'procf', 100], ['legume', 'legume', 100], ['fish', 'fish', 100]]
      .map(function (x) { return [x[0], x[1], v(x[1]) === undefined ? 1 : v(x[1]) / x[2]]; })
      .filter(function (x) { return low('diet') ? x[2] < 0.75 : x[2] <= 0.15; })
      .sort(function (x, y) { return x[2] - y[2]; }).forEach(function (x) { o.push([x[0], x[1]]); });
    if (low('diet') && !o.some(function (x) { return x[0] === 'fruit'; }) && lt('fv', 5)) o.push(['fruit', 'fv']);
    var sh = a.i('sh');
    if (sh !== undefined && sh < 3) o.push([old ? 'sleep65' : 'sleep7', 's7']);
    if (sh === 4 && low('sleep')) o.push(old ? ['sleep65', 's9'] : ['sleepDoc', 's9']);
    if (low('sleep')) {
      if (lt('sq', 60)) o.push(['room', 'sq']);
      if (lt('sreg', 60)) o.push(['regular', 'sreg']);
      if (lt('sq', 30) || sh === 0) if (!o.some(function (x) { return x[0] === 'sleepDoc'; })) o.push(['sleepDoc', lt('sq', 30) ? 'sq' : 's7']);
    }
    if (lt('ts', 31)) o.push(['quit', 'ts'], ['gain', 'ts']);
    else if (v('ts') === 65) o.push(['keepOff', 'ex']);
    if (lt('tsh', 61)) o.push(['smoke', 'tsh']);
    if (low('tob') && !lt('ts', 66) && !lt('tsh', 61)) o.push(['unsure', 'mixed']);
    if (D.alc !== undefined && v('af') > 0) {
      var heavy = v('af') === 4 || a.R.flags.indexOf('alcHigh') >= 0;
      if (a.preg) o.push(['alcPreg', 'preg']);
      if (heavy) o.push(['alcStop', 'heavy']);
      if (heavy || a.R.flags.indexOf('alcHazard') >= 0) o.push(['alcDoc', 'audit']);
      if (!a.preg) o.push(['alcLess', 'af']);
    }
    if (a.R.flags.indexOf('mental') >= 0) o.push(['mindDoc', 'mind']);
    if (low('mind')) o.push(['connect', D.mind < 52 ? 'mind' : 'mid']);
    if (low('sed')) {
      if (lt('sit', 60)) o.push(['sit', 'sit']);
      if (lt('scr', 50)) o.push(['screen', 'scr']);
      if (!lt('sit', 60) && !lt('scr', 50)) o.push(['sit', 'sitAny']);
    }
    var bmi = a.preg ? undefined : a.R.bmi, wide = !a.preg && v('wc') !== undefined && v('wc') >= (a.male ? 94 : 80);
    if (bmi < 18.5) o.push(['thin', 'thin']);
    else if (bmi >= 25 || wide) o.push([old ? 'weight65' : 'weight', bmi >= 25 ? 'over' : 'wc']);
    if (lt('chk', 100)) o.push(['check', 'chk']);
    return o;
  }
};
