/* Personal advice of the oral health assessment. Fields: see sleep.js. Persian only, as the app shows now. */
(window.HC_ADVICE = window.HC_ADVICE || {}).oral = {
  personal: true,
  src: {
    whooh: { n: 'WHO Oral health', t: 'WHO. Oral health: fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/oral-health' },
    whosug: { n: 'WHO Sugars', t: 'WHO. Sugars and dental caries: fact sheet.', u: 'https://who.int/news-room/fact-sheets/detail/sugars-and-dental-caries' },
    ohip: { n: 'OHIP-14', t: 'Slade GD. Derivation and validation of a short-form oral health impact profile. Community Dent Oral Epidemiol 1997;25(4):284–290.', u: 'https://doi.org/10.1111/j.1600-0528.1997.tb00941.x' },
    nhsClean: { n: 'NHS Clean teeth', t: 'NHS. How to keep your teeth clean.', u: 'https://www.nhs.uk/live-well/healthy-teeth-and-gums/how-to-keep-your-teeth-clean/' },
    nhsGum: { n: 'NHS Gum disease', t: 'NHS. Gum disease.', u: 'https://www.nhs.uk/conditions/gum-disease/' },
    nhsCheck: { n: 'NHS Check-ups', t: 'NHS. Dental check-ups.', u: 'https://www.nhs.uk/live-well/healthy-teeth-and-gums/dental-check-ups/' },
    nhsAbs: { n: 'NHS Dental abscess', t: 'NHS. Dental abscess.', u: 'https://www.nhs.uk/conditions/dental-abscess/' },
    nhsCan: { n: 'NHS Mouth cancer', t: 'NHS. Mouth cancer: symptoms.', u: 'https://www.nhs.uk/conditions/mouth-cancer/symptoms' },
    nhsDen: { n: 'NHS Dentures', t: 'NHS. Dentures.', u: 'https://www.nhs.uk/tests-and-treatments/dentures/' }
  },
  why: {
    h1: 'کمتر از روزی دو بار مسواک می‌زنید',
    h2: 'خمیردندانتان فلوراید ندارد یا مطمئن نیستید',
    h3: 'هر روز بین دندان‌ها را تمیز نمی‌کنید',
    h4: 'روزی چند بار بین وعده‌ها چیز شیرین می‌خورید یا می‌نوشید',
    h5: 'سیگار، قلیان یا تنباکوی دیگری مصرف می‌کنید',
    h6: 'بیش از یک سال است برای معاینه نزد دندان‌پزشک نرفته‌اید',
    w1: 'لثه‌تان خون می‌آید یا متورم و قرمز است',
    w2: 'زخم یا لکه‌ای در دهانتان بیش از ۲ هفته مانده است',
    w3: 'لثه یا صورتتان همراه با چرک یا تب متورم شده است',
    many: { is: 1, fa: 'بیشتر عادت‌های این بخش جای بهتر شدن دارد' },
    den: 'دندان مصنوعی کامل دارید',
    pain: 'در دهانتان درد داشته‌اید یا غذا خوردن سخت بوده است',
    imp: { is: 1, fa: 'مشکلات دهان روی زندگی روزمرهٔ شما اثر گذاشته است' }
  },
  tips: {
    swell: { area: 'wrn', kind: 'safe', top: 1, src: ['nhsAbs'], about: 'تورم لثه یا صورت همراه با چرک یا تب', tip: 'تورم همراه با چرک یا تب را هرچه زودتر، و اگر می‌شود همین امروز، به دندان‌پزشک نشان دهید. اگر نفس کشیدن، بلعیدن یا باز کردن دهان سخت شد یا تورم به چشم رسید، فوراً به اورژانس بروید.', step: 'تورم لثه یا صورت را هرچه زودتر، و اگر می‌شود همین امروز، به دندان‌پزشک نشان دهید؛ با سختی نفس یا بلع، فوراً اورژانس.' },
    sore: { area: 'wrn', kind: 'safe', src: ['nhsCan'], about: 'زخم یا لکهٔ دهانی بیش از ۲ هفته', tip: 'زخم یا لکهٔ سفید یا قرمزی را که بیش از ۲ هفته مانده، همین هفته به دندان‌پزشک یا پزشک نشان دهید؛ منتظر درد نمانید.', step: 'زخم یا لکهٔ دهان را که بیش از ۲ هفته مانده، همین هفته به دندان‌پزشک یا پزشک نشان دهید.' },
    gum: { area: 'wrn', kind: 'doctor', src: ['whooh', 'nhsGum'], about: 'خونریزی یا تورم لثه', tip: 'خونریزی یا تورم لثه می‌تواند نشانهٔ بیماری لثه باشد و در مراحل اولیه با جرم‌گیری و مراقبت قابل درمان است؛ به دندان‌پزشک مراجعه کنید و مسواک زدن را قطع نکنید.', step: 'برای خونریزی یا تورم لثه به دندان‌پزشک مراجعه کنید.' },
    see: { area: 'imp', kind: 'doctor', src: ['ohip', 'whooh'], about: 'اثر مشکلات دهان بر زندگی روزمره', tip: 'برای معاینه و برنامهٔ درمان نزد دندان‌پزشک بروید و این گزارش را همراه ببرید.', step: 'برای مشکلات دهان و دندان نزد دندان‌پزشک بروید و گزارش این ارزیابی را همراه ببرید.' },
    early: { area: 'imp', kind: 'doctor', noPlan: 1, src: ['whooh'], tip: 'درد یا مشکل در جویدن را به تعویق نیندازید؛ درمان در مراحل اولیه ساده‌تر و ارزان‌تر است.' },
    cost: { area: 'imp', kind: 'habit', noPlan: 1, src: ['whooh'], tip: 'اگر دسترسی یا هزینه مانع است، از مرکز جامع سلامت یا درمانگاه دانشکدهٔ دندان‌پزشکی بپرسید.' },
    visit: { area: 'hab', kind: 'doctor', src: ['nhsCheck', 'whooh'], about: 'بیش از یک سال بدون معاینهٔ دندان', tip: 'حتی بدون درد، سالی یک بار (یا طبق نظر دندان‌پزشک) معاینه شوید.', step: 'یک نوبت معاینهٔ دندان‌پزشکی بگیرید، حتی اگر درد ندارید.' },
    habDoc: { area: 'hab', kind: 'doctor', noPlan: 1, src: ['nhsCheck', 'nhsClean'], tip: 'در نوبت بعدی دندان‌پزشکی دربارهٔ همین عادت‌ها بپرسید تا روش درست را روی دندان‌های خودتان نشان دهد.' },
    brush: { area: 'hab', kind: 'habit', topic: 'brush', src: ['whooh', 'nhsClean'], about: 'مسواک کمتر از روزی دو بار', tip: 'دو بار در روز، هر بار حدود دو دقیقه، با خمیردندان فلورایددار مسواک بزنید؛ یکی از آن‌ها پیش از خواب باشد.', step: 'هر شب پیش از خواب، حدود دو دقیقه مسواک بزنید و یک نوبت دیگر هم در روز داشته باشید.' },
    fluor: { area: 'hab', kind: 'habit', topic: 'fluoride', src: ['whooh', 'nhsClean'], about: 'خمیردندان بدون فلوراید', tip: 'خمیردندانی با فلوراید ۱۰۰۰ تا ۱۵۰۰ ppm انتخاب کنید (برای بزرگسالان، دست‌کم ۱۳۵۰ بهتر است) و پس از مسواک دهان را با آب نشویید تا فلوراید بماند.', step: 'روی بستهٔ خمیردندان دنبال فلوراید ۱۰۰۰ تا ۱۵۰۰ ppm بگردید.' },
    floss: { area: 'hab', kind: 'habit', topic: 'floss', src: ['nhsGum', 'nhsClean'], about: 'تمیز نکردن روزانهٔ بین دندان‌ها', tip: 'روزی یک بار بین دندان‌ها را با نخ یا مسواک بین‌دندانی تمیز کنید؛ بهتر است پیش از مسواک باشد.', step: 'روزی یک بار، پیش از مسواک، بین دندان‌ها را نخ بکشید.' },
    sugar: { area: 'hab', kind: 'habit', topic: 'sugar', src: ['whosug', 'whooh'], about: 'خوراکی یا نوشیدنی شیرین بین وعده‌ها', tip: 'قند آزاد (چای شیرین، نوشابه، شیرینی) را کم کنید و آب را نوشیدنی اصلی کنید.', step: 'یکی از خوراکی‌ها یا نوشیدنی‌های شیرین بین وعده‌ها را با آب یا میوهٔ تازه عوض کنید.' },
    tobacco: { area: 'hab', kind: 'habit', topic: 'tobacco', src: ['whooh', 'nhsGum'], about: 'مصرف تنباکو', tip: 'تنباکو و قلیان را کنار بگذارید؛ از پزشک یا مرکز بهداشت برای ترک کمک بگیرید.', step: 'تنباکو و قلیان را کنار بگذارید؛ از پزشک یا مرکز بهداشت برای ترک کمک بگیرید.' },
    denture: { area: 'hab', kind: 'habit', topic: 'brush', src: ['nhsDen'], about: 'مراقبت از دندان مصنوعی', tip: 'صبح و شب دندان مصنوعی را با مایع ملایم (نه خمیردندان) بشویید و لثه و زبان را هم مسواک بزنید. شب‌ها آن را بیرون بیاورید، مگر دندان‌پزشک چیز دیگری گفته باشد.', step: 'صبح و شب دندان مصنوعی، لثه و زبان را تمیز کنید و شب‌ها دندان مصنوعی را بیرون بیاورید.' }
  },
  pick: function (a) {
    var o = [], v = a.v, bad = function (id) { return v(id) > 0; };
    if (bad('w3')) o.push(['swell', 'w3']);
    if (bad('w2')) o.push(['sore', 'w2']);
    if (bad('w1')) o.push(['gum', 'w1']);
    if (a.st('imp') !== 'ok') {
      o.push(['see', 'imp']);
      if (v('o3') >= 3 || v('o4') >= 3 || v('o8') >= 3) o.push(['early', 'pain']);
      if (bad('h6')) o.push(['cost', 'h6']);
    }
    if (bad('h6')) o.push(['visit', 'h6']);
    else if (a.st('hab') === 'ref') o.push(['habDoc', 'many']);
    if (bad('h5')) o.push(['tobacco', 'h5']);
    if (a.shift) { if (bad('h1') || bad('h2') || bad('h3')) o.push(['denture', 'den']); } // no natural teeth: denture care instead of brush, fluoride and floss
    else {
      if (bad('h1')) o.push(['brush', 'h1']);
      if (bad('h2')) o.push(['fluor', 'h2']);
      if (bad('h3')) o.push(['floss', 'h3']);
    }
    if (bad('h4')) o.push(['sugar', 'h4']);
    return o;
  }
};
