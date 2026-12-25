/* Personal advice of the mental health assessment. Fields: see sleep.js. Persian only, as the app shows now.
 * Reasons speak of scores and general feelings; the answer about thoughts of death is never repeated, here or in «برنامهٔ من». */
(window.HC_ADVICE = window.HC_ADVICE || {}).mind = {
  personal: true,
  src: {
    phq9: { n: 'PHQ-9 2001', t: 'Kroenke K, Spitzer RL, Williams JBW. The PHQ-9. J Gen Intern Med 2001;16(9):606–613.', u: 'https://doi.org/10.1046/j.1525-1497.2001.016009606.x' },
    gad7: { n: 'GAD-7 2006', t: 'Spitzer RL, et al. The GAD-7. Arch Intern Med 2006;166(10):1092–1097.', u: 'https://doi.org/10.1001/archinte.166.10.1092' },
    who5: { n: 'WHO-5 review 2015', t: 'Topp CW, et al. The WHO-5 Well-Being Index: a systematic review. Psychother Psychosom 2015;84(3):167–176.', u: 'https://doi.org/10.1159/000376585' },
    dep: { n: 'WHO Depression', t: 'WHO. Depression: fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/depression' },
    anx: { n: 'WHO Anxiety', t: 'WHO. Anxiety disorders: fact sheet.', u: 'https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders' },
    nhsAnx: { n: 'NHS Anxiety self-help', t: 'NHS. Generalised anxiety disorder: self-help.', u: 'https://www.nhs.uk/conditions/generalised-anxiety-disorder/self-help' },
    nhsWorry: { n: 'NHS Every Mind Matters', t: 'NHS. Every Mind Matters: anxiety.', u: 'https://www.nhs.uk/every-mind-matters/mental-health-issues/anxiety/' },
    nhsBreath: { n: 'NHS Breathing', t: 'NHS. Breathing exercises for stress.', u: 'https://nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress' },
    five: { n: 'NHS Five steps', t: 'NHS. Five steps to mental wellbeing.', u: 'https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/five-steps-to-mental-wellbeing' }
  },
  why: {
    you: { is: 1, fa: 'حال شما مهم است' },
    sev: { is: 1, fa: 'نمرهٔ شما در محدودهٔ شدید است' },
    dep: { is: 1, fa: 'نمرهٔ افسردگی شما ۱۰ یا بیشتر است' },
    mild: { is: 1, fa: 'نمرهٔ افسردگی شما در محدودهٔ خفیف است' },
    hard: 'این مشکلات کارهایتان را خیلی دشوار کرده است',
    care: 'همین حالا برای افسردگی یا اضطراب درمان می‌شوید',
    joy: 'از کارها کمتر لذت می‌برید',
    sleep: 'خوابتان به هم خورده است',
    tired: 'خسته یا بی‌انرژی بوده‌اید',
    eat: 'اشتهایتان به هم خورده است',
    low: 'غمگین بوده‌اید یا از خودتان ناراضی بوده‌اید',
    anx: { is: 1, fa: 'نمرهٔ اضطراب شما ۱۰ یا بیشتر است' },
    anxMild: { is: 1, fa: 'نمرهٔ اضطراب شما در محدودهٔ خفیف است' },
    tense: 'عصبی یا بی‌قرار بوده‌اید یا آرام شدن برایتان سخت بوده است',
    worry: 'نگرانی‌هایتان زیاد بوده یا نتوانسته‌اید آن‌ها را متوقف کنید',
    wel: { is: 1, fa: 'نمرهٔ بهزیستی شما پایین است' },
    calm: 'کمتر احساس آرامش داشته‌اید',
    active: 'کمتر احساس سرزندگی داشته‌اید',
    dull: 'زندگی روزانه‌تان کمتر برایتان جالب بوده است'
  },
  tips: {
    today: { area: 'dep', kind: 'safe', src: ['dep'], about: 'پاسخ‌های شما', tip: 'شما تنها نیستید و کمک وجود دارد. همین امروز با یک نفر مورد اعتماد (فرزند، دوست، پزشک) حرف بزنید. اگر احساس خطر فوری می‌کنید با اورژانس ۱۱۵ یا اورژانس اجتماعی ۱۲۳ تماس بگیرید.', step: 'همین امروز با یک نفر مورد اعتماد یا پزشک حرف بزنید. اگر احساس خطر می‌کنید، با ۱۱۵ یا اورژانس اجتماعی ۱۲۳ تماس بگیرید.' },
    sevDep: { area: 'dep', kind: 'doctor', src: ['phq9', 'dep'], about: 'نتیجهٔ این ارزیابی', tip: 'در همین روزها برای ارزیابی نزد روان‌پزشک یا روان‌شناس بالینی بروید؛ افسردگی قابل درمان است.', step: 'در همین روزها با روان‌پزشک یا روان‌شناس بالینی صحبت کنید.' },
    sevAnx: { area: 'anx', kind: 'doctor', src: ['gad7', 'anx'], about: 'نتیجهٔ این ارزیابی', tip: 'در همین روزها برای ارزیابی نزد روان‌پزشک یا روان‌شناس بالینی بروید؛ اضطراب قابل درمان است.', step: 'در همین روزها با روان‌پزشک یا روان‌شناس بالینی صحبت کنید.' },
    depDoc: { area: 'dep', kind: 'doctor', src: ['phq9', 'dep'], about: 'نتیجهٔ این ارزیابی', tip: 'با روان‌شناس یا پزشک دربارهٔ حال خود صحبت کنید؛ افسردگی با روان‌درمانی (مثل درمان شناختی-رفتاری) و در صورت نیاز دارو قابل درمان است.', step: 'با روان‌شناس یا پزشک دربارهٔ حال خود صحبت کنید.' },
    anxDoc: { area: 'anx', kind: 'doctor', src: ['gad7', 'anx'], about: 'نتیجهٔ این ارزیابی', tip: 'با روان‌شناس یا پزشک صحبت کنید؛ اضطراب با روان‌درمانی و در صورت لزوم دارو بهتر می‌شود.', step: 'با روان‌شناس یا پزشک دربارهٔ حال خود صحبت کنید.' },
    therapist: { area: 'dep', kind: 'doctor', src: ['dep'], about: 'نتیجهٔ این ارزیابی', tip: 'این نتیجه را به درمانگرتان نشان دهید و درمان یا دارو را خودسرانه تغییر ندهید.', step: 'نتیجهٔ این ارزیابی را به درمانگرتان نشان دهید و درمان را خودسرانه تغییر ندهید.' },
    therapistA: { area: 'anx', kind: 'doctor', src: ['anx'], about: 'نتیجهٔ این ارزیابی', tip: 'نتیجهٔ بخش اضطراب را به درمانگرتان نشان دهید و درمان یا دارو را خودسرانه تغییر ندهید.', step: 'نتیجهٔ این ارزیابی را به درمانگرتان نشان دهید و درمان را خودسرانه تغییر ندهید.' },
    depWatch: { area: 'dep', kind: 'habit', noPlan: 1, src: ['phq9', 'dep'], tip: 'دو هفتهٔ دیگر این ارزیابی را تکرار کنید؛ اگر حالتان بهتر نشد یا بدتر شد، با روان‌شناس یا پزشک صحبت کنید.' },
    anxWatch: { area: 'anx', kind: 'habit', noPlan: 1, src: ['gad7', 'anx'], tip: 'دو هفتهٔ دیگر این ارزیابی را تکرار کنید؛ اگر نگرانی یا تنش ادامه داشت، با روان‌شناس یا پزشک صحبت کنید.' },
    small: { area: 'dep', kind: 'habit', topic: 'joy', src: ['dep'], about: 'نتیجهٔ این ارزیابی', tip: 'هر روز یک یا دو کار کوچک و لذت‌بخش یا معنادار (قدم زدن، دیدن دوست، کار دستی) را حتی بدون میل انجام دهید؛ این روش «فعال‌سازی رفتاری» نام دارد.', step: 'هر روز یک کار کوچک و لذت‌بخش یا معنادار انجام دهید، حتی اگر میلش را ندارید.' },
    talk: { area: 'dep', kind: 'habit', topic: 'talk', src: ['dep'], about: 'نتیجهٔ این ارزیابی', tip: 'با کسی که به او اعتماد دارید دربارهٔ حالتان حرف بزنید و ارتباط با خانواده و دوستان را نگه دارید.', step: 'این هفته با یک نفر که به او اعتماد دارید گپ بزنید.' },
    rhythm: { area: 'dep', kind: 'habit', topic: 'regular', src: ['dep'], about: 'نتیجهٔ این ارزیابی', tip: 'تا جای ممکن در ساعت‌های ثابت بخوابید و بیدار شوید.', step: 'تا جای ممکن در ساعت‌های ثابت بخوابید و بیدار شوید.' },
    meals: { area: 'dep', kind: 'habit', topic: 'meals', src: ['dep'], about: 'نتیجهٔ این ارزیابی', tip: 'وعده‌های غذا را در ساعت‌های منظم بخورید، حتی اگر کم باشد.', step: 'وعده‌های غذا را در ساعت‌های منظم بخورید.' },
    walk: { area: 'dep', kind: 'habit', topic: 'move', src: ['dep'], about: 'نتیجهٔ این ارزیابی', tip: 'منظم حرکت کنید؛ یک پیاده‌روی کوتاه هم به بهتر شدن حال کمک می‌کند.', step: 'بیشتر روزها یک پیاده‌روی کوتاه داشته باشید.' },
    clear: { area: 'dep', kind: 'habit', noPlan: 1, src: ['dep'], tip: 'از الکل و مواد دوری کنید؛ می‌توانند خلق را بدتر کنند.' },
    breathe: { area: 'anx', kind: 'habit', topic: 'breathe', src: ['nhsBreath', 'anx'], about: 'نتیجهٔ این ارزیابی', tip: 'تنفس آهسته را تمرین کنید: از بینی آرام نفس بکشید و تا ۵ بشمارید، بعد از دهان آرام بیرون بدهید و باز تا ۵ بشمارید؛ دست‌کم ۵ دقیقه، هر روز.', step: 'روزی ۵ دقیقه تنفس آهسته تمرین کنید: دم با شمارش تا ۵، بازدم با شمارش تا ۵.' },
    worry: { area: 'anx', kind: 'habit', topic: 'worry', src: ['nhsWorry'], about: 'نتیجهٔ این ارزیابی', tip: 'هر روز یک «زمان نگرانی» ثابت و کوتاه بگذارید: نگرانی‌ها را بنویسید و رسیدگی به آن‌ها را به همان وقت بسپارید.', step: 'هر روز یک زمان کوتاه و ثابت برای نوشتن نگرانی‌ها بگذارید.' },
    coffee: { area: 'anx', kind: 'habit', noPlan: 1, src: ['nhsAnx'], tip: 'اگر قهوه، چای، نوشابهٔ کولا یا نوشیدنی انرژی‌زا زیاد می‌نوشید، کمترش کنید؛ کافئین می‌تواند خواب را به هم بزند و مهار اضطراب را سخت‌تر کند.' },
    calmMove: { area: 'anx', kind: 'habit', topic: 'move', src: ['anx', 'nhsAnx'], about: 'نتیجهٔ این ارزیابی', tip: 'منظم حرکت کنید، حتی یک پیاده‌روی کوتاه؛ خواب و غذای منظم هم به کم شدن اضطراب کمک می‌کند.', step: 'بیشتر روزها یک پیاده‌روی کوتاه داشته باشید.' },
    welDoc: { area: 'wel', kind: 'doctor', noPlan: 1, src: ['who5'], tip: 'نمرهٔ پایین بهزیستی دلیل خوبی برای گفت‌وگو با روان‌شناس یا پزشک است؛ به‌تنهایی تشخیص نیست.' },
    welWatch: { area: 'wel', kind: 'habit', noPlan: 1, src: ['who5'], tip: 'با کارهای سادهٔ زیر شروع کنید و دو هفتهٔ دیگر دوباره بسنجید؛ اگر نمره پایین ماند، با متخصص صحبت کنید.' },
    connect: { area: 'wel', kind: 'habit', topic: 'talk', src: ['five'], about: 'نتیجهٔ این ارزیابی', tip: 'هر روز برای ارتباط وقت بگذارید: گفت‌وگوی رودررو یا تلفنی با یک دوست یا عضو خانواده.', step: 'این هفته با یک دوست یا عضو خانواده رودررو یا تلفنی گپ بزنید.' },
    now: { area: 'wel', kind: 'habit', topic: 'breathe', src: ['five'], about: 'نتیجهٔ این ارزیابی', tip: 'چند دقیقه در روز به همین لحظه توجه کنید: نفس، بدن و صداهای دور و بر، بدون قضاوت.', step: 'روزی چند دقیقه به نفس، بدن و صداهای دور و برتان توجه کنید.' },
    bodyMove: { area: 'wel', kind: 'habit', topic: 'move', src: ['five'], about: 'نتیجهٔ این ارزیابی', tip: 'هر روز کمی حرکت کنید؛ پیاده‌روی کافی است و لازم نیست ورزش طولانی باشد.', step: 'بیشتر روزها یک پیاده‌روی کوتاه داشته باشید.' },
    learn: { area: 'wel', kind: 'habit', topic: 'joy', src: ['five'], about: 'نتیجهٔ این ارزیابی', tip: 'یک کار تازه یا مورد علاقه را شروع کنید: یک مهارت، یک سرگرمی یا کمک به کسی.', step: 'این هفته برای یک سرگرمی یا کار مورد علاقه وقت بگذارید.' }
  },
  pick: function (a) {
    var o = [], v = a.v, R = a.R, dep = a.st('dep'), anx = a.st('anx'), wel = a.st('wel'), has = function () { return [].some.call(arguments, function (q) { return v(q) >= 2; }); };
    if (v('p9') > 0) o.push(['today', 'you']);
    if (R.phq >= 20) o.push(['sevDep', 'sev']);
    if (a.shift && dep !== 'ok') o.push(['therapist', 'care']);
    else if (R.phq < 20 && dep === 'ref') o.push(['depDoc', 'dep']);
    else if (v('p9') > 0 && dep !== 'ref' && !a.shift) o.push(['depDoc', 'you']);
    else if (dep === 'att' && v('pf') >= 2) o.push(['depDoc', 'hard']);
    else if (dep === 'att') o.push(['depWatch', 'mild']);
    if (R.gad >= 15) o.push(['sevAnx', 'sev']);
    if (a.shift && anx !== 'ok') o.push(['therapistA', 'care']);
    else if (R.gad < 15 && anx === 'ref') o.push(['anxDoc', 'anx']);
    else if (anx === 'att') o.push(['anxWatch', 'anxMild']);
    if (dep !== 'ok') {
      var D = dep === 'ref' ? 'dep' : 'mild';
      o.push(['small', v('p1') > 0 ? 'joy' : D]);
      if (has('p2', 'p6')) o.push(['talk', 'low']);
      if (has('p3')) o.push(['rhythm', 'sleep']);
      if (has('p5')) o.push(['meals', 'eat']);
      o.push(['walk', has('p4') ? 'tired' : D], ['clear', D]);
    }
    if (anx !== 'ok') {
      var A = anx === 'ref' ? 'anx' : 'anxMild';
      o.push(['breathe', has('g1', 'g4', 'g5') ? 'tense' : A]);
      if (has('g2', 'g3')) o.push(['worry', 'worry']);
      o.push(['coffee', A]);
      if (dep === 'ok') o.push(['calmMove', A]);
    }
    if (wel !== 'ok') {
      var low = function (q) { return v(q) <= 2; };
      o.push([wel === 'ref' ? 'welDoc' : 'welWatch', 'wel'], ['connect', 'wel']);
      if (low('w2') && anx === 'ok') o.push(['now', 'calm']);
      if (low('w3') && dep === 'ok' && anx === 'ok') o.push(['bodyMove', 'active']);
      if (low('w5') && dep === 'ok') o.push(['learn', 'dull']);
    }
    return o;
  }
};
