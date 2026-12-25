/* Personal advice of the nutrition assessment. Fields: see sleep.js. Persian only, as the app shows now. */
(window.HC_ADVICE = window.HC_ADVICE || {}).nutrition = {
  personal: true,
  src: {
    whodiet: { n: 'WHO Healthy diet', t: 'WHO. Healthy diet: fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet' },
    whosug: { n: 'WHO Sugars', t: 'WHO. Sugars and dental caries: fact sheet.', u: 'https://who.int/news-room/fact-sheets/detail/sugars-and-dental-caries' },
    whoht: { n: 'WHO Hypertension', t: 'WHO. Hypertension: fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/hypertension' },
    whoeu: { n: 'WHO Europe', t: 'WHO Europe. Nutrition: maintaining a healthy lifestyle.', u: 'https://who.int/europe/news-room/fact-sheets/item/nutrition---maintaining-a-healthy-lifestyle' }
  },
  why: {
    own: 'رژیم غذایی پزشکی خاصی دارید',
    many: { is: 1, fa: 'بیشتر پاسخ‌های این بخش از توصیه‌ها فاصله دارد' },
    n1: 'روزی کمتر از ۵ وعده میوه و سبزی می‌خورید',
    n2: 'کمتر از ۳ بار در هفته حبوبات می‌خورید',
    n3: 'کمتر از ۳ بار در هفته آجیل بی‌نمک می‌خورید',
    n4: 'همه یا بخشی از نان و برنجتان سفید است',
    n5: 'غذای شور یا نمک اضافه می‌خورید',
    n6: 'هر روز نوشیدنی شیرین می‌نوشید',
    n7: 'سه بار در هفته یا بیشتر شیرینی می‌خورید',
    n8: 'دو بار در هفته یا بیشتر غذای سرخ‌شده یا خیلی چرب می‌خورید',
    n9: 'هر هفته فرآوردهٔ گوشتی می‌خورید',
    n10: 'برای پخت‌وپز چربی جامد یا حیوانی به کار می‌برید'
  },
  tips: {
    ownDiet: { kind: 'note' }, // a medical diet: no food step in «برنامهٔ من»
    own: { area: 'gd', kind: 'doctor', src: ['whodiet'], about: 'داشتن رژیم غذایی پزشکی', tip: 'نتیجه را فقط برای گفت‌وگو با پزشک یا کارشناس تغذیه‌تان به کار ببرید و پیش از هماهنگی با او، هیچ‌یک از توصیه‌های این صفحه را جایگزین رژیمتان نکنید.', step: 'پیش از تغییر رژیم غذایی با پزشک یا کارشناس تغذیه‌تان هماهنگ کنید.' },
    gdDoc: { area: 'gd', kind: 'doctor', noPlan: 1, src: ['whodiet'], tip: 'اگر تغییر غذا سخت است، بیماری دارید یا نمی‌دانید از کجا شروع کنید، از کارشناس تغذیه یا مرکز بهداشت کمک بگیرید.' },
    lmDoc: { area: 'lm', kind: 'doctor', noPlan: 1, src: ['whodiet', 'whoht'], tip: 'فشار خون، قند و چربی خون خود را از پزشک یا مرکز بهداشت پیگیری کنید و برای تغییر غذا از کارشناس تغذیه کمک بگیرید.' },
    fruit: { area: 'gd', kind: 'habit', topic: 'fruit', src: ['whodiet'], about: 'میوه و سبزی کمتر از ۵ وعده در روز', tip: 'میوه و سبزی را به دست‌کم ۴۰۰ گرم در روز (حدود ۵ وعده) برسانید: یک میوه با صبحانه، سبزی یا سالاد در ناهار و شام، و میوه به‌جای شیرینی.', step: 'هر روز یک وعده میوه یا سبزی به غذایتان اضافه کنید؛ هدف ۵ وعده در روز است.' },
    pulses: { area: 'gd', kind: 'habit', topic: 'pulses', src: ['whodiet', 'whoeu'], about: 'حبوبات کمتر از ۳ بار در هفته', tip: 'حبوبات (عدس، لوبیا، نخود) را چند بار در هفته در سفره بیاورید؛ فیبر و پروتئین گیاهی دارند.', step: 'این هفته یک وعده غذای دیگر با عدس، لوبیا یا نخود بپزید.' },
    nuts: { area: 'gd', kind: 'habit', topic: 'nuts', src: ['whodiet', 'whoeu'], about: 'آجیل بی‌نمک کمتر از ۳ بار در هفته', tip: 'اگر به آجیل حساسیت ندارید، چند بار در هفته کمی آجیل خام و بی‌نمک (گردو، بادام) بخورید؛ بهتر است جای تنقلات شور یا شیرین را بگیرد.', step: 'به‌جای یک میان‌وعدهٔ شور یا شیرین، کمی آجیل خام و بی‌نمک بخورید (اگر حساسیت ندارید).' },
    grain: { area: 'gd', kind: 'habit', topic: 'grain', src: ['whodiet', 'whoeu'], about: 'نان و برنج سفید', tip: 'بخشی از نان و برنج سفید را با تمام‌دانه (نان سبوس‌دار، جو، برنج قهوه‌ای) عوض کنید. فیبر روزانه باید دست‌کم ۲۵ گرم باشد.', step: 'یک وعده در روز، نان یا برنج سفید را با تمام‌دانه عوض کنید.' },
    salt: { area: 'lm', kind: 'habit', topic: 'salt', src: ['whodiet', 'whoht'], about: 'نمک یا غذای شور', tip: 'نمک را به کمتر از ۵ گرم در روز (حدود یک قاشق چای‌خوری) برسانید: نمکدان را از سفره بردارید و ترشی، شور، کنسرو و چیپس را کم کنید.', step: 'نمکدان را از سفره بردارید و ترشی، شور، کنسرو و چیپس را کم کنید.' },
    drink: { area: 'lm', kind: 'habit', topic: 'sugar', src: ['whodiet', 'whosug'], about: 'نوشیدنی شیرین در هر روز', tip: 'آب را نوشیدنی اصلی کنید و نوشابه، شربت و قند چای را کم کنید. قند آزاد باید کمتر از ۱۰٪ انرژی روزانه باشد (حدود ۵۰ گرم یا ۱۲ قاشق چای‌خوری)؛ کمتر از ۵٪ فایدهٔ بیشتری دارد.', step: 'هر روز یک لیوان نوشیدنی شیرین را با آب عوض کنید.' },
    sweet: { area: 'lm', kind: 'habit', topic: 'sugar', src: ['whodiet', 'whosug'], about: 'شیرینی ۳ بار در هفته یا بیشتر', tip: 'شیرینی، کیک و شکلات را کم کنید و بیشتر وقت‌ها به‌جای آن میوهٔ تازه بخورید؛ قند آزاد باید کمتر از ۱۰٪ انرژی روزانه باشد.', step: 'بیشتر وقت‌ها به‌جای شیرینی میوهٔ تازه بخورید.' },
    fried: { area: 'lm', kind: 'habit', topic: 'fat', src: ['whodiet'], about: 'غذای سرخ‌شده یا خیلی چرب', tip: 'به‌جای سرخ کردن، غذا را آب‌پز یا بخارپز کنید و فست‌فود را کم کنید. چربی اشباع باید کمتر از ۱۰٪ و چربی ترانس کمتر از ۱٪ انرژی روزانه باشد.', step: 'این هفته یک وعده سرخ‌کردنی را با آب‌پز یا بخارپز عوض کنید.' },
    meat: { area: 'lm', kind: 'habit', topic: 'meat', src: ['whodiet'], about: 'فرآوردهٔ گوشتی در هر هفته', tip: 'سوسیس، کالباس و ژامبون منبع پنهان نمک و چربی‌اند؛ آن‌ها را به حداقل برسانید و به‌جایشان حبوبات یا گوشت کم‌چرب بگذارید.', step: 'یک وعده سوسیس، کالباس یا همبرگر آماده را با حبوبات یا گوشت کم‌چرب عوض کنید.' },
    oil: { area: 'lm', kind: 'habit', topic: 'fat', src: ['whodiet'], about: 'چربی جامد یا حیوانی در پخت‌وپز', tip: 'روغن مایع (مثل کلزا یا آفتابگردان) را جای روغن جامد، کره و دنبه بگذارید.', step: 'برای پخت‌وپز، روغن مایع را جای روغن جامد، کره و دنبه بگذارید.' }
  },
  pick: function (a) {
    var o = [], MAX = { n1: 3, n2: 2, n3: 2, n4: 2, n5: 2, n6: 2, n7: 2, n8: 2, n9: 2, n10: 2 };
    // an area that needs attention: every answer short of the goal; a good area: only its weakest answers
    var add = function (area, list) {
      list.map(function (x) { return [x[0], x[1], a.v(x[1]) / MAX[x[1]]]; }).filter(function (x) { return x[2] > 0 && (a.st(area) !== 'ok' || x[2] === 1); })
        .sort(function (x, y) { return y[2] - x[2]; }).forEach(function (x) { o.push([x[0], x[1]]); });
    };
    if (a.shift) o.push(['ownDiet'], ['own', 'own']);
    ['lm', 'gd'].forEach(function (k) { if (a.st(k) === 'ref') o.push([k + 'Doc', 'many']); });
    add('lm', [['salt', 'n5'], ['drink', 'n6'], ['sweet', 'n7'], ['fried', 'n8'], ['meat', 'n9'], ['oil', 'n10']]);
    add('gd', [['fruit', 'n1'], ['pulses', 'n2'], ['grain', 'n4'], ['nuts', 'n3']]);
    return o;
  }
};
