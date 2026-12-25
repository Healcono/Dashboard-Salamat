/* Personal advice of the physical activity assessment. Fields: see sleep.js. Persian only, as the app shows now. */
(window.HC_ADVICE = window.HC_ADVICE || {}).activity = {
  personal: true,
  src: {
    bull: { n: 'WHO 2020', t: 'Bull FC, et al. World Health Organization 2020 guidelines on physical activity and sedentary behaviour. Br J Sports Med 2020;54(24):1451–1462.', u: 'https://doi.org/10.1136/bjsports-2020-102955' },
    whopa: { n: 'WHO EMRO', t: 'WHO EMRO. What is the recommended amount of exercise?', u: 'https://www.emro.who.int/health-education/physical-activity/promoting-physical-activity/What-is-the-recommended-amount-of-exerci.html' }
  },
  why: {
    ill: 'بیماری قلبی، تنفسی یا مفصلی دارید یا باردارید',
    none: { is: 1, fa: 'فعالیت هوازی شما خیلی کمتر از حداقل توصیه‌شده است' },
    some: { is: 1, fa: 'فعالیت هوازی شما هنوز به حداقل توصیه‌شده نرسیده است' },
    ride: 'برای رفت‌وآمد هیچ روزی دست‌کم ۱۰ دقیقه پیاده یا با دوچرخه نمی‌روید',
    s0: 'هیچ روزی تمرین قدرتی ندارید',
    s1: 'فقط یک روز در هفته تمرین قدرتی دارید',
    age: { is: 1, fa: 'سن شما ۶۵ سال یا بیشتر است' },
    sit: 'بیشتر روز را نشسته‌اید (۸ ساعت یا بیشتر)'
  },
  tips: {
    care: { kind: 'note' }, // a long-term condition or pregnancy: exercise steps of the plan carry the doctor sentence
    ask: { area: 'act', kind: 'doctor', noPlan: 1, src: ['bull'], tip: 'پیش از افزایش شدت یا مدت فعالیت با پزشک صحبت کنید تا برنامه با وضعیت شما بخواند.' },
    idle: { area: 'act', kind: 'doctor', noPlan: 1, src: ['bull'], tip: 'اگر بیماری مزمن دارید یا مدت‌ها کم‌تحرک بوده‌اید، پیش از افزایش شدت با پزشک صحبت کنید؛ شروع با پیاده‌روی سبک برای بیشتر افراد مناسب است.' },
    move: { area: 'act', kind: 'habit', topic: 'move', src: ['bull'], about: 'فعالیت هوازی کمتر از حداقل توصیه‌شده', tip: 'هر مقدار فعالیت بهتر از هیچ است: از ۱۰ دقیقه پیاده‌روی تند در روز شروع کنید و هر هفته چند دقیقه بیفزایید.', step: 'از ۱۰ دقیقه پیاده‌روی تند در روز شروع کنید و هر هفته چند دقیقه بیفزایید.' },
    goal: { area: 'act', kind: 'habit', noPlan: 1, src: ['bull', 'whopa'], tip: 'هدف بزرگسالان: ۱۵۰ تا ۳۰۰ دقیقه فعالیت متوسط (مثل پیاده‌روی تند) یا ۷۵ تا ۱۵۰ دقیقه فعالیت شدید در هفته، یا ترکیبی از هر دو. کم‌کم به آن نزدیک شوید.' },
    daily: { area: 'act', kind: 'habit', topic: 'move', src: ['bull'], about: 'نداشتن رفت‌وآمد پیاده یا با دوچرخه', tip: 'فعالیت را در زندگی روزمره بگنجانید: یک مسیر کوتاه را به جای وسیلهٔ نقلیه پیاده بروید.', step: 'یک مسیر کوتاه روزانه را به جای وسیلهٔ نقلیه پیاده بروید.' },
    strength: { area: 'str', kind: 'habit', topic: 'strength', src: ['bull', 'whopa'], about: 'تمرین قدرتی کمتر از ۲ روز در هفته', tip: 'دست‌کم ۲ روز در هفته عضلات اصلی بدن (پا، لگن، پشت، شکم، سینه، شانه و بازو) را تمرین دهید: با وزن بدن، کش یا وزنه. می‌توانید با برخاستن چندباره از صندلی و شنا روی دیوار شروع کنید.', step: 'دو روز در هفته تمرین قدرتی ساده انجام دهید، مثل برخاستن چندباره از صندلی.' },
    balance: { area: 'str', kind: 'habit', topic: 'balance', src: ['bull'], about: 'سن ۶۵ سال یا بیشتر', tip: 'دست‌کم ۳ روز در هفته تمرین تعادل را هم کنار تمرین قدرتی بگذارید؛ به پیشگیری از زمین خوردن کمک می‌کند. کنار دیوار یا میز محکم تمرین کنید.', step: 'سه روز در هفته، کنار دیوار یا میز محکم، تمرین تعادل انجام دهید.' },
    sit: { area: 'sit', kind: 'habit', topic: 'sit', src: ['bull'], about: 'نشستن ۸ ساعت یا بیشتر در روز', tip: 'زمان نشستن را کم کنید و جای آن را با حرکت، با هر شدتی، پر کنید: میان کار بلند شوید و قدم بزنید، یا تلفن را ایستاده جواب دهید.', step: 'میان نشستن‌های طولانی بلند شوید و چند قدم راه بروید.' }
  },
  pick: function (a) {
    var o = [], act = a.st('act'), s = a.v('s1');
    if (a.shift) o.push(['care']);
    if (a.shift && (act !== 'ok' || s < 2)) o.push(['ask', 'ill']);
    else if (act === 'ref') o.push(['idle', 'none']);
    if (act === 'ref') o.push(['move', 'none'], ['goal', 'none']);
    if (act === 'att') o.push(['goal', 'some']);
    if (act !== 'ok' && a.v('t1d') === 0) o.push(['daily', 'ride']);
    else if (act === 'att') o.push(['move', 'some']);
    if (s < 2) o.push(['strength', s ? 's1' : 's0']);
    if (a.age >= 65 && s < 3) o.push(['balance', 'age']);
    if (a.st('sit') !== 'ok') o.push(['sit', 'sit']);
    return o;
  }
};
