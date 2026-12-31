'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-func-algebric-03 - platform glue: xAPI reporting (+ resume seams) on the math-from-math engine.

   Written 2026-12-13 on methodica-science-materials-climate-02's 70-platform.js (the same platform files
   10 / 20 / 40 / 50 / 90, and the same engine family). What differs here:
     - the engine is the OLDER rv2 quiz-engine (central-tendency-01's): native <select> dropdowns, no Retry-gate
       signature (no quizAnswerSig / quizSetCheck / lastWrongSig), a value-input type; the painters below are
       written for it;
     - every graded question is an engine question (QUESTIONS); the scroll screens S25, S31, S35, S38, S44, S45,
       S46, S58 carry EMBEDDED ones (embedIn, pseudo screens <host>01…). No scroll screen holds two items, so a
       screen's key is its own number (xapiScreenKey kept for the seam);
     - answer shapes, all in catalogue order (checked against metadata/ 13.12.26, _test/verify-metadata.js):
         single      -> choice: the option's INDEX in q.options (= the catalogue's answers order)
         statement   -> matching: row i = answers.source[i], its pill's LABEL = a target text
         dropdown    -> matching (blank i = answers.source[i], value = a target text), performance (blank i =
                        step i) or choice (the single blank's value) - the catalogue's questionType decides
         dnd         -> matching: zone i = answers.source[i], the dropped token's TEXT = a target text
         value-input -> numeric: the typed value, normalised as the grading reads it (quizNum below)
     - the learning-path choice on S5 (video / read) sends `selected` (guide §6.3a); the S6 <-> S8 mode toggle is
       a switch (xapiPathSwitch, closes nothing);
     - the S6 YouTube embed reports played / paused on item 004 (guide §6.9.2);
     - gates (Vadim 13.12.26, docs-and-tools/CATALOGUE-MAP.md): PART_PASS in each component's script.js, with
       03: gate and score over the first 4 items since 17.12.26 (`gateSets` = a gate narrower than the score, none now).

   Definition-only. Seams it reads (each component's script.js):
     PART_CONFIG, SCREEN_TO_SUBCONTENT, XAPI_QMAP, XAPI_EVAL_ITEMS, PART_PASS, XAPI_STOP (03), XAPI_YT_ITEMS (01),
     XAPI_LEARNING_PATHS (01)
   Seams it provides: partExit, partResult, stopBlocks, endComponentAtStop, stopButton, lastScreenButton,
     capturePartPayload, applyResumeVars, applyResumeDom, restoreScreenUI, repaintScreen, applyExecutionState,
     onQuizAnswered, onQuizCommitted, onQuizHint, onUnitState, xapiScreenKey, ytArm, ytLeave,
     initQuizFieldSaves, onCustomState, partBoot.
   ═══════════════════════════════════════════════════════════════════ */

var PART_FIRST = (window.PART_CONFIG && typeof window.PART_CONFIG.start === 'number') ? window.PART_CONFIG.start : 0;
var PART_LAST  = (window.PART_CONFIG && typeof window.PART_CONFIG.end === 'number') ? window.PART_CONFIG.end : TOTAL_SCREENS - 1;
var PART_PREV  = (window.PART_CONFIG && window.PART_CONFIG.prev) || null;

/* The screen whose forward click ends the component: always the last one in this unit. */
function partEndScreen() { return (typeof PART_END_SCREEN === 'number') ? PART_END_SCREEN : PART_LAST; }

/* No field ids to watch - initQuizFieldSaves() covers picking and typing instead (40-resume.js O-2 hook). */
var RESUME_INPUT_IDS = [];
var RESUME_TEXT_IDS  = [];

function _pq(n) { return QUESTIONS.find(function (x) { return x.screen === n; }) || null; }
/* An ENGINE question built on its own screen (not embedded). */
function _eq(n) { var q = _pq(n); return (q && q.embedIn === undefined && document.getElementById('q' + n)) ? q : null; }
/* The real screen a pseudo screen lives on: an embedded question's host. */
function _hostOf(n) {
  n = Number(n);
  var q = _pq(n);
  return (q && q.embedIn !== undefined) ? q.embedIn : n;
}
function _inPartN(n) { return inPart(_hostOf(n)); }
function _inPartQ(q) { return _inPartN(q.screen); }
/* The key the reporting layer follows a screen by (engine.js goTo -> xapiOnScreen, SCREEN_TO_SUBCONTENT).
   A scroll screen with two items would move to n + 0.5 once its first embedded question is resolved
   (materials-climate-02's S13); no screen of this unit has one, so the rule only applies when the map
   lists that key. */
function xapiScreenKey(n) {
  n = Number(n);
  var emb = QUESTIONS.filter(function (q) { return q.embedIn === n; });
  if (emb.length > 1 && quizState[emb[0].screen] && quizState[emb[0].screen].done &&
      typeof SCREEN_TO_SUBCONTENT !== 'undefined' && SCREEN_TO_SUBCONTENT[n + 0.5]) return n + 0.5;
  return n;
}
function _partQuestions() { return QUESTIONS.filter(function (q) { return _inPartQ(q) && quizState[q.screen]; }); }
function _qmap(n) { return (typeof XAPI_QMAP !== 'undefined' && XAPI_QMAP[n]) || null; }

/* Every '<item>/<qKey>' this component answers; with scoredOnly, only the graded items' questions. */
function _partQKeys(scoredOnly) {
  var out = [];
  var map = (typeof XAPI_QMAP !== 'undefined') ? XAPI_QMAP : {};
  Object.keys(map).forEach(function (s) {
    if (scoredOnly && !_xapiIsEval(map[s][0])) return;
    var key = map[s][0] + '/' + map[s][1];
    if (out.indexOf(key) === -1) out.push(key);
  });
  return out;
}

/* ═══════════════════ Reporting call sites ═══════════════════ */

/* The numeric normaliser the response layer asks for (20-xapi.js xapiNumericResponse): the value as the
   grading reads it (quiz-engine.js quizNumValue) - "0.20" -> "0.2", "30.0" -> "30"; anything else as typed. */
function quizNum(t) {
  var x = (typeof quizNumValue === 'function') ? quizNumValue(t) : null;
  return x === null ? String(t == null ? '' : t).trim() : String(x);
}
function _optIndex(q, id) {
  var opts = q.options || [];
  for (var i = 0; i < opts.length; i++) if (opts[i].id === id) return i;
  return -1;
}
function _text(html) {
  var d = document.createElement('div');
  d.innerHTML = String(html == null ? '' : html);
  return (d.textContent || '').replace(/\s+/g, ' ').trim();
}

/* The typed spec xapiResponse() takes (20-xapi.js), never a string joined here. */
function quizAnswerSpec(q, st) {
  try {
    if (q.type === 'single') return { choices: st.selected ? [_optIndex(q, st.selected)] : [] };
    if (q.type === 'multi') return { choices: (st.selectedSet || []).map(function (id) { return _optIndex(q, id); }) };
    if (q.type === 'statement') {
      var vals0 = st.selectedSet || [], pills = (q.pills || []).map(function (p) { return p.val; });
      var labels = (q.pills || []).map(function (p) { return p.label; });
      var prs = [];
      vals0.forEach(function (v, i) { var t = pills.indexOf(v); if (v && t !== -1) prs.push({ source: i, target: labels[t] }); });
      var stp = (q.statements || []).map(function (_, i) { var t = pills.indexOf(vals0[i]); return t === -1 ? '' : labels[t]; });
      return { value: vals0[0], pairs: prs, steps: stp };
    }
    if (q.type === 'dropdown') {
      var vals = (st.selectedSet || []).slice();
      return { pairs: vals.map(function (v, i) { return { source: i, target: v }; }).filter(function (p) { return !!p.target; }),
               steps: vals.slice(),
               choices: vals.filter(function (v) { return !!v; }) };
    }
    if (q.type === 'dnd') {
      var drops = st.drops || {}, pairs = [], order = [];
      q.zones.forEach(function (_, z) {
        var t = drops[z];
        if (t === undefined || t === null) return;
        order.push(Number(t));
        pairs.push({ source: z, target: _text((q.tokens || [])[Number(t)]) });
      });
      return { pairs: pairs, order: order };
    }
    if (q.type === 'value-input') return { value: (st.selectedSet || [])[0] || '' };
    return { text: JSON.stringify(st.selectedSet || st.selected || '') };
  } catch (e) { console.error('[xAPI] answer spec', q && q.screen, e); return { text: '' }; }
}

/* quizCheck(), after the verdict and BEFORE any marking, on every submit. isLast = correct || attempts
   exhausted. A question without an XAPI_QMAP entry reports nothing. */
function onQuizAnswered(screen, q, st, correct) {
  var m = _qmap(screen);
  if (!m) return;
  var isLast = correct || st.attempts >= q.maxAttempts;
  xapiAnswered(m[0], m[1], correct, isLast, quizAnswerSpec(q, st));
}
/* quizCheck()'s tail, after the last commitment on every path (§8.3, D-13). */
function onQuizCommitted(screen) {
  var q = _pq(screen);
  if (q && q.embedIn !== undefined && quizState[screen] && quizState[screen].done && !_restoring &&
      currentScreen === q.embedIn) {
    try { xapiOnScreen(xapiScreenKey(q.embedIn)); } catch (e) { console.error('[xAPI] onScreen (embedded)', e); }
  }
  flushResumeSave();
}
/* quizOpenHint(), after its done-guard: reported once per question (the hints ledger). */
function onQuizHint(screen) {
  var m = _qmap(screen);
  if (m) xapiRequestedHint(m[0], m[1]);
}

/* ── The learning-path choice (01 S5, guide §6.3a) ──
   S5's המשך confirms the card picked (window.rv2Path 'video' | 'read'); the mode toggle on S6 (-> S7) and on
   S8 (-> S6) is a switch: `selected` with the new path, and the move closes nothing (xapiPathSwitch). The
   toggle's active tab has no onclick and sends nothing. Capture phase: runs before the button's own goTo. */
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest ? e.target.closest('#s5-continue, .mode-switch .mode-seg') : null;
  if (!b || b.disabled || typeof xapiSelectedLearningType !== 'function') return;
  if (b.id === 's5-continue') {
    if (window.rv2Path === 'video' || window.rv2Path === 'read') xapiSelectedLearningType(window.rv2Path);
    return;
  }
  var on = b.getAttribute('onclick') || '';
  if (b.getAttribute('aria-pressed') === 'true' || !on) return;
  var path = /goTo\(6\)/.test(on) ? 'video' : (/goTo\(7\)/.test(on) ? 'read' : null);
  if (!path) return;
  /* leaving S6 with the clip playing: its paused first (the order a reader expects), then the switch */
  if (currentScreen === 6 && typeof ytLeave === 'function') { var yf = document.getElementById('s6-yt'); if (yf) ytLeave(yf); }
  xapiPathSwitch();
  xapiSelectedLearningType(path);
}, true);

