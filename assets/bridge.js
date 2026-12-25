/*
 * Bridge between each assessment tool (tools/*.html) and the dashboard (index.html).
 *
 * - When a tool shows its result, a short summary (level + one-line headline) is sent
 *   to the dashboard with postMessage, with the names of the advice given (window.HC_TIPS)
 *   for «برنامهٔ من». Individual answers are never sent or stored.
 *   The dashboard stores the summary only if the user agreed to it.
 * - The tool's "back to home" link returns to the dashboard instead of loading it
 *   inside the frame.
 * - Light and dark: inside the dashboard a tool always has the dashboard's look, and
 *   choosing light or dark in the tool changes the dashboard too.
 * Opened on its own (not inside the dashboard), a tool works exactly as before.
 */
(function () {
  'use strict';
  var TOOL = document.currentScript && document.currentScript.dataset.tool;
  var inFrame = window.parent && window.parent !== window;
  if (!TOOL || !inFrame) return;

  function send(msg) {
    msg.src = 'healcono-dash';
    msg.tool = TOOL;
    try { window.parent.postMessage(msg, location.origin && location.origin !== 'null' ? location.origin : '*'); } catch (e) { /* ignore */ }
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[aria-label="بازگشت به صفحه اصلی"]');
    if (a) { e.preventDefault(); send({ type: 'home' }); }
  }, true);

  // `theme` and render() belong to the tool's own script
  function follow(dark) {
    var t = dark ? 'dark' : 'light';
    if (theme !== t) { theme = t; render(); }
  }
  try { follow(window.parent.document.body.classList.contains('dark')); } catch (e) { send({ type: 'theme?' }); }
  window.addEventListener('message', function (e) {
    if (e.source === window.parent && e.data && e.data.src === 'healcono-dash' && e.data.type === 'theme') follow(e.data.dark);
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-act="theme"]')) send({ type: 'theme', dark: theme === 'dark' });
  });

  function line(n) {
    try { return String(reportText()).split('\n')[n] || ''; } catch (e) { return ''; }
  }
  var faNum = function (n) { return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); };

  // level: 'ok' (good), 'att' (needs attention), 'ref' (talk to a professional), 'info' (no health status)
  function summarize() {
    var c;
    switch (TOOL) {
      case 'lifestyle':
        c = compute(S);
        var serious = (c.flags || []).some(function (f) { return f === 'mental' || f === 'alcHigh' || f === 'alcPreg'; });
        return {
          level: serious ? 'ref' : (c.vc === 'v-good' ? 'ok' : 'att'),
          headline: L(UI[c.vk]) + ' · ' + faNum(Math.round(c.overall)) + '٪'
        };
      case 'diabetes':
        c = compute(S);
        return {
          level: (c.cat >= 3 || c.sym) ? 'ref' : (c.cat === 2 ? 'att' : 'ok'),
          headline: 'امتیاز FINDRISC: ' + faNum(c.score) + ' از ۲۶ · ' + L(UI.cats[c.cat])
        };
      case 'reproductive':
        return { level: 'info', headline: [line(1), line(2).replace(/^- /, '')].filter(Boolean).join(' · ') };
      default: // shared scaffold: activity, nutrition, sleep, mind, bp, oral, ageing
        c = compute();
        var fl = c.fl || {};
        return {
          level: (c.R > 0 || fl.life || fl.sev) ? 'ref' : (c.A > 0 ? 'att' : 'ok'),
          headline: line(1)
        };
    }
  }

  var last = '';
  function report() {
    try {
      var s = summarize();
      if (!s || !s.headline) return;
      var tips = (window.HC_TIPS || []).slice(0, 30), key = s.level + '|' + s.headline + '|' + tips;
      if (key === last) return;
      last = key;
      send({ type: 'result', level: s.level, headline: s.headline.slice(0, 220), tips: tips });
    } catch (e) { /* a summary must never break the tool */ }
  }

  if (typeof window.resultView === 'function') {
    var orig = window.resultView;
    window.resultView = function () {
      var r = orig.apply(this, arguments);
      setTimeout(report, 0);
      return r;
    };
  }
})();
