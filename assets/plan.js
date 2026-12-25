/*
 * «برنامهٔ من» on the home page: from the advice names saved with each result to one short plan for the week.
 * 1. Everything about safety and seeing a doctor comes first and is never left out, however many there are.
 * 2. Then at most three habits: one from each assessment in turn, those that need more attention first; a shared topic comes once.
 * 3. Where two assessments could pull in different directions, the more careful one is shown.
 */
(function (root) {
  'use strict';
  function buildPlan(results) {
    var A = root.HC_ADVICE || {}, WEIGHT = { ref: 0, att: 1, info: 2, ok: 3 }, all = [], notes = {};
    Object.keys(results).forEach(function (tool) {
      var r = results[tool], a = A[tool];
      if (!a || !Array.isArray(r.tips)) return;
      r.tips.forEach(function (id, n) {
        var t = Object.prototype.hasOwnProperty.call(a.tips, id) && a.tips[id];
        if (!t) return;
        if (t.kind === 'note') { notes[id] = true; return; }
        all.push({ tool: tool, id: id, kind: t.kind, topic: t.topic || tool + ':' + id, step: t.step, about: t.about, n: n, w: WEIGHT[r.level], src: t.src.map(function (s) { return a.src[s]; }) });
      });
    });
    var has = function (tool, id) { return all.some(function (x) { return x.tool === tool && x.id === id; }); };
    var first = all.filter(function (x) { return x.kind === 'safe'; }).concat(all.filter(function (x) { return x.kind === 'doctor'; }));
    var habits = all.filter(function (x) { return x.kind === 'habit'; }), EXERCISE = { move: 1, strength: 1 };

    // very high blood pressure or warning signs: the doctor before any new exercise
    var wait = notes.noExercise && habits.some(function (x) { return EXERCISE[x.topic]; });
    if (notes.noExercise) habits = habits.filter(function (x) { return !EXERCISE[x.topic]; });
    // insomnia: "stay in bed less, wake at a fixed time" is the treatment, so the hours goal stays in the sleep result only
    if (has('sleep', 'cbti')) habits = habits.filter(function (x) { return !(x.tool === 'sleep' && /^dur/.test(x.id)); });

    var tools = habits.map(function (x) { return x.tool; }).filter(function (t, i, l) { return l.indexOf(t) === i; });
    tools.sort(function (x, y) { return WEIGHT[results[x].level] - WEIGHT[results[y].level]; });
    var steps = [], seen = {};
    for (var round = 0; round < 12 && steps.length < 3; round++) tools.forEach(function (t) {
      if (steps.length >= 3) return;
      var next = habits.filter(function (x) { return x.tool === t && !seen[x.topic] && steps.indexOf(x) < 0; })[0];
      if (!next) return;
      seen[next.topic] = true;
      if (EXERCISE[next.topic] && notes.care) next.care = 'پیش از افزایش شدت با پزشک صحبت کنید.';
      steps.push(next);
    });
    return { first: first, steps: steps, wait: wait ? 'تا وقتی پزشک فشار خونتان را بررسی نکرده، ورزش تازه یا سنگینی شروع نکنید.' : '' };
  }
  root.hcPlan = buildPlan;
})(typeof window === 'undefined' ? globalThis : window);