/* ── YouTube (01 S6): played / paused on item 004 (guide §6.9) ──
   The embed is a static <iframe class="fa3-yt" data-src> (engine.js gives it its src when the screen opens).
   ytArm() is called there, BEFORE the src is set: it adds enablejsapi=1 and the page's ORIGIN - never
   anything from location.href (§6.9.1: the launch URL carries the token). One flag: "a played is open".
   PLAYING sends `played` only while it is off, PAUSED sends `paused` only while it is on, ENDED closes it
   silently (§6.9.2). Leaving S6 reloads the embed (unit.js fa3YtStop): ytLeave() sends the open played's
   `paused` first. The unit's own listener (fa3YtListen) keeps the S6 end gate. */
var YT_STATE = {};    // screen -> { open: bool, t: seconds }
function _ytScreen(f) { var s = f && f.closest ? f.closest('.screen') : null; return s ? Number(s.dataset.screen) : null; }
function _ytItem(n) { return (typeof XAPI_YT_ITEMS !== 'undefined' && XAPI_YT_ITEMS && XAPI_YT_ITEMS[n]) || null; }
function ytSrc(src) {
  var u = String(src || '');
  if (!/[?&]enablejsapi=1/.test(u)) u += (u.indexOf('?') === -1 ? '?' : '&') + 'enablejsapi=1';
  if (!/[?&]origin=/.test(u) && /^https?:$/.test(window.location.protocol)) u += '&origin=' + encodeURIComponent(window.location.origin);
  return u;
}
function _ytSend(verb, n) {
  var item = _ytItem(n), st = YT_STATE[n];
  if (!item || !st) return;
  if (!window.XAPI_USING_G || typeof sendStatement720 !== 'function') return;
  try { sendStatement720(verb, 'question', null, { time: st.t || 0, objectId: xapiItemId(item) }); } catch (e) { console.error('[xAPI] youtube', verb, e); }
}
/* the player's state: -1 unstarted, 0 ended, 1 playing, 2 paused, 3 buffering, 5 cued */
function ytOnState(n, state, time) {
  var st = YT_STATE[n] || (YT_STATE[n] = { open: false, t: 0 });
  if (typeof time === 'number' && isFinite(time)) st.t = time;
  if (state === 1) { if (st.open) return; st.open = true; _ytSend('played', n); }
  else if (state === 2) { if (!st.open) return; st.open = false; _ytSend('paused', n); }
  else if (state === 0) st.open = false;
}
function ytArm(f) {
  if (!f || !f.classList || !f.classList.contains('fa3-yt')) return;
  var n = _ytScreen(f);
  if (!_ytItem(n)) return;
  if (f.hasAttribute('data-src')) f.setAttribute('data-src', ytSrc(f.getAttribute('data-src')));
}
function ytLeave(f) {
  var n = _ytScreen(f), st = YT_STATE[n];
  if (st && st.open) { st.open = false; _ytSend('paused', n); }
}
window.addEventListener('message', function (e) {
  if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin || '')) return;
  var frames = document.querySelectorAll('iframe.fa3-yt'), f = null;
  for (var i = 0; i < frames.length; i++) if (frames[i].contentWindow === e.source) { f = frames[i]; break; }
  if (!f) return;
  var d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (err) { return; }
  var info = d && d.info;
  if (!info || typeof info !== 'object') return;
  var n = _ytScreen(f);
  if (!_ytItem(n)) return;
  if (typeof info.currentTime === 'number') (YT_STATE[n] || (YT_STATE[n] = { open: false, t: 0 })).t = info.currentTime;
  if (typeof info.playerState === 'number') ytOnState(n, info.playerState, info.currentTime);
});
/* unit.js fa3YtStop(n) reloads the S6 embed when another screen opens: send the open played's paused first. */
if (typeof fa3YtStop === 'function') {
  var _fa3YtStopUnit = fa3YtStop;
  fa3YtStop = function (n) {
    var f = document.getElementById('s6-yt');
    if (f && n !== 6 && f.dataset.shown === '1') { try { ytLeave(f); } catch (e) { console.error('[xAPI] youtube leave', e); } }
    return _fa3YtStopUnit(n);
  };
}

