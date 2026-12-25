/*
 * Personal advice inside an assessment. Loaded after assets/advice/<assessment>.js and before q-look.js.
 * The tool still scores and warns exactly as before; only the fixed list under each area is replaced by the advice that
 * the person's own answers call for, each with its reason and its sources. Nothing is sent anywhere.
 * window.HC_TIPS holds the names of the chosen advice for «برنامهٔ من» (bridge.js passes them on; never the answers).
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
  var lang = function () { return W[S.lang] ? S.lang : 'fa'; };

  function pick() {
    var q = {}; QS.forEach(function (x) { q[x.id] = x; });
    var R = compute();
    return A.pick({
      v: function (id) { return val(q[id]); }, i: function (id) { return S.ans[id]; },
      st: function (k) { return R.D[k].st; }, age: Number(S.age), shift: !!S.dxMem, R: R
    });
  }
  function because(ids) {
    var w = W[lang()], l = lang(), is = [], said = [];
    ids.forEach(function (id) { var x = A.why[id]; (x.is ? is : said).push(x[l]); });
    if (l === 'ar') return is.length ? 'لأن ' + is.join(w.and) : 'لأنك ذكرت: ' + said.join('، ');
    return w.because + is.concat(said.length ? w.said + said.join(w.and) : []).join(w.and);
  }

  /* advice by area; safety first, then the doctor, then habits */
  var chosen = [];
  function byArea() {
    var o = {};
    chosen.forEach(function (c, n) { var t = A.tips[c[0]]; (o[t.area] = o[t.area] || []).push({ t: t, why: because(c.slice(1)), n: n }); });
    Object.keys(o).forEach(function (k) { o[k].sort(function (x, y) { return ORDER[x.t.kind] - ORDER[y.t.kind] || x.n - y.n; }); });
    return o;
  }
  Object.keys(A.src || {}).forEach(function (k) { if (!SRC[k]) SRC[k] = A.src[k]; });

  /* the tool's own drawing, PDF and text report read REC; give them this person's list */
  function fill(areas, withWhy) {
    Object.keys(areas).forEach(function (k) {
      var list = areas[k].map(function (x) { return withWhy ? x.why + ': ' + x.t.tip[lang()] : x.t.tip[lang()]; });
      REC[k].imp = { fa: list, en: list, ar: list };
      REC[k].src = areas[k].reduce(function (s, x) { return s.concat(x.t.src); }, []).filter(function (x, i, l) { return l.indexOf(x) === i; });
    });
  }

  if (A.personal) {
    var css = document.createElement('style');
    css.textContent = '.hc-tip{list-style:none;margin:0;padding:12px 0;border-top:1px solid var(--line)}.hc-tip:first-child{border-top:0;padding-top:4px}.hc-tip .why{display:block;color:var(--muted);font-size:.86rem;line-height:1.8}.hc-tip .do{display:block;font-weight:600;line-height:1.95}.hc-tip .from{display:block;font-size:.72rem;line-height:1.7;margin-top:2px;color:var(--muted)}.hc-tip .from a{color:inherit}.rec ul.hc-tips{padding:0;margin:0}';
    document.head.appendChild(css);
    var orig = window.resultView;
    window.resultView = function () {
      chosen = pick();
      window.HC_TIPS = chosen.map(function (c) { return c[0]; });
      var areas = byArea(), w = W[lang()];
      fill(areas, false);
      var r = orig.apply(this, arguments), R = window.__R;
      var html = function (list) {
        return list.map(function (x) {
          return '<li class="hc-tip"><span class="why">' + esc(x.why) + ':</span><span class="do">' + esc(x.t.tip[lang()]) + '</span><span class="from">' + w.src + ': ' +
            x.t.src.map(function (s) { return '<a href="' + SRC[s].u + '" target="_blank" rel="noopener noreferrer" dir="ltr">' + esc(A.src[s].n) + '</a>'; }).join(' · ') + '</span></li>';
        }).join('');
      };
      var arts = document.querySelectorAll('#app article.rec');
      R.order.forEach(function (k, i) {
        var ul = arts[i].querySelector('ul'), src = arts[i].querySelector('.src');
        ul.className = 'hc-tips'; ul.innerHTML = html(areas[k] || []); if (src) src.remove();
      });
      // an area that is good overall can still hold one answer worth a word
      var extra = Object.keys(areas).filter(function (k) { return R.order.indexOf(k) < 0; });
      if (extra.length) {
        var box = document.createElement('section'); box.className = 'card';
        box.innerHTML = '<h2>' + w.small + '</h2>' + extra.map(function (k) { return '<article class="rec"><h3>' + ic(DOMS[k].i) + esc(L(DOMS[k].n)) + '</h3><p class="hint" style="margin:0">' + w.though + '</p><ul class="hc-tips">' + html(areas[k]) + '</ul></article>'; }).join('');
        var last = arts.length ? arts[arts.length - 1].closest('.card') : document.querySelector('#app .doms').closest('.card');
        last.insertAdjacentElement('afterend', box);
      }
      // a safety point always stands at the top too, where the tool has not already put it there
      var safe = chosen.filter(function (c) { return A.tips[c[0]].kind === 'safe'; })[0];
      if (safe && !document.querySelector('#app .notice[role=alert]')) {
        var n = document.createElement('div'); n.className = 'notice'; n.style.borderColor = 'var(--bad)'; n.setAttribute('role', 'alert');
        n.innerHTML = ic('alert') + '<span><b>' + esc(L(UI.urgT)) + ':</b> ' + esc(A.tips[safe[0]].tip[lang()]) + '</span>';
        document.querySelector('#app .card').insertAdjacentElement('afterend', n);
      }
      return r;
    };
    // PDF and text report: the same list with its reasons, including the extra tips of good areas
    var full = function (fn) {
      return function () {
        chosen = pick(); var areas = byArea(), R = Object.assign({}, compute());
        fill(areas, true);
        R.order = R.order.concat(Object.keys(areas).filter(function (k) { return R.order.indexOf(k) < 0; }));
        var keep = window.__R; window.__R = R;
        var done = function () { window.__R = keep; fill(areas, false); };
        var out = fn.apply(this, arguments);
        if (out && out.then) return out.then(function (x) { done(); return x; }, function (e) { done(); throw e; });
        done(); return out;
      };
    };
    window.buildPdf = full(window.buildPdf);
    window.reportText = full(window.reportText);
  } else {
    var orig2 = window.resultView;
    window.resultView = function () { window.HC_TIPS = pick().map(function (c) { return c[0]; }); return orig2.apply(this, arguments); };
  }
})();
