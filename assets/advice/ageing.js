/* Personal advice of the healthy ageing assessment. Fields: see sleep.js. Persian only, as the app shows now. */
(window.HC_ADVICE = window.HC_ADVICE || {}).ageing = {
  personal: true,
  src: {
    icope: { n: 'WHO ICOPE 2024', t: 'WHO. Integrated care for older people (ICOPE): guidance for person-centred assessment and pathways in primary care, 2nd ed. 2024.', u: 'https://www.who.int/publications/i/item/9789240103726' },
    cdcfall: { n: 'CDC Falls', t: 'CDC. Preventing falls and hip fractures.', u: 'https://www.cdc.gov/falls/prevention/' },
    steadi: { n: 'CDC STEADI', t: 'CDC. STEADI pocket guide.', u: 'https://www.cdc.gov/steadi/media/pdfs/steadi-pocketguide-508.pdf' },
    whopa: { n: 'WHO 2020', t: 'WHO. Guidelines on physical activity and sedentary behaviour. 2020.', u: 'https://www.who.int/publications/i/item/9789240015128' },
    nsf: { n: 'NSF 2015', t: 'Hirshkowitz M, et al. Sleep Health 2015;1(1):40–43.', u: 'https://doi.org/10.1016/j.sleh.2014.12.010' },
    beers: { n: 'AGS Beers 2023', t: '2023 American Geriatrics Society Beers Criteria. J Am Geriatr Soc 2023;71(7):2052–2081.', u: 'https://doi.org/10.1111/jgs.18372' },
    vision: { n: 'WHO Vision', t: 'WHO. World report on vision. 2019.', u: 'https://www.who.int/publications/i/item/9789241516570' },
    hearing: { n: 'WHO Hearing', t: 'WHO. World report on hearing. 2021.', u: 'https://www.who.int/publications/i/item/9789240020481' },
    dep: { n: 'WHO Depression', t: 'WHO. Depression: fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/depression' },
    hypo: { n: 'NHS Low blood pressure', t: 'NHS. Low blood pressure: treatment.', u: 'https://www.nhs.uk/conditions/low-blood-pressure-hypotension/treatment/' },
    tmu1: { n: 'TMU 2021', t: 'Shamsikhani S, et al. Typology of family support in home care for Iranian older people. Int J Environ Res Public Health 2021;18(12):6361.', u: 'https://doi.org/10.3390/ijerph18126361' }
  },
  why: {
    cog: { is: 1, fa: 'در آزمون کلمه‌ها یا تاریخ امروز، بخشی از پاسخ درست نبود' },
    dx: 'پزشک مشکل حافظه تشخیص داده است',
    chair: { is: 1, fa: 'پنج بار برخاستن از صندلی بیش از ۱۴ ثانیه طول کشید یا انجام نشد' },
    unsafe: 'آزمون صندلی را چون ناایمن یا دردناک بود انجام ندادید',
    walk: 'راه رفتن چند کوچه یا بالا رفتن از یک طبقه برایتان سخت است',
    wt: 'در سه ماه گذشته بیش از ۳ کیلو بدون قصد وزن کم کرده‌اید',
    app: 'اشتهایتان کم شده است',
    see: 'دیدن دور یا نزدیک برایتان سخت است',
    eye: 'با وجود بیماری چشمی، دیابت یا فشار خون، دو سال است چشمتان معاینه نشده است',
    hear: 'شنیدن در جمع سخت است یا دیگران باید حرفشان را تکرار کنند',
    low: 'در دو هفتهٔ گذشته غمگین یا کم‌علاقه بوده‌اید',
    you: { is: 1, fa: 'حال شما مهم است' },
    lone: 'احساس تنهایی می‌کنید',
    cont: 'هر هفته با نزدیکان یا دوستان گپ نمی‌زنید',
    fell2: 'در یک سال گذشته بیش از یک بار، یا همراه با آسیب، زمین خورده‌اید',
    fell1: 'در یک سال گذشته یک بار زمین خورده‌اید',
    uns: 'هنگام ایستادن یا راه رفتن احساس ناپایداری یا سرگیجه می‌کنید',
    wor: 'از زمین خوردن نگران هستید',
    act: 'کمتر از ۱۵۰ دقیقه در هفته فعالیت بدنی دارید',
    str: 'کمتر از ۳ روز در هفته تمرین تعادل یا قدرت دارید',
    short: 'کمتر از ۷ ساعت می‌خوابید',
    long: 'بیش از ۹ ساعت می‌خوابید',
    m5: 'پنج نوع دارو یا بیشتر مصرف می‌کنید',
    dizzy: 'بعد از دارو سرگیجه، خواب‌آلودگی یا گیجی دارید'
  },
  tips: {
    care: { kind: 'note' }, // falls or weak legs: exercise steps of the plan carry the doctor sentence
    today: { area: 'moo', kind: 'safe', src: ['dep'], about: 'پاسخ‌های شما', tip: 'شما تنها نیستید و کمک وجود دارد. همین امروز با یک نفر مورد اعتماد (فرزند، دوست، پزشک) حرف بزنید. اگر احساس خطر فوری می‌کنید با اورژانس ۱۱۵ یا اورژانس اجتماعی ۱۲۳ تماس بگیرید.', step: 'همین امروز با یک نفر مورد اعتماد یا پزشک حرف بزنید. اگر احساس خطر می‌کنید، با ۱۱۵ یا اورژانس اجتماعی ۱۲۳ تماس بگیرید.' },
    cogDoc: { area: 'cog', kind: 'doctor', src: ['icope'], about: 'نتیجهٔ بخش حافظه', tip: 'با پزشک خانواده دربارهٔ حافظه صحبت کنید. این آزمون کوتاه تشخیص نیست؛ گاهی علت قابل درمان است، مثل کم‌کاری تیروئید، کمبود B12، افسردگی یا اثر دارو.', step: 'دربارهٔ حافظه با پزشک خانواده صحبت کنید.' },
    cogDx: { area: 'cog', kind: 'doctor', src: ['icope'], about: 'مشکل حافظهٔ تشخیص‌داده‌شده', tip: 'نتیجهٔ بخش حافظه را همراه یکی از نزدیکان با پزشک مرور کنید.', step: 'نتیجهٔ بخش حافظه را همراه یکی از نزدیکان با پزشک مرور کنید.' },
    brain: { area: 'cog', kind: 'habit', topic: 'brain', src: ['icope'], about: 'نتیجهٔ بخش حافظه', tip: 'هر روز ذهن را فعال نگه دارید: مطالعه، جدول، گفت‌وگو یا یادگیری یک مهارت تازه.', step: 'هر روز ذهن را فعال نگه دارید: مطالعه، جدول یا گفت‌وگو.' },
    mobDoc: { area: 'mob', kind: 'doctor', src: ['icope'], about: 'سختی در برخاستن یا راه رفتن', tip: 'از پزشک یا فیزیوتراپیست یک برنامهٔ تمرین قدرتی و تعادلی ایمن بخواهید. اگر راه رفتن خیلی سخت است، دربارهٔ عصا یا واکر مناسب هم بپرسید.', step: 'از پزشک یا فیزیوتراپیست یک برنامهٔ تمرین ایمن بخواهید.' },
    rise: { area: 'mob', kind: 'habit', topic: 'strength', src: ['icope', 'whopa'], about: 'سختی در برخاستن یا راه رفتن', tip: 'هر روز چند بار، با دست گرفتن به تکیه‌گاه محکم، از صندلی بلند شوید و بنشینید؛ پیاده‌روی کوتاه را هم آهسته‌آهسته بیشتر کنید.', step: 'هر روز چند بار، با تکیه‌گاه محکم، از صندلی بلند شوید و بنشینید.' },
    wtDoc: { area: 'nut', kind: 'doctor', src: ['icope'], about: 'کاهش وزن بدون قصد', tip: 'کاهش وزن ناخواسته را حتماً در ۱ تا ۲ هفتهٔ آینده به پزشک بگویید؛ علت‌ها (دندان، بیماری، افسردگی، دارو) قابل بررسی‌اند.', step: 'کاهش وزن ناخواسته را در ۱ تا ۲ هفتهٔ آینده به پزشک بگویید.' },
    appDoc: { area: 'nut', kind: 'doctor', src: ['icope'], about: 'کم شدن اشتها', tip: 'اگر کم‌اشتهایی ادامه دارد، به پزشک بگویید؛ علت‌هایی مثل دندان، بیماری، افسردگی یا دارو قابل بررسی‌اند.', step: 'اگر کم‌اشتهایی ادامه دارد، به پزشک بگویید.' },
    meals: { area: 'nut', kind: 'habit', topic: 'meals', src: ['icope'], about: 'کم شدن اشتها یا وزن', tip: 'وعده‌های کوچک‌تر ولی بیشتر بخورید و در هر وعده یک غذای پروتئین‌دار (تخم‌مرغ، ماست، حبوبات، مرغ یا ماهی) بگذارید، مگر پزشک رژیم دیگری داده باشد.', step: 'وعده‌های کوچک‌تر ولی بیشتر بخورید و در هر وعده یک غذای پروتئین‌دار بگذارید (مگر پزشک رژیم دیگری داده باشد).' },
    eyeDoc: { area: 'vis', kind: 'doctor', src: ['vision', 'cdcfall'], about: 'بینایی', tip: 'برای معاینهٔ چشم نزد چشم‌پزشک یا اپتومتریست بروید و آن را سالی یک بار تکرار کنید؛ بسیاری از مشکلات، مثل آب‌مروارید، قابل درمان‌اند.', step: 'یک نوبت معاینهٔ چشم بگیرید.' },
    light: { area: 'vis', kind: 'habit', topic: 'home', src: ['cdcfall'], about: 'بینایی', tip: 'نور خانه را بیشتر کنید، به‌ویژه در راهرو و کنار پله‌ها، و عینکتان را به‌روز نگه دارید.', step: 'نور راهرو و پله‌های خانه را بیشتر کنید.' },
    earDoc: { area: 'hea', kind: 'doctor', src: ['icope', 'hearing'], about: 'شنوایی', tip: 'برای ارزیابی شنوایی نزد شنوایی‌شناس یا پزشک بروید؛ اگر لازم باشد، سمعک می‌تواند ارتباط را بهتر کند.', step: 'یک نوبت ارزیابی شنوایی بگیرید.' },
    earTalk: { area: 'hea', kind: 'habit', topic: 'hear', src: ['icope'], about: 'شنوایی', tip: 'از نزدیکان بخواهید رو در رو، آهسته و واضح حرف بزنند و هنگام گفت‌وگو صدای تلویزیون را کم کنند. چیزی داخل گوش فرو نکنید؛ جرم گوش را پزشک پاک کند.', step: 'از نزدیکان بخواهید رو در رو و واضح حرف بزنند و صدای تلویزیون را کم کنند.' },
    moodDoc: { area: 'moo', kind: 'doctor', src: ['icope', 'dep'], about: 'نتیجهٔ این ارزیابی', tip: 'با پزشک دربارهٔ حالتان صحبت کنید؛ افسردگی در سالمندی شایع و قابل درمان است. اگر غم یا بی‌علاقگی بیش از دو هفته ادامه دارد، ارزیابی را عقب نیندازید.', step: 'با پزشک دربارهٔ حالتان صحبت کنید.' },
    joy: { area: 'moo', kind: 'habit', topic: 'joy', src: ['dep', 'icope'], about: 'نتیجهٔ این ارزیابی', tip: 'هر روز یک کار لذت‌بخش و کمی پیاده‌روی داشته باشید، حتی اگر کوتاه باشد.', step: 'هر روز یک کار لذت‌بخش کوچک برای خودتان بگذارید.' },
    call: { area: 'soc', kind: 'habit', topic: 'talk', src: ['icope'], about: 'ارتباط با دیگران', tip: 'هفته‌ای چند بار با خانواده، دوستان یا همسایه‌ها تماس بگیرید یا دیدار کنید.', step: 'این هفته با دو نفر از نزدیکان یا دوستان تماس بگیرید.' },
    join: { area: 'soc', kind: 'habit', topic: 'group', src: ['icope'], about: 'ارتباط با دیگران', tip: 'به جمعی بپیوندید که برایتان معنا دارد: مسجد، فرهنگسرا، کانون سالمندان یا گروه پیاده‌روی.', step: 'به یک جمع نزدیک خانه سر بزنید: مسجد، فرهنگسرا یا کانون سالمندان.' },
    socDoc: { area: 'soc', kind: 'doctor', noPlan: 1, src: ['icope'], tip: 'تنهایی را با پزشک یا کارکنان مرکز بهداشت هم در میان بگذارید؛ می‌توانند شما را به برنامه‌ها و گروه‌های محله وصل کنند.' },
    prefer: { area: 'soc', kind: 'habit', noPlan: 1, src: ['tmu1'], tip: 'به خانواده بگویید چه نوع همراهی را ترجیح می‌دهید: حضور، رفت‌وآمد، کمک در کار روزانه یا همراهی تا مطب پزشک.' },
    ask: { area: 'soc', kind: 'habit', noPlan: 1, src: ['tmu1'], tip: 'شما که همراه او هستید: پیش از تصمیم گرفتن به‌جای او، با خودش گفت‌وگو کنید و خواستش را در نظر بگیرید.' },
    fallSoon: { area: 'fal', kind: 'doctor', src: ['steadi', 'cdcfall'], about: 'زمین خوردن مکرر یا همراه با آسیب', tip: 'زمین خوردن مکرر یا همراه با آسیب را زودتر به پزشک بگویید؛ بیشتر علت‌های آن قابل درمان است. فشار خون هنگام برخاستن، داروها، بینایی و پاها بررسی شود.', step: 'زمین خوردن مکرر یا همراه با آسیب را زودتر به پزشک بگویید.' },
    fallDoc: { area: 'fal', kind: 'doctor', src: ['steadi', 'cdcfall'], about: 'خطر زمین خوردن', tip: 'نتیجه را با پزشک مرور کنید؛ فشار خون هنگام برخاستن، داروها، بینایی و پاها بررسی شود.', step: 'خطر زمین خوردن را با پزشک مرور کنید: فشار هنگام برخاستن، داروها، بینایی و پاها.' },
    slow: { area: 'fal', kind: 'habit', topic: 'slow', src: ['hypo'], about: 'ناپایداری یا سرگیجه', tip: 'آهسته بلند شوید: از دراز کشیدن اول بنشینید، کمی صبر کنید و بعد بایستید.', step: 'آهسته بلند شوید: اول بنشینید، کمی صبر کنید و بعد بایستید.' },
    home: { area: 'fal', kind: 'habit', topic: 'home', src: ['cdcfall'], about: 'خطر زمین خوردن', tip: 'خانه را ایمن کنید: چیزهایی را که پا به آن گیر می‌کند (مثل فرش لغزنده) بردارید، دستگیره در حمام و توالت بگذارید، نرده و نور پله‌ها را درست کنید.', step: 'فرش لغزنده و چیزهای سر راه را بردارید و نور و دستگیرهٔ حمام را درست کنید.' },
    balance: { area: 'fal', kind: 'habit', topic: 'balance', src: ['cdcfall', 'whopa'], about: 'خطر زمین خوردن', tip: 'چند بار در هفته تمرین تعادل و قدرت پا داشته باشید، مثل تای‌چی یا ایستادن کنار یک میز محکم.', step: 'سه روز در هفته، کنار میز محکم، تمرین تعادل انجام دهید.' },
    balSafe: { area: 'fal', kind: 'habit', noPlan: 1, src: ['cdcfall', 'whopa'], tip: 'تمرین تعادل و قدرت پا خطر زمین خوردن را کم می‌کند، ولی آن را با راهنمایی پزشک یا فیزیوتراپیست شروع کنید و تنها نباشید.' },
    moveDoc: { area: 'act', kind: 'doctor', noPlan: 1, src: ['whopa', 'icope'], tip: 'پیش از شروع برنامهٔ تازه، از پزشک یا فیزیوتراپیست بپرسید چه حرکتی و چه مقداری برای شما ایمن است.' },
    move: { area: 'act', kind: 'habit', topic: 'move', src: ['whopa'], about: 'فعالیت کمتر از ۱۵۰ دقیقه در هفته', tip: 'به دست‌کم ۱۵۰ دقیقه فعالیت متوسط در هفته (مثلاً ۳۰ دقیقه، ۵ روز) نزدیک شوید؛ اگر نمی‌توانید، هر مقدار که توانتان اجازه می‌دهد خوب است.', step: 'هر روز کمی پیاده‌روی کنید و هر هفته چند دقیقه بیفزایید.' },
    strong: { area: 'act', kind: 'habit', topic: 'balance', src: ['whopa'], about: 'تمرین تعادل یا قدرت کمتر از ۳ روز در هفته', tip: 'دست‌کم ۳ روز در هفته تمرین تعادل و تقویت عضلات داشته باشید؛ کنار تکیه‌گاه محکم تمرین کنید.', step: 'سه روز در هفته، کنار تکیه‌گاه محکم، تمرین تعادل و قدرت انجام دهید.' },
    sit: { area: 'act', kind: 'habit', topic: 'sit', src: ['whopa'], about: 'فعالیت کم', tip: 'نشستن طولانی را با برخاستن و چند قدم راه رفتن بشکنید.', step: 'نشستن طولانی را با برخاستن و چند قدم راه رفتن بشکنید.' },
    sleep: { area: 'sle', kind: 'habit', topic: 'regular', src: ['nsf', 'icope'], about: 'خواب کمتر از ۷ ساعت', tip: 'برای ۶۵ سال به بالا، ۷ تا ۸ ساعت خواب مناسب است. زمان خواب و بیداری را ثابت نگه دارید.', step: 'هر روز در ساعت ثابتی بخوابید و بیدار شوید.' },
    sleepDoc: { area: 'sle', kind: 'doctor', src: ['nsf'], about: 'مدت خواب', tip: 'اگر بی‌خوابی بیش از یک ماه ادامه دارد، یا خروپف همراه با وقفهٔ نفس دارید، به پزشک بگویید.', step: 'اگر بی‌خوابی بیش از یک ماه مانده یا خروپف با وقفهٔ نفس دارید، به پزشک بگویید.' },
    longDoc: { area: 'sle', kind: 'doctor', src: ['nsf'], about: 'خواب بیش از ۹ ساعت', tip: 'اگر به‌طور مرتب بیش از ۹ ساعت می‌خوابید یا با این همه خسته‌اید، به پزشک بگویید؛ برای سن بالای ۶۵ سال ۷ تا ۸ ساعت پیشنهاد می‌شود.', step: 'خواب مرتب بیش از ۹ ساعت را با پزشک در میان بگذارید.' },
    medDoc: { area: 'med', kind: 'doctor', src: ['beers', 'cdcfall'], about: 'مصرف ۵ نوع دارو یا بیشتر', tip: 'فهرست همهٔ داروها (با مکمل و گیاهی) را به ویزیت ببرید و از پزشک یا داروساز بخواهید مرور کنند. هیچ دارویی را خودسرانه قطع یا شروع نکنید.', step: 'فهرست همهٔ داروها را برای مرور نزد پزشک یا داروساز ببرید و خودسرانه چیزی را قطع نکنید.' },
    medDizzy: { area: 'med', kind: 'doctor', src: ['beers', 'cdcfall'], about: 'سرگیجه یا خواب‌آلودگی بعد از دارو', tip: 'سرگیجه، خواب‌آلودگی یا گیجی بعد از دارو را به پزشک بگویید؛ برخی داروها در سالمندی مناسب نیستند. دارو را خودسرانه قطع نکنید.', step: 'سرگیجه یا خواب‌آلودگی بعد از دارو را به پزشک بگویید؛ دارو را خودسرانه قطع نکنید.' }
  },
  pick: function (a) {
    var o = [], v = function (q) { var x = a.v(q); return x === undefined ? 0 : x; }, bad = function (k) { var s = a.st(k); return s === 'att' || s === 'ref'; };
    var fell = v('fell'), weak = v('chair') !== 0 || v('walk') === 2, risky = weak || fell > 0 || v('uns') > 0;
    if (v('life') > 0) o.push(['today', 'you']);
    if (risky) o.push(['care']);
    if (a.shift) o.push(['cogDx', 'dx']);
    else if (bad('cog')) o.push(['cogDoc', 'cog']);
    if (v('chair') === -1) o.push(['mobDoc', 'unsafe']);
    else if (bad('mob')) o.push(['mobDoc', v('chair') > 0 ? 'chair' : 'walk']);
    if (bad('mob') && v('chair') >= 0 && v('chair') < 2 && fell < 2 && !v('uns')) o.push(['rise', v('chair') > 0 ? 'chair' : 'walk']);
    if (v('wt') > 0) o.push(['wtDoc', 'wt']);
    else if (v('app') > 0) o.push(['appDoc', 'app']);
    if (bad('nut')) o.push(['meals', v('app') > 0 ? 'app' : 'wt']);
    if (bad('vis')) o.push(['eyeDoc', v('eye') > 0 ? 'eye' : 'see']);
    if (v('see') > 0) o.push(['light', 'see']);
    if (bad('hea')) o.push(['earDoc', 'hear'], ['earTalk', 'hear']);
    if (v('low') > 0 || v('int') > 0) o.push(['moodDoc', 'low'], ['joy', 'low']);
    else if (v('life') > 0) o.push(['moodDoc', 'you']);
    if (a.st('soc') === 'ref') o.push(['socDoc', v('lone') > 0 ? 'lone' : 'cont']);
    if (bad('soc')) o.push(['call', v('lone') > 0 ? 'lone' : 'cont']);
    if (v('lone') > 0) o.push(['join', 'lone'], [a.help ? 'ask' : 'prefer', 'lone']);
    if (bad('fal')) {
      var F = fell === 2 ? 'fell2' : v('uns') > 0 ? 'uns' : fell === 1 ? 'fell1' : 'wor';
      o.push([fell === 2 ? 'fallSoon' : 'fallDoc', F]);
      if (v('uns') > 0) o.push(['slow', 'uns']);
      o.push(['home', F], [fell === 2 || v('uns') > 0 || weak ? 'balSafe' : 'balance', F]);
    }
    if (a.st('act') === 'ref' || (risky && bad('act'))) o.push(['moveDoc', 'act']);
    if (v('mod') > 0) o.push(['move', 'act'], ['sit', 'act']);
    if (v('str') > 0) o.push(['strong', 'str']);
    if (bad('sle')) { if (a.i('sle') === 4) o.push(['longDoc', 'long']); else o.push(['sleepDoc', 'short'], ['sleep', 'short']); }
    if (v('meds') > 0) o.push(['medDoc', 'm5']);
    if (v('meff') > 0) o.push(['medDizzy', 'dizzy']);
    if (bad('cog')) o.push(['brain', 'cog']); // last: in the plan, safety at home and movement come before it
    return o;
  }
};