/* An explicit result for every graded item's 'completed' (xapiItemResult, 20-xapi.js), from XAPI_Q_RESULTS:
   success = all its questions right, scaled = right / count. */
var XAPI_ITEM_RESULT = {};
Object.keys((typeof XAPI_EVAL_ITEMS !== 'undefined') ? XAPI_EVAL_ITEMS : {}).forEach(function (item) {
  XAPI_ITEM_RESULT[item] = function () {
    var keys = _partQKeys(true).filter(function (k) { return k.split('/')[0] === item; });
    var n = keys.filter(function (k) { return !!XAPI_Q_RESULTS[k]; }).length;
    return { success: keys.length > 0 && n === keys.length, score: { scaled: keys.length ? n / keys.length : 0 } };
  };
});

/* ═══════════════════ The end of the component ═══════════════════ */

/* The button whose click ends this component: the last screen's check button turned המשך (01 S23, 03 S39,
   05 S51, 06 S56 are engine questions) or its own המשך (02 S31 and 07 S59... the scroll / closing screens,
   04 S42). */
function lastScreenButton() {
  var e = partEndScreen();
  if (_eq(e)) return document.getElementById('q' + e + '-check');
  return document.getElementById('s' + e + '-continue') ||
         document.querySelector('.screen[data-screen="' + e + '"] .btn-continue');
}

