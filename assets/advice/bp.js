/* Advice of the blood-pressure assessment for «برنامهٔ من». The assessment's own page is unchanged for now. Fields: see sleep.js */
(window.HC_ADVICE = window.HC_ADVICE || {}).bp = {
  src: {
    whoht: { n: 'WHO Hypertension', t: 'WHO. Hypertension: fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/hypertension' },
    esh: { n: 'ESH 2023', t: 'Mancia G, et al. 2023 ESH Guidelines for the management of arterial hypertension. J Hypertens 2023;41(12):1874–2071.', u: 'https://doi.org/10.1097/HJH.0000000000003480' },
    whogl: { n: 'WHO 2021', t: 'WHO. Guideline for the pharmacological treatment of hypertension in adults. 2021.', u: 'https://www.who.int/publications-detail-redirect/9789240033986' }
  },
  tips: {
    urgent: { kind: 'safe', src: ['esh', 'whoht'], about: 'فشار ۱۸۰/۱۱۰ یا بیشتر، یا نشانه‌های هشدار', step: 'فشار ۱۸۰/۱۱۰ یا بیشتر، یا نشانه‌های هشدار همراه فشار بالا را همان روز با پزشک یا اورژانس (۱۱۵) در میان بگذارید؛ با درد قفسهٔ سینه، تنگی نفس یا ضعف یک‌طرفه بلافاصله ۱۱۵.' },
    high: { kind: 'doctor', src: ['esh', 'whoht'], about: 'فشار ۱۴۰/۹۰ یا بیشتر', step: 'فشار ۱۴۰/۹۰ یا بیشتر را حتماً به پزشک نشان دهید.' },
    noExercise: { kind: 'note' }, // 160/100 or more, or warning signs: no new exercise before the doctor has seen it
    care: { kind: 'note' }, // high reading, known high blood pressure (a.shift is that check box here), or another long-term condition
    medicine: { kind: 'doctor', src: ['whogl', 'whoht'], about: 'مصرف نامرتب داروی فشار خون', step: 'داروی فشار خون را خودسرانه قطع یا کم و زیاد نکنید؛ اگر عوارض دارد، با پزشک در میان بگذارید.' },
    unknown: { kind: 'doctor', src: ['esh', 'whoht'], about: 'ندانستن عدد فشار خون', step: 'همین هفته فشار خونتان را در مرکز بهداشت یا داروخانه اندازه بگیرید.' },
    salt: { kind: 'habit', topic: 'salt', src: ['whoht'], about: 'نمک یا غذای شور در بیشتر روزها', step: 'نمکدان را از سفره بردارید و ترشی، شور، کنسرو و چیپس را کم کنید.' },
    move: { kind: 'habit', topic: 'move', src: ['whoht'], about: 'فعالیت کمتر از ۱۵۰ دقیقه در هفته', step: 'دست‌کم ۱۵۰ دقیقه فعالیت متوسط در هفته را هدف بگیرید، مثلاً ۳۰ دقیقه در ۵ روز.' },
    tobacco: { kind: 'habit', topic: 'tobacco', src: ['whoht'], about: 'مصرف سیگار، قلیان یا تنباکو', step: 'تنباکو (سیگار و قلیان) را کنار بگذارید.' }
  },
  pick: function (a) {
    var o = [], v = a.v, bp = v('b1');
    if (bp === 4 || v('w1') > 0) o.push(['urgent']);
    if (bp >= 2) o.push(['high'], ['care']);
    if (bp >= 3 || v('w1') > 0) o.push(['noExercise']);
    if (v('r2') > 0 || a.shift) o.push(['care']);
    if (v('t2') === 2) o.push(['medicine']);
    if (bp === -1) o.push(['unknown']);
    if (v('l5') > 0) o.push(['tobacco']);
    if (v('l1') > 0) o.push(['salt']);
    if (v('l4') > 0) o.push(['move']);
    return o;
  }
};
