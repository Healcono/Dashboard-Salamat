/*
 * Personal advice inside an assessment. Loaded after assets/advice/<assessment>.js and before q-look.js.
 * The tool still scores and warns exactly as before; only the fixed list under each area is replaced by the advice that
 * the person's own answers call for, each with its reason and its sources. Nothing is sent anywhere.
 * window.HC_TIPS holds the names of the chosen advice for «برنامهٔ من» (bridge.js passes them on; never the answers).
 * Seven assessments share one scaffold; lifestyle, diabetes and reproductive are fitted by an adapter below.
 */
(function () {
  'use strict';
  var TOOL = document.currentScript && document.currentScript.dataset.tool;
  var A = window.HC_ADVICE && window.HC_ADVICE[TOOL];
  if (!A || typeof window.resultView !== 'function') return;
  var ORDER = { safe: 0, doctor: 1, habit: 2 };
  var W = {
    fa: { said: 'گفتید ', because: 'چون ', and: ' و ', small: 'نکته‌ای برای شما', though: 'این بخش در کل خوب بود؛ فقط همین نکته به پاسخ شما مربوط است.', src: 'منبع' },
    en: { said: 'you said that ', because: 'Because ', and: ' and ', small: 'A tip for you', though: 'This area was good overall; only this tip relates to your answer.', src: 'Source' },
    ar: { said: 'ذكرت أنك ', because: 'لأن', and: ' و', small: 'نصيحة لك', though: 'كان هذا القسم جيداً إجمالاً؛ وهذه النصيحة فقط تخص إجابتك.', src: 'المصدر' }
  };
  var lang = function () { return A.tips[Object.keys(A.tips)[0]].tip && A.tips[Object.keys(A.tips)[0]].tip.en && W[S.lang] ? S.lang : 'fa'; };
  var txt = function (x) { return typeof x === 'string' ? x : x[lang()] || x.fa; };
  var fill = function (s, n) { return n ? s.replace(/\{(\w+)\}/g, function (_, k) { return Number(n[k]).toLocaleString('fa-IR', { useGrouping: false, maximumFractionDigits: 1 }); }) : s; };
  var pdf = false; // true while a report is being made: the reason is then written into the line itself
  var chosen = [];

  /* what differs between the assessments: a.v (value of an answer), the areas the result page lists, their names, and where the tool reads its texts */
  var FIT = {
    scaffold: {
      R: function () { return compute(); },
      ask: function (R) {
        var q = {}; QS.forEach(function (x) { q[x.id] = x; });
        return { v: function (id) { return val(q[id]); }, st: function (k) { return R.D[k].st; }, shift: !!S.dxMem, help: S.who === 'help' };
      },
      measured: function (R, k) { return R.D[k].st !== 'na'; },
      icon: function (k) { return DOMS[k].i; }, name: function (k) { return L(DOMS[k].n); },
      put: function (k, lines, src) { REC[k].imp = { fa: lines, en: lines, ar: lines }; REC[k].src = src; }
    },
    lifestyle: {
      R: function () { return compute(S); },
      ask: function () { return { v: function (id) { return rawVal(id, S.ans); }, ill: !!S.chronic, preg: !!S.preg, male: S.sex === 'm' }; },
      measured: function (R, k) { return R.D[k] !== undefined; },
      icon: function (k) { return k; }, name: function (k) { return L(DIMS[k]); },
      put: function (k, lines, src) { REC[k].imp = { fa: lines, en: lines, ar: lines }; REC[k].src = src; }
    },
    diabetes: {
      R: function () { return compute(S); },
      ask: function () { return { v: function (id) { return rawVal(S.ans, id); } }; },
      areas: ['glu', 'act', 'weight', 'diet', 'bp', 'fam', 'gen']
    },
    reproductive: {
      R: function () { return compute(); },
      ask: function (R) {
        var of = function (sec) { return QS().filter(function (q) { return q.sec === sec; }); };
        return { sec: function (sec) { return of(sec).map(val); }, k: function (q) { return of('k').indexOf(q); } };
      },
      areas: ['k', 'v', 'e', 'i', 'p'],
      icon: function (k) { return k === 'p' ? 'heart' : RECS[k].i; }, name: function (k) { return k === 'p' ? 'غربالگری سرطان دهانهٔ رحم' : RECS[k].n; }
    }
  }, F = FIT[TOOL] || FIT.scaffold;

  function pick() {
    var R = F.R(), a = F.ask(R);
    a.i = function (id) { var x = S.ans[id]; return x === undefined || x === '' ? undefined : Number(x); };
    a.age = Number(S.age); a.R = R;
    chosen = A.pick(a);
    window.HC_TIPS = chosen.map(function (c) { return c[0]; }).filter(function (id) { return !A.tips[id].noPlan; });
  }
  function because(ids) {
    var w = W[lang()], l = lang(), is = [], said = [];
    ids.forEach(function (id) { var x = A.why[id]; (x.is ? is : said).push(txt(x)); });
    if (l === 'ar') return is.length ? 'لأن ' + is.join(w.and) : 'لأنك ذكرت: ' + said.join('، ');
    return w.because + is.concat(said.length ? w.said + said.join(w.and) : []).join(w.and);
  }

  /* advice by area; safety first, then the doctor, then habits */
  function byArea() {
    var o = {};
    chosen.forEach(function (c, n) {
      var t = A.tips[c[0]], nums = typeof c[c.length - 1] === 'object' ? c[c.length - 1] : null;
      if (!t.area) return; // for «برنامهٔ من» only
      (o[t.area] = o[t.area] || []).push({ t: t, text: fill(txt(t.tip), nums), why: because(c.slice(1).filter(function (x) { return typeof x === 'string'; })), n: n });
    });
    Object.keys(o).forEach(function (k) { o[k].sort(function (x, y) { return ORDER[x.t.kind] - ORDER[y.t.kind] || x.n - y.n; }); });
    return o;
  }
  Object.keys(A.src || {}).forEach(function (k) { if (!SRC[k]) SRC[k] = A.src[k]; });
  var linesOf = function (list) { return list.map(function (x) { return pdf ? x.why + ': ' + x.text : x.text; }); };
  var srcOf = function (list) { return list.reduce(function (s, x) { return s.concat(x.t.src); }, []).filter(function (x, i, l) { return l.indexOf(x) === i; }); };
  var put = function (areas) { if (F.put) Object.keys(areas).forEach(function (k) { F.put(k, linesOf(areas[k]), srcOf(areas[k])); }); };
  var html = function (list) {
    return list.map(function (x, i) { // the same reason twice in a row is written once
      return '<li class="hc-tip">' + (i && list[i - 1].why === x.why ? '' : '<span class="why">' + esc(x.why) + ':</span>') + '<span class="do">' + esc(x.text) + '</span><span class="from">' + W[lang()].src + ': ' +
        x.t.src.map(function (s) { return '<a href="' + (A.src[s] || SRC[s]).u + '" target="_blank" rel="noopener noreferrer" dir="ltr">' + esc((A.src[s] || SRC[s]).n) + '</a>'; }).join(' · ') + '</span></li>';
    }).join('');
  };
  var listed = function (areas) { return (F.areas || []).filter(function (k) { return areas[k]; }); };

  if (!A.personal) {
    var orig2 = window.resultView;
    window.resultView = function () { pick(); return orig2.apply(this, arguments); };
    return;
  }

  /* three tools build their list with a function of their own */
  if (TOOL === 'lifestyle') recItems = function (k) { return L(REC[k].imp).slice(); };
  if (TOOL === 'diabetes') window.buildRecs = function () {
    var areas = byArea();
    return listed(areas).map(function (k) { return { k: k, title: k === 'glu' ? 'قند خون' : L(UI.rt[k]), bl: linesOf(areas[k]), src: srcOf(areas[k]) }; });
  };
  if (TOOL === 'reproductive') {
    var papLow = function (R) { return R.low.length ? '<article class="rec warn"><h3>' + ic('alert') + esc(L(UI.lowT)) + '</h3><ul>' + R.low.map(function (q) { return '<li><b>' + esc(q.t) + '</b><br>' + esc(q.tip) + '</li>'; }).join('') + '</ul></article>' : ''; };
    window.recBlocks = function (R) {
      var areas = byArea(), keys = listed(areas);
      keys.forEach(function (k) { (k === 'p' ? PAPREC : RECS[k]).items = linesOf(areas[k]); });
      return {
        focus: R.mod === 'sti' ? keys : R.low,
        html: (R.mod === 'pap' ? papLow(R) : '') + keys.map(function (k) { return '<article class="rec ' + (k === 'p' ? 'good' : 'warn') + '"><h3>' + ic(F.icon(k)) + esc(F.name(k)) + '</h3><ul class="hc-tips">' + html(areas[k]) + '</ul></article>'; }).join('')
      };
    };
  }

  var css = document.createElement('style');
  css.textContent = '.hc-tip{list-style:none;margin:0;padding:12px 0;border-top:1px solid var(--line)}.hc-tip:first-child{border-top:0;padding-top:4px}.hc-tip .why{display:block;color:var(--muted);font-size:.86rem;line-height:1.8}.hc-tip .do{display:block;font-weight:600;line-height:1.95}.hc-tip .from{display:block;font-size:.72rem;line-height:1.7;margin-top:2px;color:var(--muted)}.hc-tip .from a{color:inherit}.rec ul.hc-tips{padding:0;margin:0}';
  document.head.appendChild(css);

  var orig = window.resultView;
  window.resultView = function () {
    pick();
    var areas = byArea(), w = W[lang()];
    put(areas);
    // the one next step on the picture card of q-look.js: safety before everything, then the first advice of the area that needs most
    var all = [].concat.apply([], Object.keys(areas).map(function (k) { return areas[k]; })), kind = function (n) { return all.filter(function (x) { return x.t.kind === n && !x.t.noTop; })[0]; };
    var now = F.R(), top = !F.areas && now.order.length && areas[now.order[0]], next = kind('safe') || (top && (top.filter(function (x) { return !x.t.noPlan; })[0] || top[0])) || kind('doctor');
    window.HC_NEXT = next ? next.text : '';
    var r = orig.apply(this, arguments), R = window.__R || F.R(), order = F.areas ? listed(areas) : R.order;
    var arts = document.querySelectorAll('#app .rec');
    if (TOOL !== 'reproductive') order.forEach(function (k, i) {
      var ul = arts[i].querySelector('ul');
      ul.className = 'hc-tips'; ul.innerHTML = html(areas[k] || []);
      while (ul.nextElementSibling) ul.nextElementSibling.remove(); // the shared source list: each tip now names its own
    });
    // an area that is good overall can still hold one answer worth a word
    var extra = F.areas ? [] : Object.keys(areas).filter(function (k) { return order.indexOf(k) < 0; });
    if (extra.length) {
      var box = document.createElement('section'); box.className = 'card';
      box.innerHTML = '<h2>' + w.small + '</h2>' + extra.map(function (k) {
        var plain = F.measured(R, k) && areas[k].every(function (x) { return x.t.kind === 'habit'; });
        return '<article class="rec"><h3>' + ic(F.icon(k)) + esc(F.name(k)) + '</h3>' + (plain ? '<p class="hint" style="margin:0">' + w.though + '</p>' : '') + '<ul class="hc-tips">' + html(areas[k]) + '</ul></article>';
      }).join('');
      var last = order.length ? arts[order.length - 1].closest('.card') : (document.querySelector('#app .doms, #app .dims')).closest('.card');
      last.insertAdjacentElement('afterend', box);
    }
    // a safety point always stands at the top too, where the tool has not already put it there
    var warned = document.querySelector('#app .notice[role=alert], #app .notice.alert');
    chosen.map(function (c) { return A.tips[c[0]]; }).filter(function (t) { return t.kind === 'safe' && t.area && !t.noTop && (t.top || !warned); }).reverse().forEach(function (t) {
      var n = document.createElement('div'); n.className = 'notice'; n.style.borderColor = 'var(--bad)'; n.setAttribute('role', 'alert');
      n.innerHTML = ic(document.getElementById('i-alert') ? 'alert' : 'info') + '<span><b>' + esc(UI.urgT ? L(UI.urgT) : 'نکتهٔ فوری') + ':</b> ' + esc(txt(t.tip)) + '</span>';
      document.querySelector('#app .card').insertAdjacentElement('afterend', n);
    });
    return r;
  };

  // PDF and text report: the same list with its reasons, including the extra tips of good areas
  var full = function (fn) {
    return function () {
      pick(); pdf = true;
      var areas = byArea(), keep = window.__R, R = Object.assign({}, F.R());
      put(areas);
      if (!F.areas) R.order = R.order.concat(Object.keys(areas).filter(function (k) { return R.order.indexOf(k) < 0; }));
      window.__R = R;
      var done = function () { pdf = false; window.__R = keep; put(areas); };
      var out;
      try { out = fn.apply(this, arguments); } catch (e) { done(); throw e; }
      if (out && out.then) return out.then(function (x) { done(); return x; }, function (e) { done(); throw e; });
      done(); return out;
    };
  };
  window.buildPdf = full(window.buildPdf);
  if (typeof window.reportText === 'function') window.reportText = full(window.reportText);
})();