/* The component result, from XAPI_Q_RESULTS (the same truth the 'answered' statements carried). Unanswered
   questions count as not correct. A set is one promised question = one catalogue item (all its parts right)
   or, in 06 / 07, one part.
   • PART_PASS: success = sets passed (of gateSets, when given) >= need; scaled = sets passed / sets.
   • no PART_PASS: 01 = success true with its score (right / its questions); 04 (no question) = success true,
     no score. */
function _setsPassed(sets) {
  return sets.filter(function (set) {
    return set.every(function (k) { return XAPI_Q_RESULTS[k] === true; });
  }).length;
}
function partResult() {
  var pass = (typeof PART_PASS !== 'undefined') ? PART_PASS : null;
  if (pass && pass.sets) {
    var gate = _setsPassed(pass.gateSets || pass.sets);
    return { success: gate >= pass.need, score: { scaled: _setsPassed(pass.sets) / pass.sets.length } };
  }
  var keys = _partQKeys(true);
  if (!keys.length) return { success: true };
  var n = keys.filter(function (k) { return !!XAPI_Q_RESULTS[k]; }).length;
  return { success: true, score: { scaled: n / keys.length } };
}

/* ── A mid-component stop (XAPI_STOP; only 03 declares one, at S36) ──
   S32 promises "ענו נכון על 3 שאלות ומעלה כדי להתקדם" over its first 4 questions. Below that, the forward
   click off S36 ends the component there ('completed', success:false) and S37-S39 are not shown. FAILS OPEN:
   every question of every set must have a recorded result before the verdict counts. */
function _stop() { return (typeof XAPI_STOP !== 'undefined' && XAPI_STOP) ? XAPI_STOP : null; }
function _stopFailed() {
  var s = _stop();
  if (!s || !s.sets) return false;
  var complete = s.sets.every(function (set) {
    return set.every(function (k) { return typeof XAPI_Q_RESULTS[k] === 'boolean'; });
  });
  if (!complete) return false;
  return _setsPassed(s.sets) < s.need;
}
function stopBlocks(n) { var s = _stop(); return !!s && n === s.at && inPart(n) && _stopFailed(); }
function stopButton() {
  var s = _stop();
  if (!s) return null;
  return document.getElementById('q' + s.at + '-check') || document.getElementById('s' + s.at + '-continue');
}

/* End the component HERE, on the stop screen. Idempotent (ledger-guarded); navigates nowhere. */
function endComponentAtStop() {
  var res = partResult();
  try { xapiEndComponent(res, stopButton()); } catch (e) { console.error('[xAPI] end at stop', e); }
  try { setUnitResult(partResultKey(), 'fail'); } catch (e) { console.error('[resume] result', e); }
  flushResumeSave();
}

