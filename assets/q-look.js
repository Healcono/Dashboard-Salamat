/*
 * The look of the question pages (tools/*.html). Loaded after art.js, tool-art.js and the drawings in q-art/<assessment>.js.
 * It only dresses what qView()/resultView() have already drawn:
 *  - a drawing for the question, answers shaped by their kind, a short header;
 *  - a branch that grows one leaf per question answered, whatever the answer was;
 *  - a picture of a section's result, only where that section is an instrument with its own published cut-off;
 *  - one leaf per area at the end.
 * Question texts, their order, answer options, values, scoring, warnings and fonts are not touched.
 */
(function () {
  'use strict';
  var TOOL = document.currentScript && document.currentScript.dataset.tool;
  var ART = window.HC_ART && window.HC_ART[TOOL];
  if (!ART || typeof window.render !== 'function') return;

  /* Which way an ordered answer list runs: 1 = from least to most, -1 = from most to least. Lists left out are not ordered. */
  var SCALE = {
    activity: { w1m: 1, w2m: 1, t1m: 1, r1m: 1, r2m: 1, sd: 1 },
    nutrition: { n1: -1, n2: -1, n3: -1, n5: 1, n6: 1, n7: 1, n8: 1, n9: 1 },
    sleep: { a1: 1, a2: 1, a3: 1, a4: 1, a5: 1, a6: 1, a7: 1, a8: 1, d1: 1, d2: 1, h1: 1, h4: 1 },
    mind: { p: 1, g: 1, w: -1 },
    oral: { o: 1 },
    lifestyle: { mod: 1, vig: 1, str: 1, bal: 1, walk: 1, fv: 1, sug: 1, legume: -1, fish: -1, procf: 1, salt: 1, sh: 1, sq: -1, sreg: -1, tq: 1, tsh: 1, m1: 1, m2: 1, m3: 1, m4: 1, m5: 1, sit: 1, scr: 1, af: 1, aq: 1, ab: 1 },
    reproductive: { v: 1, e: 1, i: 1, p: 1 },
    ageing: { walk: 1, see: 1, hear: 1, low: 1, int: 1, lone: 1, mod: -1, str: -1, sle: 1, meds: 1, meff: 1 }
  };
  /* Sections that are a complete instrument on their own: section -> area of the result, with its cut-off. */
  var SECTION = { sleep: { ais: { area: 'ins', cut: 6, src: { fa: 'مقیاس بی‌خوابی آتن (AIS)', en: 'Athens Insomnia Scale (AIS)', ar: 'مقياس أثينا للأرق (AIS)' } } } };

  var W = {
    fa: { more: 'اندازهٔ متن، زبان و زمینه', done: 'این بخش تمام شد', low: 'کمتر از {n}', high: '{n} و بالاتر', note: 'این نتیجه بر پایهٔ {s} است؛ برای غربالگری است، نه تشخیص، و جای مشاوره با پزشک را نمی‌گیرد. نتیجهٔ کامل و راهکارها در پایان می‌آید.', go: 'ادامه: {s}', tree: 'تصویر نتیجهٔ شما', strong: 'نقطهٔ قوت', first: 'گام بعدی', tick: 'همهٔ بخش‌ها خوب است؛ همین‌طور ادامه دهید.' },
    en: { more: 'Text size, language and theme', done: 'This section is complete', low: 'Below {n}', high: '{n} or above', note: 'This result is based on the {s}. It is a screening result, not a diagnosis, and does not replace a doctor. The full result and advice come at the end.', go: 'Continue: {s}', tree: 'Your result in a picture', strong: 'Strength', first: 'Next step', tick: 'Every area looks good; keep going.' },
    ar: { more: 'حجم النص واللغة والمظهر', done: 'اكتمل هذا القسم', low: 'أقل من {n}', high: '{n} فأكثر', note: 'تستند هذه النتيجة إلى {s}؛ وهي للفحص الأولي وليست تشخيصًا ولا تغني عن استشارة الطبيب. تظهر النتيجة الكاملة والنصائح في النهاية.', go: 'متابعة: {s}', tree: 'نتيجتك في صورة', strong: 'نقطة قوة', first: 'الخطوة التالية', tick: 'كل الأقسام جيدة؛ واصل هكذا.' }
  };
  /* Closing sentence of each result: its real basis, and that it does not replace a doctor. "A good picture" is said only
     where the whole result comes from published instruments; `mix` and `guide` say plainly what the rest rests on. */
  var BASIS = {
    activity: ['tool', 'پرسشنامهٔ جهانی فعالیت بدنی GPAQ سازمان جهانی بهداشت', 'the WHO Global Physical Activity Questionnaire (GPAQ)', 'الاستبيان العالمي للنشاط البدني GPAQ لمنظمة الصحة العالمية'],
    mind: ['tool', 'پرسشنامه‌های بین‌المللی PHQ-9، GAD-7 و WHO-5', 'the international questionnaires PHQ-9, GAD-7 and WHO-5', 'الاستبيانات الدولية PHQ-9 وGAD-7 وWHO-5'],
    diabetes: ['tool', 'پرسشنامهٔ فنلاندی FINDRISC (Lindström و Tuomilehto، ۲۰۰۳)', 'the Finnish FINDRISC questionnaire (Lindström & Tuomilehto, 2003)', 'الاستبيان الفنلندي FINDRISC ‏(Lindström وTuomilehto، ٢٠٠٣)'],
    reproductive: ['tool', 'مقیاس‌های اعتبارسنجی‌شدهٔ فارسی (کاظمی و همکاران ۱۳۹۸؛ قلاوندی و همکاران ۱۴۰۱)', 'validated Persian scales (Kazemi et al. 2019; Ghalavandi et al. 2022)', 'مقاييس فارسية محكّمة (Kazemi وآخرون ٢٠١٩؛ Ghalavandi وآخرون ٢٠٢٢)'],
    sleep: ['mix', 'مقیاس بی‌خوابی آتن (AIS) برای بی‌خوابی، و توصیه‌های انجمن‌های علمی خواب برای بخش‌های دیگر', 'the Athens Insomnia Scale (AIS) for insomnia, and sleep societies’ recommendations for the other parts', 'مقياس أثينا للأرق (AIS) للأرق، وتوصيات جمعيات طب النوم للأقسام الأخرى'],
    oral: ['mix', 'پرسشنامهٔ OHIP-14 برای اثر دهان بر زندگی، و توصیه‌های سازمان جهانی بهداشت برای عادت‌ها و نشانه‌ها', 'the OHIP-14 questionnaire for the impact on daily life, and WHO recommendations for habits and signs', 'استبيان OHIP-14 لأثر الفم في الحياة، وتوصيات منظمة الصحة العالمية للعادات والعلامات'],
    ageing: ['mix', 'غربالگری ICOPE سازمان جهانی بهداشت و پرسش‌های STEADI مرکز کنترل بیماری‌های آمریکا، همراه با چند پرسش تکمیلی', 'the WHO ICOPE screening and the US CDC STEADI questions, with a few added questions', 'فحص ICOPE لمنظمة الصحة العالمية وأسئلة STEADI لمراكز مكافحة الأمراض الأمريكية، مع بعض الأسئلة التكميلية'],
    lifestyle: ['mix', 'توصیه‌های سازمان جهانی بهداشت و پرسشنامه‌های WHO-5 و AUDIT-C', 'WHO recommendations and the WHO-5 and AUDIT-C questionnaires', 'توصيات منظمة الصحة العالمية واستبياني WHO-5 وAUDIT-C'],
    nutrition: ['guide', 'توصیه‌های «رژیم غذایی سالم» سازمان جهانی بهداشت', 'the WHO “Healthy diet” recommendations', 'توصيات منظمة الصحة العالمية بشأن «النظام الغذائي الصحي»'],
    bp: ['guide', 'راهنمای انجمن اروپایی فشار خون (ESH ۲۰۲۳) و توصیه‌های سازمان جهانی بهداشت', 'the European Society of Hypertension guideline (ESH 2023) and WHO recommendations', 'إرشادات الجمعية الأوروبية لارتفاع ضغط الدم (ESH 2023) وتوصيات منظمة الصحة العالمية']
  };
  function closing() {
    var b = BASIS[TOOL], good = b[0] === 'tool';
    if (S.lang === 'en') return 'This assessment is based on ' + b[2] + (good ? ' and gives you a good picture of where you stand' : ' and can guide your next step') + ', but it is not a medical diagnosis and does not replace a doctor. Please share the result with a doctor or health professional.';
    if (S.lang === 'ar') return 'أُعدّ هذا التقييم استنادًا إلى ' + b[3] + (good ? ' ويعطيك صورة جيدة عن وضعك' : ' ويمكن أن يرشدك إلى الخطوة التالية') + '، لكنه ليس تشخيصًا طبيًا ولا يغني عن استشارة الطبيب. شارك النتيجة مع طبيب أو مختص صحي.';
    return 'این ارزیابی بر پایهٔ ' + b[1] + ' تهیه شده' + (good ? ' و تصویر خوبی از وضعیت شما می‌دهد' : ' و می‌تواند راهنمای گام بعدی شما باشد') + '، ولی تشخیص پزشکی نیست و جای مشاوره با پزشک را نمی‌گیرد. نتیجه را با پزشک یا کارشناس سلامت در میان بگذارید.';
  }

  var w = function (k, o) { return (W[S.lang] || W.fa)[k].replace(/\{(\w)\}/g, function (_, x) { return o[x]; }); };

  var css = document.createElement('style');
  css.textContent = [
    /* short header while answering */
    '[data-hc=q] header.top{flex-wrap:nowrap;padding-block:10px 8px;border-bottom-width:2px}[data-hc=q] .emb{width:42px;height:34px}[data-hc=q] .bn{font-size:1.02rem}[data-hc=q] .bs{display:none}',
    '[data-hc=q] .tools{flex-wrap:nowrap}[data-hc=q] .tools .seg{display:none}[data-hc=q].hc-open header.top,[data-hc=q].hc-open .tools{flex-wrap:wrap}[data-hc=q].hc-open .tools .seg{display:inline-flex}',
    '.hc-more{display:none;width:40px;height:40px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--accent);font-weight:700;font-size:.95rem;cursor:pointer;padding:0}[data-hc=q] .hc-more{display:block}',
    /* the growing branch */
    '.hc-vine{display:block;width:100%;height:auto;overflow:visible}[dir=rtl] .hc-vine{transform:scaleX(-1)}.hc-vine .new{animation:hcgrow .5s ease-out both;transform-box:fill-box}@keyframes hcgrow{from{transform:scale(0)}to{transform:scale(1)}}',
    '.hc-bar{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}',
    /* question card */
    '.hc-card{padding:0!important;overflow:hidden;border-radius:24px!important;border-color:transparent!important;box-shadow:0 1px 2px rgba(30,30,60,.06),0 10px 30px rgba(30,30,60,.07)}.hc-card>.in{padding:18px 20px 22px}',
    '.hc-pic{display:block;width:100%;height:auto;background:' + ART.s + '}:root[data-theme=dark] .hc-pic{filter:brightness(.86)}',
    '[data-hc=q] #app>.row.between:last-child,[data-hc=q] #app .stack>.row.between:last-child{position:sticky;bottom:0;z-index:2;padding-block:10px calc(10px + env(safe-area-inset-bottom,0px));background:var(--bg)}',
    '[data-hc=q] #app .row.between .btn{padding-block:6px;min-height:50px}.hc-card .opts:not(.two):not(.days) .opt{min-height:54px;padding-block:8px}',
    '.hc-end{display:flex;gap:12px;align-items:flex-start;padding:18px 20px;border-radius:20px;background:var(--accent-soft);line-height:1.9}.hc-end .ico{margin-top:.35em;color:var(--accent)}.hc-end p{margin:0}',
    '.hc-card h2#qh{font-size:1.32rem;line-height:1.75;margin:10px 0 0!important}.hc-card h2#qh:focus{outline:none}.hc-src{margin:16px 0 0!important;font-size:.72rem;opacity:.85}',
    '.hc-card .opts{gap:9px;margin-top:16px}.hc-card .opt{border-width:1.5px;border-radius:16px;background:var(--surface);transition:background .15s,border-color .15s}.hc-card .opt:hover{border-color:var(--accent)}.hc-card .opt.on{background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--accent)}.hc-card .opt span{flex:1}',
    '.hc-lv{flex:none;width:44px;height:26px}.hc-lv rect{fill:var(--line)}.hc-lv .f{fill:var(--accent)}',
    '.hc-card .opts.two{display:grid;grid-template-columns:1fr 1fr}.opts.two .opt{flex-direction:column;justify-content:center;text-align:center;min-height:92px;gap:8px;font-weight:700}.opts.two .opt span{flex:none}',
    '.hc-card .opts.days{display:grid;grid-template-columns:repeat(4,1fr)}.opts.days .opt{position:relative;justify-content:center;text-align:center;min-height:68px;padding:8px 2px;font-weight:700}.opts.days .opt input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}.opts.days .opt.on{background:var(--accent);color:var(--on-accent)}.opts.days .opt:focus-within{outline:3px solid var(--gold);outline-offset:2px}',
    '.hc-card .opts.duo{display:grid;grid-template-columns:1fr 1fr}.opts.duo .opt{gap:8px;padding-inline:10px;line-height:1.5}.opts.duo .opt input{width:20px;height:20px}',
    '.hc-card .field{max-width:none!important;display:grid;grid-template-columns:auto 1fr;gap:6px 14px;align-items:center;padding:14px 18px;border-radius:18px;background:var(--accent-soft)}.hc-card .field input{order:-1;width:150px;max-width:42vw;font-size:2rem;font-weight:700;text-align:center;padding:6px 4px;border-radius:14px;min-width:0}.hc-card .field label{font-weight:700;margin:0}.hc-card .field .hint{grid-column:1/-1}.hc-card .field .hint:empty{display:none}',
    /* section result and the closing picture */
    '.hc-sec{text-align:center}.hc-sec .art{width:84px;height:84px}.hc-sec h2{font-size:1.32rem;margin:2px 0 0!important}.hc-sec h2:focus{outline:none}.hc-gauge{width:min(100%,330px);height:auto;margin:4px auto 0;display:block}.hc-gauge text{fill:var(--ink);font-weight:700}.hc-gauge .m{fill:var(--muted);font-weight:400}.hc-sec .btn{margin-top:14px}',
    '.hc-tree{display:grid;grid-template-columns:1fr 62px 8px 62px 1fr;align-items:center;margin:14px 0 4px}.hc-tree b{font-size:.92rem;line-height:1.5}.hc-tree small{display:block;font-weight:400;color:var(--muted);font-size:.78rem}.hc-tree .r{text-align:end}.hc-tree>svg{width:62px;height:58px;display:block}.hc-tree .stem{align-self:stretch;background:#8A9A6B;min-height:74px}.hc-tree .stem.top{border-radius:9px 9px 0 0}',
    '.hc-tree .flip{transform:scaleX(-1)}.hc-tree .good{color:var(--good)}.hc-tree .warn{color:var(--gold)}.hc-tree .bad{color:var(--bad)}.hc-first{margin:10px 0 0;padding:12px 16px;border-radius:16px;background:var(--accent-soft)}',
    '@media(min-width:600px){.hc-pic{height:190px}.hc-vine{height:52px}}',
    '@media(prefers-reduced-motion:reduce){.hc-vine .new{animation:none}}'
  ].join('');
  document.head.appendChild(css);

  var root = document.documentElement, home = document.querySelector('.tools a'), more = document.createElement('button');
  more.type = 'button'; more.className = 'hc-more'; more.textContent = 'Aa'; more.setAttribute('aria-expanded', 'false');
  more.onclick = function () { more.setAttribute('aria-expanded', String(root.classList.toggle('hc-open'))); };
  if (home) home.insertAdjacentElement('afterend', more);

  var el = function (html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; };
  function after(name, fn) {
    var orig = window[name];
    if (typeof orig !== 'function') return;
    window[name] = function () {
      var r = orig.apply(this, arguments);
      try { fn(document.getElementById('app')); } catch (e) { if (window.HC_DEBUG) throw e; /* the look must never break the tool */ }
      return r;
    };
  }

  /* One leaf per question. `done` counts answered questions only; the colour never depends on an answer. */
  function vine(done, total, fresh) {
    var X = 640, end = X - 54, step = (end - 14) / total, k = Math.min(1, Math.max(.44, step / 30)), o = '';
    var yAt = function (x) { return 34 + 7 * Math.sin(x / 62); };
    var path = function (to) { var d = 'M4 ' + yAt(4).toFixed(1); for (var x = 12; x <= to; x += 8) d += 'L' + x + ' ' + yAt(x).toFixed(1); return d; };
    var line = function (to, col) { return '<path d="' + path(to) + '" fill="none" stroke="' + col + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'; };
    o += line(end + 14, 'var(--line)') + (done ? line(14 + step * done, 'var(--accent)') : '');
    for (var i = 0; i < total; i++) {
      var lx = 14 + step * (i + .5), up = i % 2 ? 1 : -1, on = i < done;
      o += '<g transform="translate(' + lx.toFixed(1) + ' ' + yAt(lx).toFixed(1) + ') rotate(' + (up < 0 ? -52 : 52) + ') scale(' + k.toFixed(2) + ')">' + (on ? '<path class="' + (fresh && i === done - 1 ? 'new' : '') + '" style="transform-origin:0 50%" d="M0 0C6 -14 24 -15 36 0C24 13 8 12 0 0Z" fill="var(--accent)" opacity="' + (i % 2 ? .62 : .9) + '"/>' : '<circle cx="9" r="4.5" fill="var(--line)"/>') + '</g>';
    }
    var full = done >= total, leaf = 'M53 74C38 66 29.5 56 29.5 44C29.5 34.5 36.5 28 44 28C50 28 53 33 53 40Z';
    o += '<g transform="translate(' + (end - 22) + ' -21)" fill="' + (full ? 'var(--accent)' : 'var(--line)') + '"><path d="' + leaf + '" opacity=".75"/><path d="' + leaf + '" transform="matrix(-1 0 0 1 108 0)"/></g>';
    return '<svg class="hc-vine" viewBox="0 0 ' + X + ' 66" aria-hidden="true">' + o + '</svg>';
  }

  function levels(i, n, dir) {
    var lv = dir > 0 ? i : n - 1 - i, o = '', g = Math.min(8, 38 / (n - 1));
    for (var j = 0; j < n - 1; j++) { var h = 8 + 16 * (j + 1) / (n - 1); o += '<rect class="' + (j < lv ? 'f' : '') + '" x="' + (j * g + 2).toFixed(1) + '" y="' + (25 - h).toFixed(1) + '" width="' + (g - 2).toFixed(1) + '" height="' + h.toFixed(1) + '" rx="2"/>'; }
    return '<svg class="hc-lv" viewBox="0 0 44 26" aria-hidden="true">' + o + '</svg>';
  }

  var pending = null, lastQi = 0, lastDone = 0;
  /* The questions being asked, however the tool keeps them: all of them, then without the ones an answer has made unnecessary. */
  var asked = function () {
    if (typeof activeQs === 'function') return activeQs(S.mode);
    if (typeof Q !== 'undefined' && Array.isArray(Q)) return Q;
    return typeof QS === 'function' ? QS() : QS;
  };
  var list = function () { return asked().filter(function (q) { return typeof hid !== 'function' || !hid(q); }); };
  var current = function () { return asked()[S.qi]; };

  /* Tells the dashboard around this page when questions are being answered, so that it can step aside. */
  var asking = null;
  function view(name) {
    root.dataset.hc = name;
    var on = name === 'q';
    if (on === asking || window.parent === window) return;
    asking = on;
    window.parent.postMessage({ src: 'healcono-dash', type: 'asking', tool: TOOL, on: on }, location.origin && location.origin !== 'null' ? location.origin : '*');
  }

  after('qView', function (app) {
    view('q'); more.title = w('more'); more.setAttribute('aria-label', w('more'));
    var q = current(), all = list();
    if (pending) return sectionView(app);
    var card = app.querySelector('.card'), bar = app.querySelector('.walk') || app.querySelector('.progress');
    var done = all.indexOf(q), holder = document.createElement('div');
    /* the original progress bar stays for screen readers; the branch is its picture */
    holder.innerHTML = vine(done, all.length, done > lastDone); lastDone = done;
    bar.classList.add('hc-bar'); bar.parentNode.insertBefore(holder.firstChild, bar);

    var inner = document.createElement('div'); inner.className = 'in';
    while (card.firstChild) inner.appendChild(card.firstChild);
    card.appendChild(inner); card.classList.add('hc-card');
    var pics = window.HC_QART || {}, pic = pics[q.id];
    if (pic && pic.charAt(0) === '@') pic = pics[pic.slice(1)];
    if (pic) card.insertBefore(el('<svg class="hc-pic" viewBox="0 0 800 340" aria-hidden="true">' + pic + '</svg>'), inner);

    var opts = inner.querySelector('.opts'), src = typeof fromTxt === 'function' && fromTxt(q);
    if (src) [].forEach.call(inner.querySelectorAll('p.hint'), function (p) { if (p.textContent === src) { p.classList.add('hc-src'); inner.appendChild(p); } });
    if (!opts) return fit(app);
    var o = q.o || q.opts || [], map = SCALE[TOOL] || {}, dir = map[q.id] || map[q.id.charAt(0)] || 0;
    if (o.length === 8 && o.every(function (x, i) { return x.v === i; })) opts.classList.add('days');
    else if (o.length === 2) opts.classList.add('two');
    else if (o.length === 8) opts.classList.add('duo');
    else if (dir) {
      var n = o.filter(function (x) { return x.v !== -1; }).length;
      [].forEach.call(opts.children, function (l, i) { if (o[i].v !== -1) l.insertAdjacentHTML('beforeend', levels(i, n, dir)); });
    }
    fit(app);
  });

  /* On a small screen the picture gives way, so that every answer can be seen without scrolling wherever possible. */
  function fit(app) {
    var pic = app.querySelector('.hc-pic'), next = document.getElementById('nextBtn'), last = app.querySelector('.opts .opt:last-child, .field');
    if (!pic || !next || !last) return;
    pic.style.height = '';
    var bar = next.parentNode.offsetHeight, top = last.getBoundingClientRect().bottom + window.pageYOffset, over = top + bar + 6 - window.innerHeight, h = pic.getBoundingClientRect().height;
    if (over > 0) pic.style.height = Math.max(76, h - over) + 'px';
  }

  /* Result of a finished section, drawn from the tool's own compute(). */
  function sectionView(app) {
    var def = SECTION[TOOL][pending], R = compute(), d = R.D[def.area], max = DOMS[def.area].max, ok = d.score < def.cut;
    var at = function (v, r) { var a = Math.PI * (1 - v / max); return (S.lang === 'en' ? 150 + r * Math.cos(a) : 150 - r * Math.cos(a)).toFixed(1) + ' ' + (140 - r * Math.sin(a)).toFixed(1); };
    var arc = function (a, b, col) { return '<path d="M' + at(a, 112) + 'A112 112 0 0 ' + (S.lang === 'en' ? 1 : 0) + ' ' + at(b, 112) + '" fill="none" stroke="' + col + '" stroke-width="22"/>'; };
    var tip = at(d.score, 112).split(' '), mark = at(def.cut, 142).split(' ');
    app.innerHTML = vine(list().indexOf(current()), list().length, false) +
      '<section class="card hc-card hc-sec"><div class="in">' + window.hcArt(TOOL) + '<p class="hint" style="margin:0">' + w('done') + '</p><h2 id="qh" tabindex="-1">' + esc(L(DOMS[def.area].n)) + '</h2>' +
      '<svg class="hc-gauge" viewBox="0 0 300 168" role="img" aria-label="' + esc(fmt(d.score) + ' / ' + fmt(max)) + '">' + arc(0, def.cut - .15, 'var(--good-soft)') + arc(def.cut + .15, max, 'var(--warn-soft)') +
      '<circle cx="' + tip[0] + '" cy="' + tip[1] + '" r="16" fill="var(--accent)" stroke="var(--surface)" stroke-width="5"/>' +
      '<text x="150" y="122" text-anchor="middle" font-size="46">' + fmt(d.score) + '</text><text class="m" x="150" y="148" text-anchor="middle" font-size="15">' + (S.lang === 'en' ? 'out of ' : S.lang === 'ar' ? 'من ' : 'از ') + fmt(max) + '</text>' +
      '<text class="m" x="' + mark[0] + '" y="' + mark[1] + '" text-anchor="middle" font-size="15">' + fmt(def.cut) + '</text></svg>' +
      '<div class="verdict v-' + (ok ? 'good' : 'warn') + '">' + ic(ok ? 'ok' : 'alert') + esc(L(UI.st[d.st])) + '</div>' +
      '<p style="margin:12px 0 0"><b>' + w('low', { n: fmt(def.cut) }) + ':</b> ' + esc(L(UI.st.ok)) + ' &nbsp;·&nbsp; <b>' + w('high', { n: fmt(def.cut) }) + ':</b> ' + esc(L(UI.st.att)) + '</p>' +
      '<p class="hint" style="margin:8px 0 0">' + w('note', { s: def.src[S.lang] }) + '</p><button type="button" class="btn fwd" id="hcGo">' + w('go', { s: esc(L(SECN[current().sec])) }) + ic('arrow') + '</button></div></section>';
    document.getElementById('hcGo').onclick = function () { pending = null; go('q'); };
  }

  window.addEventListener('resize', function () { if (root.dataset.hc === 'q') fit(document.getElementById('app')); });

  var go0 = window.go;
  window.go = function (step) {
    var defs = SECTION[TOOL], from = defs && asked()[lastQi];
    pending = defs && step === 'q' && S.qi > lastQi && defs[from.sec] && from.sec !== current().sec ? from.sec : null;
    lastQi = step === 'q' ? S.qi : 0;
    root.classList.remove('hc-open');
    return go0.apply(this, arguments);
  };

  after('introView', function () { view('intro'); lastDone = 0; });

  after('resultView', function (app) {
    view('result');
    var foot = app.querySelector('#pdfBtn').closest('.card') || app.querySelector('details');
    foot.insertAdjacentElement('beforebegin', el('<div class="hc-end" role="note">' + ic('info') + '<p>' + esc(closing()) + '</p></div>'));
    var R = window.__R, doms = app.querySelector('.doms');
    if (!R || !R.D || !doms || typeof DOMS === 'undefined' || !UI.st || !R.order || !REC[Object.keys(R.D)[0]]) return;
    var ks = Object.keys(R.D).filter(function (k) { return R.D[k].st !== 'na'; }), out = '';
    var leaf = function (k, flip) {
      var st = R.D[k].st, c = { ok: 'good', att: 'warn', ref: 'bad' }[st];
      return '<svg viewBox="0 0 62 58" class="' + c + (flip ? ' flip' : '') + '" aria-hidden="true"><path d="M62 50C40 56 8 48 2 6C34 2 58 18 62 50Z" fill="currentColor"/><path d="M62 50C48 34 34 24 20 17" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/></svg>';
    };
    var name = function (k, r) { return '<b class="' + (r ? 'r' : '') + '">' + esc(L(DOMS[k].n)) + '<small>' + ic(R.D[k].st === 'ok' ? 'ok' : 'alert') + ' ' + (R.D[k].st === 'ok' ? w('strong') : esc(L(UI.st[R.D[k].st]))) + '</small></b>'; };
    var rtl = root.dir === 'rtl';
    for (var i = 0; i < ks.length; i += 2) out += name(ks[i], true) + leaf(ks[i], rtl) + '<i class="stem' + (i ? '' : ' top') + '"></i>' + (ks[i + 1] ? leaf(ks[i + 1], !rtl) + name(ks[i + 1]) : '<i></i><i></i>');
    var step = R.order[0], tip = step && REC[step] && L(REC[step].imp)[0];
    var box = el('<section class="card hc-card"><div class="in"><h2 style="margin:0">' + w('tree') + '</h2><div class="hc-tree">' + out + '</div><p class="hc-first">' + (tip ? '<b>' + w('first') + ':</b> ' + esc(tip) : w('tick')) + '</p></div></section>');
    doms.closest('.card').insertAdjacentElement('beforebegin', box);
  });

  window.render();
})();
