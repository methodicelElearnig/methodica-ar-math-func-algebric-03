/* ═══════════════════ the scripted learner — methodica-ar-math-func-algebric-03 ═══════════════════
   NOT DEPLOYED. Evaluated INSIDE a booted page (harness.js b.exec(DRIVE)). Written 2026-12-13 for this unit's
   rv2 engine (single, statement, dropdown, dnd, value-input) on the pattern of materials-climate-02's drive.js.

   __ans(n, right)      one submit of question n (engine or embedded): the key, or a wrong answer
   __answer(n, plan)    'R' / 'W' per attempt ('WW' = wrong twice); finishes with a right answer if the plan
                        leaves the question open
   __run(plans)         walk the component by goTo from the current screen to its end, answering every question
                        on each screen (plans[n], default 'R'), then the forward move off the end screen.
                        Returns 'END@n' or 'STOPPED@n' (XAPI_STOP ended the component).
   Synchronous: quizCheck and goTo are.
*/
'use strict';
module.exports = `
(function () {
  var Q = function (n) { return QUESTIONS.find(function (x) { return x.screen === n; }); };
  window.__ans = function (n, right) {
    var q = Q(n), sec = document.getElementById('q' + n);
    if (q.type === 'single') {
      var id = right ? q.correct : q.options.find(function (o) { return o.id !== q.correct; }).id;
      quizSelect(n, sec.querySelector('[data-id="' + id + '"]'));
    } else if (q.type === 'statement') {
      sec.querySelectorAll('.stmt-row').forEach(function (r, i) {
        var want = String(q.statements[i].correct);
        var pills = Array.prototype.slice.call(r.querySelectorAll('.stmt-pill'));
        quizStatementPick(n, i, pills.find(function (p) { return right ? p.dataset.val === want : p.dataset.val !== want; }));
      });
    } else if (q.type === 'dropdown') {
      sec.querySelectorAll('.dd-select').forEach(function (sel, i) {
        var key = q.blanks[i].correct;
        sel.value = right ? key : Array.prototype.map.call(sel.options, function (o) { return o.value; }).find(function (v) { return v && v !== key; });
      });
      quizDropdownChange(n);
    } else if (q.type === 'value-input') {
      sec.querySelectorAll('.vi-input').forEach(function (inp, i) { inp.value = right ? String(q.correctInputs[i]) : '999'; });
      quizInputChange(n);
    } else if (q.type === 'dnd') {
      q.zones.forEach(function (z, i) {
        var t = right ? z.correct : q.zones[(i + 1) % q.zones.length].correct;
        quizDndPick(n, t); quizDndDrop(n, i);
      });
    }
    if (q.embedIn !== undefined) cmEmbedCheck(n); else quizCheck(n);
  };
  window.__answer = function (n, plan) {
    var st = quizState[n];
    (plan || 'R').split('').forEach(function (ch) { if (!st.done) window.__ans(n, ch === 'R'); });
    if (!st.done) window.__ans(n, true);
  };
  window.__run = function (plans) {
    plans = plans || {};
    var P = window.PART_CONFIG;
    for (var n = Math.max(currentScreen, P.start); n <= P.end; n++) {
      if (n !== currentScreen) goTo(n);
      if (currentScreen !== n) return 'STOPPED@' + currentScreen;
      var q = Q(n);
      if (q && q.embedIn === undefined && document.getElementById('q' + n)) window.__answer(n, plans[n]);
      QUESTIONS.filter(function (x) { return x.embedIn === n; }).forEach(function (x) { window.__answer(x.screen, plans[x.screen]); });
    }
    goTo(P.end + 1);
    return 'END@' + currentScreen;
  };
})();
`;