function partResultKey() { return 'methodica_ar_math_func_algebric_03_c' + currentPartSlug().slice(-2) + '_result'; }

/* engine.js goTo() calls this instead of hopping when n leaves [PART_FIRST, PART_LAST]. Forward off the end
   screen = the learner's last click: report the component, disable the button, record the verdict, flush -
   and navigate NOWHERE (the platform owns routing, §8.12). Only a DEV_NAV walkthrough (?dev=1 without
   ?registration) goes on to the next component. */
function partExit(dir, n) {
  if (_restoring) return;
  if (dir < 0) {
    if (DEV_NAV) goToPrevPart();
    return;
  }
  var e = partEndScreen();
  if (currentScreen !== e) return;
  /* an engine question on the end screen must be answered */
  if (_eq(e) && !(quizState[e] && quizState[e].done)) return;
  var res = partResult();
  try { xapiEndComponent(res, lastScreenButton()); } catch (err) { console.error('[xAPI] end component', err); }
  try { setUnitResult(partResultKey(), res.success ? 'pass' : 'fail'); } catch (err) { console.error('[resume] result', err); }
  flushResumeSave();
  if (DEV_NAV && window.PART_CONFIG && window.PART_CONFIG.next) goToNextPart();
}

/* ═══════════════════ Resume hooks ═══════════════════
   One state document per component (40-resume.js v6): where the learner is, the verdicts, every engine
   question's state (submitted AND pending, §8.8 rule 4; embedded questions with their host's component), and
   the hand-built screens' state (`mc`) - a gate is state (§8.8 rule 11):
     flip    01 S3        - which cards were turned (all three open המשך; unit.js mcFlipState)
     path    01 S5-S11    - the card picked (window.rv2Path), the way S11 was reached (fa3Path) and S7's back
                            target (fa3S7From)
     vid     01 S6        - the clip has ended (fa3VidDone: opens המשך, §6.9.3)
     car     01 S8        - the carousel page shown and the furthest page seen (fa3Car.s8: the last opens המשך)
     guided  01 S12-S20   - each guided pick (guidedState: the pick is marked and opens המשך)
     hang    02 S27-S28   - the hangman game ended (opens המשך) and its error count (the S28 picture)
   Not saved, by design: a card's current face on S3 (the cards come back face up, the gate is what matters),
   the hangman game's board (a finished game is not replayed: the gate stays open), the narration position,
   the YouTube position, the gestures, the staged reveals (first visit only, never a gate). The scroll screens'
   sections and המשך follow their questions' state (cmSSReveal / cmSSGate), so they need nothing of their own. */
var RESUME_Q_FIELDS = ['attempts', 'done', 'wasCorrect', 'hintUsed', 'selected', 'selectedSet', 'drops', 'choice', 'dndHintDone'];

function _copy(o) { return JSON.parse(JSON.stringify(o == null ? null : o)); }
function _pick(src, fields) {
  var o = {};
  fields.forEach(function (k) {
    if (src[k] === undefined) return;
    o[k] = (src[k] && typeof src[k] === 'object') ? _copy(src[k]) : src[k];
  });
  return o;
}

/* This component's payload. */
function capturePartPayload() {
  var qs = {};
  _partQuestions().forEach(function (q) { qs[q.screen] = _pick(quizState[q.screen], RESUME_Q_FIELDS); });
  var p = { currentScreen: currentScreen, qResults: _copy(XAPI_Q_RESULTS), q: qs };
  var mc = {};
  if (inPart(3)) mc.flip = _copy(mcFlipState.flipped);
  if (inPart(5)) mc.path = { pick: window.rv2Path || null, via: fa3Path, s7From: fa3S7From };
  if (inPart(6)) mc.vid = !!fa3VidDone;
  if (inPart(8) && fa3Car.s8) mc.car = { k: fa3Car.s8.k, seen: fa3Car.s8.seen };
  if (inPart(12)) {
    mc.guided = {};
    Object.keys(guidedState).forEach(function (k) { if (guidedState[k].done) mc.guided[k] = guidedState[k].selected; });
  }
  if (inPart(27)) mc.hang = { done: !!window.lomdaState.hangmanDone, wrong: (typeof window.lomdaState.hangmanWrong === 'number') ? window.lomdaState.hangmanWrong : null };
  if (Object.keys(mc).length) p.mc = mc;
  return p;
}

/* Refill an object in place - other files hold the reference. */
function _refill(target, src) {
  Object.keys(target).forEach(function (k) { delete target[k]; });
  Object.keys(src || {}).forEach(function (k) { target[k] = src[k]; });
}

