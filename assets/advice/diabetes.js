/* Personal advice of the diabetes risk assessment. Fields: see sleep.js; {a}, {b}, {w} are filled with this person's own numbers. Persian only. */
(window.HC_ADVICE = window.HC_ADVICE || {}).diabetes = {
  personal: true,
  src: {
    ctf: { n: 'CTFPHC FINDRISC', t: 'Canadian Task Force on Preventive Health Care. Type 2 diabetes: clinician FINDRISC.', u: 'https://canadiantaskforce.ca/tools-resources/type-2-diabetes-2/type-2-diabetes-clinician-findrisc/' },
    who_dm: { n: 'WHO Diabetes', t: 'WHO. Diabetes: fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/diabetes' },
    who_diet: { n: 'WHO Healthy diet', t: 'WHO. Healthy diet: fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet' },
    ada3: { n: 'ADA 2026 §3', t: 'American Diabetes Association. Standards of Care in Diabetes 2026, Section 3. Diabetes Care 2026;49(Suppl 1):S50–S60.', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12690170' },
    ada2: { n: 'ADA 2026 §2', t: 'American Diabetes Association. Standards of Care in Diabetes 2026, Section 2.', u: 'https://doi.org/10.2337/dc26-S002' },
    older: { n: 'Obesity in older adults', t: 'Joint position statement on obesity in older adults (summary). Am Fam Physician 2006;73(11):2074.', u: 'https://www.aafp.org/afp/2006/0601/p2074.html' }
  },
  why: {
    sym: 'یک یا چند نشانهٔ احتمالی دیابت دارید',
    score: { is: 1, fa: 'امتیاز خطر شما ۱۲ یا بیشتر است' },
    act: 'هر روز بیش از ۳۰ دقیقه فعالیت بدنی ندارید',
    bmi: { is: 1, fa: 'نمایهٔ تودهٔ بدنی شما ۲۵ یا بیشتر است' },
    wc: { is: 1, fa: 'دور کمر شما بالاتر از حد هشدار است' },
    fv: 'هر روز میوه و سبزی نمی‌خورید',
    bp: 'برای فشار خون بالا مرتب دارو مصرف کرده‌اید',
    glu: 'قبلاً قند خونتان بالا گزارش شده است',
    fam: 'یکی از بستگان خونی‌تان دیابت دارد',
    all: { is: 1, fa: 'این ارزیابی دربارهٔ دخانیات نپرسیده است' }
  },
  tips: {
    symDoc: { area: 'glu', kind: 'safe', src: ['who_dm', 'ctf'], about: 'نشانه‌های احتمالی دیابت', tip: 'فارغ از امتیاز، به‌زودی به پزشک مراجعه کنید و آزمایش قند بدهید. اگر استفراغ، تنفس تند، گیجی یا خواب‌آلودگی شدید دارید، فوراً به اورژانس بروید یا با ۱۱۵ تماس بگیرید.', step: 'به‌زودی به پزشک مراجعه کنید و آزمایش قند بدهید؛ با استفراغ، تنفس تند، گیجی یا خواب‌آلودگی شدید، فوراً اورژانس.' },
    test: { area: 'glu', kind: 'doctor', src: ['ctf', 'ada2'], about: 'امتیاز خطر دیابت', tip: 'دربارهٔ آزمایش قند ناشتا یا HbA1c با پزشک صحبت کنید؛ زمان مناسب آن در کادر «زمان پیشنهادی آزمایش قند خون» همین صفحه آمده است.', step: 'دربارهٔ آزمایش قند ناشتا یا HbA1c با پزشک صحبت کنید.' },
    gluDoc: { area: 'glu', kind: 'doctor', src: ['ctf', 'ada3'], about: 'سابقهٔ قند خون بالا', tip: 'اگر پس از آن پیگیری نکرده‌اید، آزمایش قند ناشتا یا HbA1c را با پزشک در میان بگذارید. اگر پره‌دیابت تشخیص داده شده، پایش دست‌کم سالانه توصیه می‌شود.', step: 'سابقهٔ قند بالا را با پزشک پیگیری کنید و دست‌کم سالی یک بار آزمایش قند بدهید.' },
    famTest: { area: 'fam', kind: 'habit', noPlan: 1, src: ['ctf', 'ada2'], tip: 'سابقهٔ خانوادگی را نمی‌توان تغییر داد، ولی اثرش را می‌توان با وزن مناسب، تحرک و آزمایش قند با فاصله‌ای که پزشک می‌گوید کم کرد.' },
    bpDoc: { area: 'bp', kind: 'doctor', src: ['ctf', 'who_dm'], about: 'مصرف داروی فشار خون', tip: 'فشار خون و قند خون را با پزشک پایش کنید و دارو را بدون نظر پزشک قطع یا تغییر ندهید.', step: 'فشار خون و قند خون را با پزشک پایش کنید و دارو را خودسرانه قطع نکنید.' },
    kilo: { area: 'weight', kind: 'habit', topic: 'weight', src: ['ada3'], about: 'اضافه‌وزن', tip: 'کاهش ۵ تا ۷٪ وزن و حفظ آن هدف پیشگیری از دیابت در اضافه‌وزن است؛ برای شما یعنی حدود {a} تا {b} کیلوگرم از {w} کیلوگرم. آهسته پیش بروید؛ بخشی از آن هم مفید است.', step: 'برای کاهش آهستهٔ وزن، از یک تغییر کوچک در غذا یا حرکت شروع کنید.' },
    kilo65: { area: 'weight', kind: 'doctor', src: ['ada3', 'older'], about: 'اضافه‌وزن در ۶۵ سال یا بیشتر', tip: 'کاهش وزن خطر دیابت را کم می‌کند، ولی در سن شما با راهنمایی پزشک یا کارشناس تغذیه باشد تا عضله و استخوان از دست نرود.', step: 'دربارهٔ کاهش وزن بی‌خطر با پزشک یا کارشناس تغذیه صحبت کنید.' },
    waist: { area: 'weight', kind: 'habit', topic: 'weight', src: ['who_dm', 'ada3'], about: 'دور کمر بالا', tip: 'دور کمر بالا نشانهٔ چربی شکمی است. وزن شما در محدودهٔ سالم است، پس هدف رژیم سخت نیست: روی حرکت منظم و غذای سالم تمرکز کنید.', step: 'برای کم کردن چربی شکم، حرکت منظم و غذای سالم را جدی بگیرید.' },
    team: { area: 'weight', kind: 'habit', noPlan: 1, src: ['ada3'], tip: 'مراجعه به کارشناس تغذیه یا یک برنامهٔ پیشگیری با پشتیبانی، حضوری یا آنلاین، شانس موفقیت را بیشتر می‌کند.' },
    move: { area: 'act', kind: 'habit', topic: 'move', src: ['who_dm', 'ada3'], about: 'فعالیت بدنی روزانهٔ کم', tip: 'دست‌کم ۱۵۰ دقیقه در هفته فعالیت متوسط (مثل پیاده‌روی تند) داشته باشید، یعنی حدود ۳۰ دقیقه در بیشتر روزها. از ۱۰ دقیقه در روز شروع کنید و آهسته اضافه کنید.', step: 'از ۱۰ دقیقه پیاده‌روی تند در روز شروع کنید و هر هفته کمی بیفزایید.' },
    moveCare: { area: 'act', kind: 'doctor', noPlan: 1, src: ['who_dm'], tip: 'اگر بیماری قلبی، مشکل مفصلی یا علامتی هنگام فعالیت دارید، پیش از افزایش شدت با پزشک مشورت کنید.' },
    fruit: { area: 'diet', kind: 'habit', topic: 'fruit', src: ['who_diet'], about: 'نخوردن روزانهٔ میوه و سبزی', tip: 'هر روز میوه و سبزی بخورید؛ هدف دست‌کم ۴۰۰ گرم (۵ وعده) در روز است.', step: 'هر روز یک وعده میوه یا سبزی به غذایتان اضافه کنید؛ هدف ۵ وعده در روز است.' },
    pattern: { area: 'diet', kind: 'habit', topic: 'sugar', src: ['who_diet', 'ada3'], about: 'وزن یا دور کمر', tip: 'قند آزاد و چربی اشباع را کم کنید و الگویی مثل مدیترانه‌ای یا گیاهی‌محور را انتخاب کنید که با عادت‌های خودتان بخواند و بتوانید ادامه دهید.', step: 'هر روز یک نوشیدنی یا خوراکی شیرین را با آب یا میوهٔ تازه عوض کنید.' },
    tobacco: { area: 'gen', kind: 'habit', noPlan: 1, src: ['who_dm'], tip: 'اگر دخانیات مصرف می‌کنید، آن را کنار بگذارید؛ پرهیز از تنباکو جزو توصیه‌های پیشگیری از دیابت و عوارض آن است.' }
  },
  pick: function (a) {
    var o = [], R = a.R, I = R.I, fat = I.bmi.pts > 0, wide = I.wc.pts > 0, n = { a: Math.round(R.w * 0.05), b: Math.round(R.w * 0.07), w: R.w };
    if (R.sym) o.push(['symDoc', 'sym']);
    if (R.cat >= 2 && !I.glu.pts) o.push(['test', 'score']);
    if (I.act.pts) o.push(['move', 'act'], ['moveCare', 'act']);
    if (fat) o.push(a.age >= 65 ? ['kilo65', 'bmi'] : ['kilo', 'bmi', n]);
    else if (wide && R.bmi >= 18.5) o.push(['waist', 'wc']);
    if (fat) o.push(['team', 'bmi']);
    if (I.fv.pts) o.push(['fruit', 'fv']);
    if (fat || wide) o.push(['pattern', fat ? 'bmi' : 'wc']);
    if (I.bp.pts) o.push(['bpDoc', 'bp']);
    if (I.glu.pts) o.push(['gluDoc', 'glu']);
    if (I.fam.pts) o.push(['famTest', 'fam']);
    o.push(['tobacco', 'all']);
    return o;
  }
};
