/* ═══════════════════ resume — methodica-ar-math-func-algebric-03 ═══════════════════
   NOT DEPLOYED. jsdom + harness.js + drive.js. A "reload" = a new boot carrying the previous load's sessionStorage
   (the stub keeps the state document and the statement log there) with the same registration.

   What comes back, what is saved at once (a gate earned), the ended component, and nothing re-sent but the
   component's and the screen's 'initialized'. The S6 clip gate on a NEW launch comes from the document only.

   Run:  NODE_PATH=%LOCALAPPDATA%/lomda-test-tf/node_modules node _test/resume-flow.js
*/
'use strict';
const H = require('./harness');
const DRIVE = require('./drive');
const R = H.makeReporter('resume-flow');
const { ok, eq } = R;

const SEARCH = reg => '?slxapi=1&registration=' + reg + '&xapiLib=../_test/xapi-720-l.js';
async function first(c, reg) { const b = H.boot(c, { search: SEARCH(reg) }); await b.ready; b.exec(DRIVE); return b; }
async function reload(prev, c, reg) {
  prev.exec('flushResumeSave();');
  const session = prev.session();
  prev.close();
  const b = H.boot(c, { search: SEARCH(reg), session });
  await b.ready; await H.sleep(60);
  b.exec(DRIVE);
  return b;
}
const resent = b => b.loadStmts().filter(s => !/^initialized$/.test(s.verb)).map(s => s.verb);