/* Restores the variables. Idempotent - applyExecutionState runs it twice. */
function applyResumeVars(st) {
  if (!st) return;
  if (st.qResults && typeof st.qResults === 'object') {
    _refill(XAPI_Q_RESULTS, {});
    Object.keys(st.qResults).forEach(function (k) { XAPI_Q_RESULTS[k] = !!st.qResults[k]; });
  }
  var qs = st.q || {};
  Object.keys(qs).forEach(function (key) {
    var n = Number(key), q = _pq(n);
    if (!q || !_inPartQ(q) || !quizState[n]) return;
    var src = qs[key] || {};
    RESUME_Q_FIELDS.forEach(function (k) {
      if (src[k] === undefined) return;
      quizState[n][k] = (src[k] && typeof src[k] === 'object') ? _copy(src[k]) : src[k];
      // S39: preserve existing learners' first choices from the earlier noun labels.
      if (n === 39 && k === 'selectedSet' && Array.isArray(quizState[n][k])) {
        var saved = quizState[n][k];
        if (saved[0] === 'تابعة') saved[0] = 'تعتمد';
        else if (saved[0] === 'مستقلة') saved[0] = 'لا تعتمد';
      }
    });
  });
  var mc = (st.mc && typeof st.mc === 'object') ? st.mc : {};
  if (mc.flip && inPart(3)) { var fl = {}; Object.keys(mc.flip).forEach(function (k) { if (mc.flip[k]) fl[k] = true; }); _refill(mcFlipState.flipped, fl); }
  if (mc.path && inPart(5)) {
    if (mc.path.pick === 'video' || mc.path.pick === 'read') window.rv2Path = mc.path.pick;
    if (mc.path.via === 6 || mc.path.via === 10) fa3Path = mc.path.via;
    if (mc.path.s7From === 5 || mc.path.s7From === 6) fa3S7From = mc.path.s7From;
  }
  if (mc.vid && inPart(6)) fa3VidDone = true;
  if (mc.car && inPart(8)) fa3Car.s8 = { k: Number(mc.car.k) || 0, seen: Number(mc.car.seen) || 0 };
  if (mc.guided && inPart(12)) Object.keys(mc.guided).forEach(function (k) {
    if (guidedState[k] && typeof mc.guided[k] === 'number') { guidedState[k].done = true; guidedState[k].selected = mc.guided[k]; }
  });
  if (mc.hang && inPart(27)) {
    if (mc.hang.done) window.lomdaState.hangmanDone = true;
    if (typeof mc.hang.wrong === 'number') window.lomdaState.hangmanWrong = mc.hang.wrong;
  }
}

/* A guided screen's pick, marked as guidedAnswer leaves it (the correct pill ✓, the pick marked, המשך open). */
function _guidedPaint(n) {
  var st = guidedState[n], cfg = (typeof GUIDED !== 'undefined') ? GUIDED.find(function (g) { return g.screen === n; }) : null;
  if (!st || !st.done || !cfg || !cfg.q) return;
  document.querySelectorAll('#g' + n + ' .gc-opt').forEach(function (o) {
    var idx = Number(o.dataset.idx);
    o.classList.add('locked');
    o.classList.remove('selected');
    o.setAttribute('aria-checked', idx === st.selected ? 'true' : 'false');
    o.classList.toggle('correct', idx === cfg.q.correct);
    o.classList.toggle('chosen', idx === st.selected);
  });
  var b = document.getElementById('g' + n + '-check');
  if (b) b.disabled = false;
}

/* Nothing here lives only in the DOM once the painters have run. */
function applyResumeDom(st) { /* intentionally empty - see restoreScreenUI */ }

/* The dispatch: an engine question on its own screen, or a scroll screen's embedded questions with its
   sections and gate. Every painter repaints from state, never resets it, never reports, is idempotent and
   safe on a clean screen. */
function restoreScreenUI(n) {
  if (!_inPartN(n)) return;
  if (guidedState[n]) _guidedPaint(n);
  var emb = QUESTIONS.filter(function (x) { return x.embedIn === n; });
  emb.forEach(function (x) { if (document.getElementById('q' + x.screen)) paintQuestion(x.screen, x); });
  if (emb.length) { try { cmSSReveal(n); cmSSGate(n); } catch (e) { console.error('[resume] scroll', e); } }
  var q = _eq(n);
  if (q) paintQuestion(n, q);
}

/* ── engine questions: single, dropdown, statement, dnd, value-input ── */
function _hintBtn(n) { return document.getElementById('q' + n + '-hint'); }
function _ddSelects(n) { return Array.prototype.slice.call(document.querySelectorAll('#q' + n + ' .dd-select')); }

