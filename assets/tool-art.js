/*
 * Puts the assessment's picture (assets/art.js) on its own pages (tools/*.html):
 * a picture band beside the first page's title, and a small picture that moves along the progress bar.
 * Texts, questions, scoring, fonts and the PDF report are not touched.
 */
(function () {
  'use strict';
  var TOOL = document.currentScript && document.currentScript.dataset.tool;
  if (!TOOL || !window.hcArt || !window.HC_ART[TOOL]) return;

  var css = document.createElement('style');
  css.textContent =
    '.pic-band{display:grid;grid-template-columns:minmax(0,1fr) 210px;gap:8px 24px;align-items:center;padding:22px 26px;border-radius:24px;background:var(--accent-soft)}' +
    '.pic-band h1{margin:0 0 6px}.pic-band .lead{margin:0;color:var(--ink)}.pic-band .art{width:210px;height:210px;justify-self:center}' +
    '.walk{position:relative;padding-block:16px}' +
    '.walk .art{position:absolute;top:50%;width:40px;height:40px;padding:4px;margin:-20px 0 0;box-sizing:border-box;border-radius:50%;background:var(--accent-soft);border:2px solid var(--accent)}' +
    '@media(max-width:600px){.pic-band{grid-template-columns:1fr;padding:14px 18px 18px;border-radius:20px}.pic-band .art{width:148px;height:148px;grid-row:1}' +
    '.tools{gap:6px}.tools .seg button{padding-inline:9px;min-width:40px}}';
  document.head.appendChild(css);

  function after(name, fn) {
    var orig = window[name];
    if (typeof orig !== 'function') return;
    window[name] = function () {
      var r = orig.apply(this, arguments);
      try { fn(document.getElementById('app')); } catch (e) { /* a picture must never break the tool */ }
      return r;
    };
  }

  after('introView', function (app) {
    var h1 = app.querySelector('h1'), lead = app.querySelector('.lead');
    if (!h1 || !lead) return;
    var band = document.createElement('div'), text = document.createElement('div');
    band.className = 'pic-band';
    h1.parentNode.insertBefore(band, h1);
    text.appendChild(h1); text.appendChild(lead);
    band.appendChild(text);
    band.insertAdjacentHTML('beforeend', window.hcArt(TOOL));
  });

  after('qView', function (app) {
    var bar = app.querySelector('.progress'), fill = bar && bar.querySelector('i');
    if (!fill) return;
    var walk = document.createElement('div');
    walk.className = 'walk';
    bar.parentNode.insertBefore(walk, bar);
    walk.appendChild(bar);
    walk.insertAdjacentHTML('beforeend', window.hcArt(TOOL));
    var pct = Math.min(100, parseFloat(fill.style.width) || 0);
    walk.lastChild.style.insetInlineStart = 'calc(' + pct + '% - ' + (pct * 0.4) + 'px)';
  });

  if (typeof window.render === 'function') window.render();
})();