(async () => {
  /* 01: flips, path, carousel, a finished wrong answer, a pending dropdown */
  let b = await first('01', 'RF-01');
  b.exec('goTo(1); goTo(2); __ans(2, false); goTo(3);');
  b.exec('document.querySelectorAll("#s3 .frc-card").forEach(function (c) { mcFlip(c); });');
  ok('01', 'the cards turned are saved at once (a gate earned: flushed, no debounce)', JSON.stringify((b.state().payload.mc || {}).flip) === '{"0":true,"1":true,"2":true}', JSON.stringify(b.state().payload.mc));
  b.exec('goTo(4); goTo(5); rv2SelectPath(document.querySelector(\'#s5 .option-card[data-value="read"]\')); document.getElementById("s5-continue").click();');
  b.exec('__answer(7); goTo(8); fa3CarShow("s8", 1); fa3CarShow("s8", 2); goTo(9);');
  b.exec('var s = document.querySelector("#q9 .dd-select"); s.value = QUESTIONS.find(function (q) { return q.screen === 9; }).blanks[0].correct; quizDropdownChange(9);');
  b = await reload(b, '01', 'RF-01');
  eq('01', 'lands on S9', b.val('currentScreen'), 9);
  eq('01', 'the pending dropdown: the first blank back, the second empty, צדקתי? shut',
     b.json('[[].map.call(document.querySelectorAll("#q9 .dd-select"), function (s) { return s.value; }), document.getElementById("q9-check").disabled]'),
     [[b.val('QUESTIONS.find(function (q) { return q.screen === 9; }).blanks[0].correct'), ''], true]);
  eq('01', 'flips, path, the way to S7, carousel seen', b.json('[mcFlipState.flipped, window.rv2Path, fa3S7From, fa3Car.s8.seen]'), [{ 0: true, 1: true, 2: true }, 'read', 5, 2]);
  b.exec('goTo(3);');
  eq('01', 'S3 המשך open', b.val('document.getElementById("s3-continue").disabled'), false);
  b.exec('goTo(2);');
  eq('01', 'S2 finished wrong: marks, the solution, המשך', b.json('[document.querySelector("#q2 .scq-opt.wrong") !== null, document.querySelector("#q2 .scq-opt.correct") !== null, document.getElementById("q2-check").textContent.trim(), document.getElementById("q2-check").disabled]'),
     [true, true, 'המשך', false]);
  eq('01', 'nothing re-sent but initialized', resent(b), []);
  eq('01', 'the verdicts back (qResults)', b.json('XAPI_Q_RESULTS'), { '001/q1': false, '005/q1': true });
  b.exec('goTo(5);');
  eq('01', 'S5: the read card selected, המשך open', b.json('[document.querySelector(\'#s5 .option-card[data-value="read"]\').classList.contains("selected"), document.getElementById("s5-continue").disabled]'), [true, false]);
  ok('01', 'no console.error', b.errors.length === 0, b.errors.slice(0, 2).join(' | '));
  b.close();

  /* 01: the clip gate (§6.9.3) and the guided pick */
  b = await first('01', 'RF-01V');
  b.exec('__reset && __reset();');
  b.exec('goTo(1); goTo(2); __answer(2); goTo(3); goTo(4); goTo(5); goTo(6); fa3VidOpen();');
  ok('01', 'the clip ended is saved at once', b.state().payload.mc.vid === true);
  const g = b.json('GUIDED.find(function (x) { return x.q; })');
  b.exec('for (var n = 7; n <= ' + g.screen + '; n++) goTo(n); guidedAnswer(' + g.screen + ', document.querySelector(\'#g' + g.screen + ' .gc-opt[data-idx="' + ((g.q.correct + 1) % g.q.opts.length) + '"]\'));');
  ok('01', 'a guided pick is saved at once', b.state().payload.mc.guided[g.screen] === (g.q.correct + 1) % g.q.opts.length);
  b = await reload(b, '01', 'RF-01V');
  eq('01', 'lands on the guided screen, the pick marked, המשך open',
     b.json('[currentScreen, document.querySelector("#g' + g.screen + ' .gc-opt.chosen").dataset.idx, !!document.querySelector("#g' + g.screen + ' .gc-opt.correct"), document.getElementById("g' + g.screen + '-check").disabled]'),
     [g.screen, String((g.q.correct + 1) % g.q.opts.length), true, false]);
  b.exec('goTo(6);');
  eq('01', 'S6: the clip gate open', b.val('document.getElementById("s6-continue").disabled'), false);
  /* a NEW launch in the same tab: the producer's sessionStorage copy says "ended", the document does not exist */
  const sess = b.session();
  b.close();
  const fresh = {}; Object.keys(sess).filter(k => !/state|__test_statements/i.test(k)).forEach(k => { fresh[k] = sess[k]; });
  ok('01', 'the producer\'s sessionStorage flag is there', fresh['ar-fa3-vid-done'] === '1');
  b = H.boot('01', { search: SEARCH('RF-01NEW'), session: fresh });
  await b.ready;
  b.exec('goTo(1); goTo(2); goTo(3); goTo(4); goTo(5); goTo(6);');
  eq('01', 'a new launch: on S6 with the producer flag in sessionStorage, the gate is shut (the document decides)',
     b.json('[currentScreen, sessionStorage.getItem("ar-fa3-vid-done"), document.getElementById("s6-continue").disabled]'), [6, '1', true]);
  b.close();

  /* 02: the hangman gate and picture, an embedded pending answer, a finished scroll screen */
  b = await first('02', 'RF-02');
  b.exec('__reset && __reset();');
  b.exec('goTo(25); __answer(2501); __answer(2502); goTo(26); __answer(26);');
  ok('02', 'a checked answer is saved at once (the commit hook flushes, no navigation needed)', !!(b.state().payload.q[26] || {}).done, JSON.stringify(b.state().payload.q[26]));
  b.exec('goTo(27);');
  b.w.postMessage({ type: 'fa3-hangman-state', wrong: 3 }, '*');
  b.w.postMessage({ type: 'fa3-hangman', done: true }, '*');
  await H.sleep(60);
  ok('02', 'the game end is saved at once', JSON.stringify(b.state().payload.mc.hang) === '{"done":true,"wrong":3}', JSON.stringify(b.state().payload.mc));
  b = await reload(b, '02', 'RF-02');
  eq('02', 'lands on S27, המשך open', b.json('[currentScreen, document.getElementById("s27-continue").disabled]'), [27, false]);
  b.exec('goTo(28);');
  eq('02', 'S28: the learner\'s own hangman (3 errors)', b.val('document.querySelector("#q28 .fa3-hm-pic figcaption").textContent'), 'טעויות: 3 מתוך 6');
  b.exec('goTo(27); goTo(26); goTo(25);');
  eq('02', 'S25: both embedded questions finished, the scroll screen\'s המשך open', b.json('[quizState[2501].done, quizState[2502].done, document.getElementById("s25-continue").disabled]'), [true, true, false]);
  eq('02', 'nothing re-sent but initialized', resent(b), []);
  b.close();

  /* 03: an ended component (the stop on S36) reloads ended */
  b = await first('03', 'RF-03');
  b.exec('__reset && __reset();');
  const end = b.val('__run({ 33: "WW", 34: "WW" })');
  eq('03', 'stopped on S36', end, 'STOPPED@36');
  b = await reload(b, '03', 'RF-03');
  eq('03', 'reloads on S36 with the button shut', b.json('[currentScreen, document.getElementById("q36-check").disabled]'), [36, true]);
  b.exec('document.getElementById("q36-check").click(); navArrow(true); goTo(37);');
  eq('03', 'no way forward, nothing re-sent but initialized', [b.val('currentScreen'), resent(b)], [36, []]);
  b.close();

  /* 05: a typed value pending; 06: a finished component */
  b = await first('05', 'RF-05');
  b.exec('__reset && __reset(); goTo(44); goTo(45); var i = document.querySelector("#q4501 .vi-input"); i.value = "0.3"; quizInputChange(4501);');
  b = await reload(b, '05', 'RF-05');
  eq('05', 'S45: the typed value back, צדקתי? open', b.json('[currentScreen, document.querySelector("#q4501 .vi-input").value, document.getElementById("q4501-check").disabled]'), [45, '0.3', false]);
  b.close();
  b = await first('06', 'RF-06');
  b.exec('__reset && __reset();');
  eq('06', 'walks to its end', b.val('__run({})'), 'END@56');
  b = await reload(b, '06', 'RF-06');
  eq('06', 'reloads ended: S56, the end button shut, nothing re-sent', [b.val('currentScreen'), b.val('lastScreenButton().disabled'), resent(b)], [56, true, []]);
  ok('06', 'no console.error', b.errors.length === 0, b.errors.slice(0, 2).join(' | '));
  b.close();
  R.done();
})().catch(e => { console.error(e); process.exitCode = 2; });
