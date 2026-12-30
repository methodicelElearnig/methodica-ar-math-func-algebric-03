/* ═══════════════════ the live learner — methodica-ar-math-func-algebric-03 ═══════════════════
   NOT DEPLOYED. A plain browser script for live Kata rounds (kata-rounds/<date>/make-rounds.js embeds it). Unlike
   drive.js (jsdom, goTo), it moves on ONLY through each screen's own forward control, so every real gate of the
   page is in the way exactly as for a learner:
     S1 the station · S3 every card turned · S5 a path card + המשך · S6 the clip's end (fa3VidOpen, what the player's
     ENDED event calls) · S8 every carousel page · S12-S20 the guided picks · S27 the hangman game, played on its own
     keyboard · the scroll screens' embedded questions · the engine questions' צדקתי? / המשך.

     await __live.walk(plans, opts)   plans[n] = 'R' / 'W' per attempt (default 'R'); opts.path 'read' | 'video';
                                      opts.until = stop on that screen before doing it. Returns the screen it ends on.
     __live.ans(n, right)             one submit of question n
     __live.arabic(n) / reverse(n)    typed Arabic-Indic digits / drag and drop filled from the last box to the first
     __live.look()                    what the active screen shows
*/
(function () {
  var L = window.__live = {};
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var Q = function (n) { return QUESTIONS.find(function (x) { return x.screen === n; }); };
  L.ans = function (n, right) {
    var q = Q(n), sec = document.getElementById('q' + n);
    if (q.type === 'single') {
      var id = right ? q.correct : q.options.find(function (o) { return o.id !== q.correct; }).id;
      quizSelect(n, sec.querySelector('[data-id="' + id + '"]'));
    } else if (q.type === 'statement') {
      sec.querySelectorAll('.stmt-row').forEach(function (r, i) {
        var want = String(q.statements[i].correct);
        var pills = Array.prototype.slice.call(r.querySelectorAll('.stmt-pill'));
        var p = pills.find(function (x) { return right ? x.dataset.val === want : x.dataset.val !== want; });
        if (p && !p.classList.contains('correct')) quizStatementPick(n, i, p);
      });
    } else if (q.type === 'dropdown') {
      sec.querySelectorAll('.dd-select').forEach(function (sel, i) {
        var key = q.blanks[i].correct;
        sel.value = right ? key : Array.prototype.map.call(sel.options, function (o) { return o.value; }).find(function (v) { return v && v !== key; });
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      });
      quizDropdownChange(n);
    } else if (q.type === 'value-input') {
      sec.querySelectorAll('.vi-input').forEach(function (inp, i) { inp.value = right ? String(q.correctInputs[i]) : '999'; inp.dispatchEvent(new Event('input', { bubbles: true })); });
      quizInputChange(n);
    } else if (q.type === 'dnd') {
      q.zones.forEach(function (z, i) { var t = right ? z.correct : q.zones[(i + 1) % q.zones.length].correct; quizDndPick(n, t); quizDndDrop(n, i); });
    }
    document.getElementById('q' + n + '-check').click();
  };
  var solve = async function (n, plan) {
    var st = quizState[n];
    var chars = (plan || 'R').split('');
    for (var i = 0; i < chars.length && !st.done; i++) { L.ans(n, chars[i] === 'R'); await sleep(350); }
    while (!st.done) { L.ans(n, true); await sleep(350); }
  };
  var visible = function (b) { return b && b.offsetParent !== null && getComputedStyle(b).visibility !== 'hidden'; };
  L.button = function () {
    var n = currentScreen;
    if (n === 1) return document.querySelector('#s1 .fa3-station');
    var q = Q(n);
    if (q && q.embedIn === undefined && document.getElementById('q' + n)) return document.getElementById('q' + n + '-check');
    if (document.getElementById('g' + n)) return document.getElementById('g' + n + '-check') || document.querySelector('#g' + n + ' .btn-continue');
    var bs = Array.prototype.slice.call(document.querySelectorAll('.screen.active .btn-continue'));
    return bs.find(visible) || bs[0];
  };
  /* the real game: one wrong letter, then every letter of the two hidden words, clicked on its own keyboard */
  L.hangman = async function () {
    var keys = [];
    for (var i = 0; i < 80 && !keys.length; i++) { var f = document.querySelector('#s27 iframe'), d = f && f.contentDocument; keys = d ? d.querySelectorAll('.key') : []; await sleep(150); }
    var click = function (ch) { Array.prototype.forEach.call(keys, function (k) { if (k.dataset.k === ch && !k.disabled) k.click(); }); };
    for (var ch of '\u0632\u0645\u062c\u0627\u0644\u062a\u0639\u0631\u064a\u0641') { click(ch); await sleep(150); }
  };
  var ar = function (s) { return String(s).replace(/[0-9]/g, function (d) { return String.fromCharCode(0x660 + +d); }).replace('.', '\u066b'); };
  /* the right value typed in Arabic-Indic digits, then checked */
  L.arabic = function (n) {
    document.querySelectorAll('#q' + n + ' .vi-input').forEach(function (inp, i) { inp.value = ar(Q(n).correctInputs[i]); inp.dispatchEvent(new Event('input', { bubbles: true })); });
    quizInputChange(n); document.getElementById('q' + n + '-check').click();
  };
  /* drag and drop, the right cards placed from the last box to the first, then checked */
  L.reverse = function (n) {
    Q(n).zones.map(function (z, i) { return [z.correct, i]; }).reverse().forEach(function (a) { quizDndPick(n, a[0]); quizDndDrop(n, a[1]); });
    document.getElementById('q' + n + '-check').click();
  };
  /* what the active screen shows (compared across a reload) */
  L.look = function () {
    var o = [currentScreen];
    document.querySelectorAll('.screen.active .scq-opt, .screen.active .stmt-pill, .screen.active .dd-select, .screen.active .vi-input, .screen.active .quiz-feedbox, .screen.active .btn-continue').forEach(function (e) {
      o.push([e.className.replace(/ ?(anim|enter|reveal|is-in|hint)[\w-]*/g, ''), e.value || '', e.textContent.trim().slice(0, 60), !!e.disabled].join('|'));
    });
    return o.join('\n');
  };
  L.sleep = sleep;
  L.screen = async function (plans, opts) {
    var n = currentScreen;
    if (n === 3) document.querySelectorAll('#s3 .frc-card').forEach(function (c) { if (!mcFlipState.flipped[c.dataset.index]) mcFlip(c); });
    if (n === 5) { rv2SelectPath(document.querySelector('#s5 .option-card[data-value="' + (opts.path || 'read') + '"]')); }
    if (n === 6 && !fa3VidDone) fa3VidOpen();
    if (n === 8) { for (var k = 0; k < 6 && document.querySelector('#s8 .btn-continue').disabled; k++) { fa3CarGo('s8', 1); await sleep(150); } }
    if (document.getElementById('g' + n) && guidedState[n] && !guidedState[n].done) {
      var cfg = GUIDED.find(function (g) { return g.screen === n; });
      if (cfg && cfg.q) guidedAnswer(n, document.querySelector('#g' + n + ' .gc-opt[data-idx="' + cfg.q.correct + '"]'));
    }
    if (n === 27 && !window.lomdaState.hangmanDone) await L.hangman();
    var q = Q(n);
    if (q && q.embedIn === undefined && document.getElementById('q' + n)) await solve(n, plans[n]);
    var emb = QUESTIONS.filter(function (x) { return x.embedIn === n; });
    for (var i = 0; i < emb.length; i++) await solve(emb[i].screen, plans[emb[i].screen]);
  };
  L.walk = async function (plans, opts) {
    plans = plans || {}; opts = opts || {};
    for (var guard = 0; guard < 90; guard++) {
      var before = currentScreen;
      if (opts.until !== undefined && before === opts.until) break;
      await L.screen(plans, opts);
      var b = L.button(), t = 0;
      while (b && b.disabled && t < 40) { await sleep(250); t++; b = L.button(); }     /* staged reveals hold a button up to ~10 s */
      if (!b || b.disabled) break;
      b.click();
      await sleep(500);
      if (currentScreen === before) break;                                              /* the component's end, or the 03 stop */
    }
    return currentScreen;
  };
})();
