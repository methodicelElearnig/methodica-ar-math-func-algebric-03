/* ═══════════════════ the statements — methodica-ar-math-func-algebric-03 ═══════════════════
   NOT DEPLOYED. jsdom + harness.js (the real boot, the stub library) + drive.js (the scripted learner).

   Every component walked:
     - all right: one answered.last per question, its response EXACTLY Kata's pattern (_test/kata-patterns.json),
       every item opened and closed in order, the component completed once with the expected result;
     - at the gate edges (Vadim 13.12.26, docs-and-tools/CATALOGUE-MAP.md): 02 >= 4 of 5 items, 03 >= 3 of the first
       4 (stop on S36), 05 >= 3 of 4 items, 06 / 07 >= 3 of 4 parts; 01 success with its score, 04 success, no
       score. THE EXPECTED RESULTS ARE WRITTEN HERE BY HAND, never read back from the page.
   Plus: a two-attempt question wrong then right (answered, then answered.last), a hint opened twice (one
   requested), the S5 learning-path choice and the S6 / S8 switches (§6.3a), the S6 YouTube state machine
   (§6.9.2), the engine hooks' placement.

   Run:  NODE_PATH=%LOCALAPPDATA%/lomda-test-tf/node_modules node _test/verify-report.js [component]
*/
'use strict';
const fs = require('fs');
const path = require('path');
const H = require('./harness');
const DRIVE = require('./drive');
const R = H.makeReporter('verify-report');
const { ok, eq } = R;
const PATS = JSON.parse(fs.readFileSync(path.join(__dirname, 'kata-patterns.json'), 'utf8'));
const ONLY = process.argv[2];

/* hand-written: [component, plans, expected end, expected component result] */
const CASES = [
  ['01', {}, 'END@23', { s: true, sc: 1 }],
  ['01', { 2: 'W' }, 'END@23', { s: true, sc: 5 / 6 }],
  ['02', {}, 'END@31', { s: true, sc: 1 }],
  ['02', { 26: 'W' }, 'END@31', { s: true, sc: 0.8 }],
  ['02', { 26: 'W', 3102: 'WW' }, 'END@31', { s: false, sc: 0.6 }],
  ['03', {}, 'END@39', { s: true, sc: 1 }],
  ['03', { 39: 'W' }, 'END@39', { s: true, sc: 1 }],
  ['03', { 33: 'WW', 3801: 'WW', 3802: 'WW', 39: 'WW' }, 'END@39', { s: true, sc: 3 / 4 }],
  ['03', { 33: 'WW' }, 'END@39', { s: true, sc: 3 / 4 }],
  ['03', { 33: 'WW', 3502: 'W' }, 'STOPPED@36', { s: false, sc: 2 / 4 }],
  ['04', {}, 'END@42', { s: true, sc: null }],
  ['05', {}, 'END@51', { s: true, sc: 1 }],
  ['05', { 4402: 'WW' }, 'END@51', { s: true, sc: 0.75 }],
  ['05', { 4402: 'WW', 4501: 'WW' }, 'END@51', { s: false, sc: 0.5 }],
  ['06', {}, 'END@56', { s: true, sc: 1 }],
  ['06', { 56: 'W' }, 'END@56', { s: true, sc: 0.75 }],
  ['06', { 56: 'W', 55: 'W' }, 'END@56', { s: false, sc: 0.5 }],
  ['07', {}, 'END@59', { s: true, sc: 1 }],
  ['07', { 5802: 'WW' }, 'END@59', { s: true, sc: 0.75 }],
  ['07', { 5802: 'WW', 5804: 'WW' }, 'END@59', { s: false, sc: 0.5 }],
];
/* questions per component (= metadata), and item count */
const NQ = { '01': 6, '02': 7, '03': 8, '04': 0, '05': 11, '06': 4, '07': 4 };
const ITEMS = { '01': 9, '02': 5, '03': 6, '04': 1, '05': 4, '06': 1, '07': 1 };

const short = id => String(id || '').replace(/\/$/, '').split('/').pop();
const qkey = s => { const p = String(s.opts.questionId).replace(/\/$/, '').split('/'); return p[p.length - 2].split('-03-').pop() + '/' + p[p.length - 1]; };
const near = (a, b) => (a == null && b == null) || (a != null && b != null && Math.abs(a - b) < 1e-9);

async function walk(c, plans) {
  const b = H.boot(c, { search: '?slxapi=1&registration=REG-VR-' + c + '-' + Math.random().toString(36).slice(2) + '&xapiLib=../_test/xapi-720-l.js' });
  await b.ready;
  b.exec(DRIVE);
  const n0 = b.stmts().length;
  const end = b.val('__run(' + JSON.stringify(plans) + ')');
  await H.sleep(50);
  return { b, end, st: b.stmts().slice(n0) };
}