/* Put the learner's own answer back on the screen with no verdict marks. */
function _paintAnswer(n, q, st) {
  var sec = document.getElementById('q' + n);
  var vals = st.selectedSet || [];
  if (q.type === 'single' || q.type === 'multi') {
    var picked = q.type === 'multi' ? vals : (st.selected ? [st.selected] : []);
    sec.querySelectorAll('.scq-opt').forEach(function (o) {
      o.classList.remove('selected', 'correct', 'wrong', 'locked');
      var on = picked.indexOf(o.dataset.id) !== -1;
      if (on) o.classList.add('selected');
      o.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  } else if (q.type === 'dropdown') {
    _ddSelects(n).forEach(function (s, i) {
      s.value = vals[i] || '';
      if (!vals[i]) s.selectedIndex = -1;
      s.classList.remove('wrong', 'correct');
      s.disabled = false;
    });
    try { quizFitSelects(n); } catch (e) {}
  } else if (q.type === 'statement') {
    sec.querySelectorAll('.stmt-row').forEach(function (row, i) {
      row.classList.remove('wrong', 'correct');
      row.querySelectorAll('.stmt-pill').forEach(function (p) {
        p.classList.remove('correct', 'wrong');
        p.classList.toggle('selected', p.dataset.val === vals[i]);
        p.disabled = false;
      });
    });
  } else if (q.type === 'value-input') {
    sec.querySelectorAll('.vi-input').forEach(function (inp, i) {
      inp.value = vals[i] || '';
      inp.classList.remove('wrong', 'correct', 'mark-ok', 'mark-bad');
      inp.disabled = false;
    });
  } else if (q.type === 'dnd') {
    st.heldToken = null;
    q.zones.forEach(function (_, i) {
      var box = document.getElementById('q' + n + '-zone-' + i);
      if (box) box.classList.remove('mark-ok', 'mark-bad');
    });
    quizDndRender(n, q);
  }
}
function _hasAnswer(q, st) {
  if (q.type === 'single') return !!st.selected;
  if (q.type === 'dnd') return Object.keys(st.drops || {}).length > 0;
  return (st.selectedSet || []).some(function (v) { return !!v; });
}
function _answerReady(q, st) {
  var vals = st.selectedSet || [];
  if (q.type === 'single') return !!st.selected;
  if (q.type === 'multi') return vals.length > 0;
  if (q.type === 'dnd') return Object.keys(st.drops || {}).length >= (q.minDrops || q.zones.length);
  if (q.type === 'statement') return vals.length >= q.statements.length && !vals.some(function (v) { return !v; });
  if (q.type === 'value-input') return q.allowEmpty ? vals.some(function (v) { return !!v; }) : (vals.length > 0 && !vals.some(function (v) { return !v; }));
  return vals.length >= (q.blanks || []).length && !vals.some(function (v) { return !v; });
}

/* The finished look: exactly what quizCheck's correct / final-wrong branches leave, in their order. */
function _paintDone(n, q, st) {
  var hb = _hintBtn(n);
  if (hb) hb.style.display = 'none';
  if (st.wasCorrect) {
    quizMarkOutcome(n, q, true);
    quizShowFeedback(n, 'correct', q.fb && q.fb.correct);
  } else {
    var partial = quizIsPartial(q, st);
    quizMarkOutcome(n, q, false);
    var fb = q.fb ? Object.assign({}, q.fb.wrong) : null;
    if (fb && partial) fb.title = FB_PARTIAL_FINAL;
    quizShowFeedback(n, 'wrong', fb);
    if (['value-input', 'dnd', 'dropdown', 'statement'].indexOf(q.type) !== -1 && !q.noAnswerToggle) quizAnswerToggleAdd(n, q);
  }
  quizFinish(n);   // stepper, locked options, the finished button, the scroll's resolved hook
}

/* A pending answer (none checked, or a first wrong check followed by a new answer): the answer back,
   the hint button as live play leaves it after a wrong check, the check button open when the answer is
   complete. (This engine marks a retry only at the moment of the check; a reload shows the answer plain.) */
function _paintPending(n, q, st) {
  var check = document.getElementById('q' + n + '-check');
  if (check && !q.embedIn) navLabel(check, 'هل إجابتي صحيحة؟');
  quizHideFeedback(n);
  if (st.attempts > 0) {
    var hb = _hintBtn(n);
    if (hb && q.hintPolicy === 'after-wrong') hb.style.visibility = 'visible';
  }
  if (check) check.disabled = !_answerReady(q, st);
}

function paintQuestion(n, q) {
  var st = quizState[n];
  if (!st || !document.getElementById('q' + n)) return;
  if (!st.done && !st.attempts && !_hasAnswer(q, st)) return;      // clean screen - leave untouched
  _paintAnswer(n, q, st);
  if (st.done) _paintDone(n, q, st);
  else _paintPending(n, q, st);
  try { quizStepperUpdate(n); } catch (e) {}
}

/* The hand-built screens' commitments (unit.js): a gate earned or a verdict given is flushed at once
   (§6.9.3, §8.3); anything else waits for the debounced save. */
function onUnitState(flush) {
  if (flush) flushResumeSave(); else scheduleResumeSave();
}

/* Every navigation repaints the target screen from state (engine.js goTo, after resetScreenState).
   Skipped while restoring - applyExecutionState paints explicitly. */
function repaintScreen(n) {
  if (_restoring) return;
  beginRepaint();
  try {
    restoreScreenUI(n);
    restoreEndedButton();
  } catch (e) { console.error('[resume] repaintScreen', e); }
  finally { endRepaint(); }
}

/* Replay a saved payload onto this component (materials-climate-02's). */
function applyExecutionState(st, screenOverride) {
  if (!st) return;
  _restoring = true;
  var _origSend = window.sendStatement720;
  window.sendStatement720 = function () {};
  var _inRange = function (v) {
    return typeof v === 'number' && v >= PART_FIRST && v <= PART_LAST &&
           !!document.querySelector('.screen[data-screen="' + v + '"]');
  };
  try {
    applyResumeVars(st);
    var _n = _inRange(screenOverride) ? screenOverride
           : (_inRange(st.currentScreen) ? st.currentScreen : PART_FIRST);
    goTo(_n);
    applyResumeVars(st);
    applyResumeDom(st);
    restoreScreenUI(currentScreen);
    restoreEndedButton();
  } catch (e) {
    console.error('[resume] apply', e);
  } finally {
    window.sendStatement720 = _origSend;
    _restoring = false;
  }
  try { xapiSeedAnsweredFromResume(); } catch (e) {}
  xapiCurrentItem = null;
}

/* Pending answers are saved as they are made (O-2): a pick, a drop or a typed value arms the debounced
   save. Bubble phase on document, so the element's own handler has already updated its state. */
function initQuizFieldSaves() {
  var arm = function (e) {
    var t = e && e.target;
    if (t && t.closest && t.closest('.quiz-screen, .screen')) scheduleResumeSave();
  };
  document.addEventListener('input', arm);
  document.addEventListener('change', arm);
  document.addEventListener('click', arm);
  document.addEventListener('pointerup', arm);
}
function onCustomState() { scheduleResumeSave(); }

/* The hand-built screens' commitments, flushed at once (a gate earned): the cards turned, the clip ended, a
   guided pick, the hangman game ended. A carousel page arms the debounced save. The unit.js functions are
   wrapped here (they are global declarations, called by name from the markup and the entry hooks). */
/* unit.js keeps "the S6 clip has ended" in sessionStorage ('ar-fa3-vid-done'), which a NEW launch in the same tab
   inherits (another registration, even another learner on a shared machine). On a platform launch the state
   document alone decides (mc.vid); a local walkthrough keeps the producer's behaviour. */
try { if (/[?&]registration=/.test(location.search) && typeof fa3VidDone !== 'undefined') fa3VidDone = false; } catch (e) {}

function _wrapAfter(name, after) {
  var f = window[name];
  if (typeof f !== 'function') return;
  window[name] = function () {
    var r = f.apply(this, arguments);
    try { if (!_restoring && !resumeIsPainting()) after.apply(this, arguments); } catch (e) { console.error('[resume] ' + name, e); }
    return r;
  };
}
_wrapAfter('mcFlip', function () { onUnitState(true); });
/* A scroll screen's gate (unit.js cmSSGate, run on every scroll by cmSSLatchEnd and when a question resolves) sets
   its המשך from the questions alone: on a component's LAST screen (02 S31, 07 S58 is not last but S59 is static) it
   re-opened the button the end had shut (live round 02, 13.12.26). After every gate, the ended rule again. */
(function () {
  var g = window.cmSSGate;
  if (typeof g !== 'function') return;
  window.cmSSGate = function () {
    var r = g.apply(this, arguments);
    try { restoreEndedButton(); } catch (e) { console.error('[resume] ended button after cmSSGate', e); }
    return r;
  };
})();
_wrapAfter('fa3VidOpen', function () { onUnitState(true); });
_wrapAfter('guidedAnswer', function () { onUnitState(true); });
_wrapAfter('fa3CarShow', function () { onUnitState(false); });
window.addEventListener('message', function (e) {
  if (!e.data || (e.data.type !== 'fa3-hangman' && e.data.type !== 'fa3-hangman-state')) return;
  /* unit.js's own listeners (registered earlier) have already updated lomdaState */
  onUnitState(e.data.type === 'fa3-hangman' && !!e.data.done);
});

/* The part's own boot, called once from 90-boot.js (was engine.js's DOMContentLoaded block): build the
   question screens, scale, land. */
function partBoot() {
  if (typeof quizBuildScreens === 'function') quizBuildScreens();
  scaleApp();
  /* NOT a hard goTo(0): goTo() treats n < PART_FIRST as leaving the component. */
  goTo(firstScreen());
}
