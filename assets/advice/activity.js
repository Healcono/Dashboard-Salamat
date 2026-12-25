/* Advice of the activity assessment for «برنامهٔ من». The assessment's own page is unchanged for now. Fields: see sleep.js */
(window.HC_ADVICE = window.HC_ADVICE || {}).activity = {
  src: { bull: { n: 'WHO 2020', t: 'Bull FC, et al. World Health Organization 2020 guidelines on physical activity and sedentary behaviour. Br J Sports Med 2020;54(24):1451–1462.', u: 'https://doi.org/10.1136/bjsports-2020-102955' } },
  tips: {
    care: { kind: 'note' }, // the person has a long-term condition: exercise steps carry the doctor sentence
    move: { kind: 'habit', topic: 'move', src: ['bull'], about: 'فعالیت هوازی کمتر از ۱۵۰ دقیقه در هفته', step: 'از ۱۰ دقیقه پیاده‌روی تند در روز شروع کنید و هر هفته چند دقیقه بیفزایید.' },
    strength: { kind: 'habit', topic: 'strength', src: ['bull'], about: 'تمرین قدرتی کمتر از ۲ روز در هفته', step: 'دو بار در هفته، ۱۰ تا ۱۵ دقیقه تمرین قدرتی ساده انجام دهید، مثل اسکوات روی صندلی.' },
    sit: { kind: 'habit', topic: 'sit', src: ['bull'], about: 'نشستن ۸ ساعت یا بیشتر در روز', step: 'هر ۳۰ تا ۶۰ دقیقه نشستن، چند دقیقه بایستید یا قدم بزنید.' }
  },
  pick: function (a) {
    var o = [];
    if (a.shift) o.push(['care']); // the same check box holds "I have a long-term condition" here
    if (a.st('act') !== 'ok') o.push(['move']);
    if (a.st('str') !== 'ok') o.push(['strength']);
    if (a.st('sit') !== 'ok') o.push(['sit']);
    return o;
  }
};