(async () => {
  for (const [c, plans, wantEnd, want] of CASES) {
    if (ONLY && ONLY !== c) continue;
    const tag = c + ' ' + JSON.stringify(plans);
    const { b, end, st } = await walk(c, plans);
    eq(tag, 'the walk ends where expected', end, wantEnd);
    const comp = st.filter(s => s.verb === 'completed' && s.objectType === 'onlinelesson');
    eq(tag, 'one component completed', comp.length, 1);
    const r = comp[0] && comp[0].result || {};
    ok(tag, 'component result success = ' + want.s + ', scaled = ' + want.sc,
       r.success === want.s && near(r.score ? r.score.scaled : null, want.sc), JSON.stringify(r));
    const last = st.filter(s => s.verb === 'answered.last');
    const right = !Object.keys(plans).length;
    if (right) {
      eq(tag, 'one answered.last per question', last.length, NQ[c]);
      eq(tag, 'no answered before the last (all right first time)', st.filter(s => s.verb === 'answered').length, 0);
      const keys = last.map(qkey);
      eq(tag, 'every question answered once', new Set(keys).size, NQ[c]);
      last.forEach(s => {
        const k = qkey(s), pats = PATS[k];
        ok(tag, k + ': success, response = Kata pattern', s.result.success === true && Array.isArray(pats) && pats.includes(s.result.response),
           JSON.stringify(s.result.response) + ' vs ' + JSON.stringify(pats));
      });
      /* the component is opened before (in boot) - here every item is closed once */
      const closed = st.filter(s => s.verb === 'completed' && s.objectType !== 'onlinelesson').map(s => short(s.objectId));
      ok(tag, 'items completed, each once, in order', closed.length === new Set(closed).size && closed.join() === [...closed].sort().join(), closed.join(' '));
      if (c !== '01') eq(tag, 'every item completed', closed.length, ITEMS[c]);
    }
    ok(tag, 'component completed is the last statement', st.length && st[st.length - 1] === comp[0]);
    if (wantEnd.startsWith('STOPPED')) {
      ok(tag, 'stopped: S37-S39 never opened, the stop button shut',
         !st.some(s => /03-03-00[56]/.test(String(s.objectId))) && b.val('document.getElementById("q36-check").disabled') === true);
      b.exec('goTo(37); navArrow(true);');
      eq(tag, 'stopped: no way forward, nothing more sent', [b.val('currentScreen'), b.stmts().length], [36, b.stmts().length]);
    } else if (c !== '04') {
      ok(tag, 'the end button is shut after completed', b.val('lastScreenButton().disabled') === true);
      /* a scroll screen's own gate runs on every scroll: it must not re-open the ended button (live round 02, 13.12) */
      const sc = b.val('(function () { var s = document.querySelector(".screen.active .cm-ss-scroll, .screen.active .p3-scroll"); if (!s) return false; s.dispatchEvent(new Event("scroll")); cmSSGate(currentScreen); return true; })()');
      if (sc) ok(tag, 'a scroll on the ended scroll screen keeps its button shut', b.val('lastScreenButton().disabled') === true);
    }
    ok(tag, 'no console.error', b.errors.length === 0, b.errors.slice(0, 2).join(' | '));
    b.close();
  }

  if (!ONLY || ONLY === '02') {
    /* wrong then right on a two-attempt question; the hint opened twice is reported once */
    const b = H.boot('02', { search: '?slxapi=1&registration=REG-VR-H&xapiLib=../_test/xapi-720-l.js' });
    await b.ready; b.exec(DRIVE);
    b.exec('goTo(25); goTo(26); goTo(27); goTo(28);');
    const n0 = b.stmts().length;
    b.exec('quizOpenHint(28); quizCloseHint(); quizOpenHint(28); quizCloseHint(); __ans(28, false);');
    const wrongResp = b.stmts().slice(n0).filter(s => s.verb === 'answered').map(s => s.result.response)[0];
    b.exec('__ans(28, true);');
    const st = b.stmts().slice(n0);
    eq('02 S28', 'hint ×2 → one requested; wrong → answered; right → answered.last', st.map(s => s.verb), ['requested.1', 'answered', 'answered.last']);
    ok('02 S28', 'the wrong response is the WRONG pick (reported before any marking)', wrongResp && wrongResp !== st[2].result.response && !!wrongResp, String(wrongResp));
    b.close();
  }

  if (!ONLY || ONLY === '01') {
    /* the learning path and the YouTube state machine */
    const b = H.boot('01', { search: '?slxapi=1&registration=REG-VR-P&xapiLib=../_test/xapi-720-l.js' });
    await b.ready; b.exec(DRIVE);
    b.exec('goTo(1); goTo(2); __answer(2); goTo(3); goTo(4); goTo(5);');
    let n0 = b.stmts().length;
    b.exec('rv2SelectPath(document.querySelector(\'#s5 .option-card[data-value="video"]\')); rv2SelectPath(document.querySelector(\'#s5 .option-card[data-value="read"]\'));');
    eq('01 path', 'picking cards sends nothing', b.stmts().length, n0);
    b.exec('document.getElementById("s5-continue").click();');
    let sel = b.stmts().slice(n0).filter(s => s.verb === 'selected');
    ok('01 path', 'המשך on S5 sends one selected: learning-type, response text (the reading item\'s mediaFormat), the component',
       sel.length === 1 && sel[0].result.response === 'text' && sel[0].objectType === 'onlinelesson' && JSON.stringify(sel[0].opts).includes('learning-type'), JSON.stringify(sel));
    eq('01 path', 'the read path lands on S7', b.val('currentScreen'), 7);
    b.exec('__answer(7); goTo(8);');
    n0 = b.stmts().length;
    b.exec('document.querySelector(\'#s8 .mode-seg[onclick="goTo(6)"]\').click();');
    let after = b.stmts().slice(n0);
    ok('01 path', 'the S8 switch to video: selected video, then 004 opened, 005 NOT completed',
       after.some(s => s.verb === 'selected' && s.result.response === 'video') && !after.some(s => s.verb === 'completed') && b.val('currentScreen') === 6,
       after.map(s => s.verb + ' ' + short(s.objectId)).join(', '));
    n0 = b.stmts().length;
    b.exec('document.querySelector(\'#s6 .mode-seg.is-active\').click();');
    eq('01 path', 'the active tab sends nothing', b.stmts().length, n0);
    /* YouTube: playing, paused, playing, ended, playing, leave */
    b.exec('ytOnState(6, 1, 1); ytOnState(6, 1, 2); ytOnState(6, 2, 3); ytOnState(6, 1, 4); ytOnState(6, 0, 9); ytOnState(6, 2, 9); ytOnState(6, 1, 0);');
    const yt = b.stmts().slice(n0).filter(s => s.verb === 'played' || s.verb === 'paused');
    eq('01 youtube', 'played, paused, played, (ended: nothing), played', yt.map(s => s.verb), ['played', 'paused', 'played', 'played']);
    ok('01 youtube', 'every video statement names item 004', yt.every(s => short(s.objectId) === 'methodica-ar-math-func-algebric-03-01-004'));
    n0 = b.stmts().length;
    b.exec('document.getElementById("s6-yt").dataset.shown = "1"; document.querySelector(\'#s6 .mode-seg[onclick="goTo(7)"]\').click();');
    after = b.stmts().slice(n0);
    eq('01 youtube', 'leaving with an open played: paused first, then the switch (selected text), nothing completed',
       after.map(s => s.verb), ['paused', 'selected', 'initialized']);
    ok('01 youtube', 'the embed src carries the origin only, never the launch query',
       !/registration|REG-VR/.test(b.val('document.getElementById("s6-yt").getAttribute("src") || ""')) &&
       /origin=/.test(b.val('document.getElementById("s6-yt").getAttribute("src") || ""')));
    ok('01', 'no console.error', b.errors.length === 0, b.errors.slice(0, 2).join(' | '));
    b.close();
  }

  /* the hooks sit where they must (source shape) */
  const qe = fs.readFileSync(path.join(H.BASE, 'unit-js', 'quiz-engine.js'), 'utf8');
  const check = (qe.split('function quizCheck(')[1] || '').split('\nfunction ')[0];
  ok('hooks', 'onQuizAnswered runs after the verdict and before any marking',
     check.indexOf('onQuizAnswered') > check.indexOf('st.wasCorrect = correct') && check.indexOf('onQuizAnswered') < check.indexOf('quizMarkOutcome'));
  ok('hooks', 'onQuizCommitted is the last thing quizCheck does', check.lastIndexOf('onQuizCommitted') > check.lastIndexOf('quizMarkRetry'));
  const hint = (qe.split('function quizOpenHint(')[1] || '').split('\nfunction ')[0];
  ok('hooks', 'onQuizHint runs after the done-guard', hint.indexOf('onQuizHint') > hint.indexOf('if (st.done) return;'));
  R.done();
})().catch(e => { console.error(e); process.exitCode = 2; });
