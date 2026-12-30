/* NOT DEPLOYED. Writes the live Kata round files of methodica-ar-math-func-algebric-03 (30.12.2026): the Hebrew unit's
   round set of 13.12.2026 with the Arabic ids and new learners, plus typed Arabic digits, the real hangman game
   and three Slow 4G rounds. Expected results are written by hand (the gates of _test/verify-report.js).
     node _test/kata-rounds/make-rounds.js [day, default 1230]   -> rounds/*.txt
     M720_LINK_TOOL=<New-KataLaunchLinks.ps1> M720_KATA_KEYFILE=<key file> [M720_HOST_RULES="MAP host ipv4"]
       node _test/kata-rounds/run-rounds.mjs <out folder> [round prefix ...]
   A re-run needs a new day (new learner ids), otherwise the learner has already finished. */
'use strict';
const fs = require('fs'), path = require('path');
const B64 = Buffer.from(fs.readFileSync(path.join(__dirname, '..', 'live-drive.js'), 'utf8')).toString('base64');
const LOAD = `(0, eval)(new TextDecoder().decode(Uint8Array.from(atob("${B64}"), function (c) { return c.charCodeAt(0); })))`;
const BASE = 'https://lomdot.education.gov.il/metodica/720/ar/math/func-algebric/03/methodica-ar-math-func-algebric-03-';
const DAY = process.argv[2] || '1230';
const OUT = path.join(__dirname, 'rounds'); fs.mkdirSync(OUT, { recursive: true });
const walk = (plans, opts) => `await __live.walk(${JSON.stringify(plans || {})}, ${JSON.stringify(opts || {})})`;
const until = n => walk({}, { until: n });
const END = (n, btn) => { const e = `@expect currentScreen === ${n} && ${btn || 'lastScreenButton()'}.disabled === true`; return ['@wait 1500', e, '@mark', '@reload', '@nonew', e]; };
const STOP = END(36, `document.getElementById('q36-check')`);
/* 02: a scroll on the ended scroll screen must not open its button again (Hebrew live round, 13.12) */
const SCROLL = [`document.querySelectorAll('.screen.active, .screen.active *').forEach(function (e) { if (e.scrollHeight > e.clientHeight + 4) { e.scrollTop = 0; e.scrollTop = 99999; } e.dispatchEvent(new Event('scroll')); })`, '@wait 800', '@expect lastScreenButton().disabled === true'];
const RELOAD = e => ['@wait 1500', '@mark', '@reload', '@nonew', '@expect ' + e, LOAD];
/* a first wrong pick comes back as a plain answer, without the red mark (70-platform.js _paintPending, as in Hebrew) */
const DONE = n => ['@wait 700', `@expect quizState[${n}].done === true && quizState[${n}].isCorrect !== false`];
const SNAP = ['@wait 6000', `sessionStorage.setItem('snap', __live.look())`, '@mark', '@reload', LOAD, `@expect __live.look() === sessionStorage.getItem('snap')`, '@print __live.look().slice(0, 300)', '@nonew'];
const first = n => `QUESTIONS.find(function (q) { return q.screen === ${n}; }).blanks[0].correct`;
/* the real player, driven over its own message channel: play and pause. The end is fa3VidOpen, what the player's ENDED
   calls: YouTube stops an automated browser after about 50 seconds. The real end was seen in an ordinary Chrome (30.12). */
const VIDEO = [`window.__yt = function (f, a) { fa3YtPost(document.getElementById('s6-yt'), { event: 'command', func: f, args: a || [] }); }`,
  '@expect currentScreen === 6 && document.getElementById("s6-continue").disabled === true',
  `@expect !/slxapi|Bearer|forigin/i.test(document.getElementById('s6-yt').src) && /enablejsapi=1/.test(document.getElementById('s6-yt').src)`,
  '@wait 5000', `__yt('playVideo')`, '@wait 6000', '@expect YT_STATE[6].t > 1', `__yt('pauseVideo')`, '@wait 1500', '@expect YT_STATE[6].open === false',
  `fa3VidOpen()`, '@expect document.getElementById("s6-continue").disabled === false'];
const R = {
  '01-RIGHT': { expect: 'true 1', steps: ['@expect currentScreen === 0', LOAD, until(9), `var s = document.querySelector('#q9 .dd-select'); s.value = ${first(9)}; s.dispatchEvent(new Event('change', { bubbles: true })); quizDropdownChange(9)`,
    ...RELOAD(`currentScreen === 9 && document.querySelector('#q9 .dd-select').value === ${first(9)} && document.getElementById('q9-check').disabled === true && quizState[7].done === true && window.rv2Path === 'read'`), walk(), ...END(23)] },
  '01-WRONG': { expect: 'true 0', steps: [LOAD, walk({ 2: 'WW', 7: 'WW', 9: 'WW', 10: 'WW', 22: 'WW', 23: 'WW' }), ...END(23)] },
  '01-VIDEO': { expect: 'true 0.5', steps: [LOAD, walk({}, { path: 'video', until: 6 }), ...VIDEO, walk({}, { path: 'video' }), ...END(23)] },
  '02-RIGHT': { expect: 'true 1', steps: [LOAD, until(25), `__live.ans(2501, true)`, ...DONE(2501), ...RELOAD('currentScreen === 25 && quizState[2501].done === true && quizState[2502].done === false'),
    until(28), '@expect window.lomdaState.hangmanDone === true', `@expect /1/.test(document.querySelector('#q28 .fa3-hm-pic figcaption').textContent)`, until(31), `__live.reverse(3101)`, ...DONE(3101), walk(), ...SCROLL, ...END(31)] },
  '02-K': { expect: 'true 0.8', steps: [LOAD, walk({ 26: 'WW' }), ...SCROLL, ...END(31)] },
  '02-K1': { expect: 'false 0.6', steps: [LOAD, walk({ 26: 'WW', 3102: 'WW' }), ...SCROLL, ...END(31)] },
  '03-RIGHT': { expect: 'true 1', steps: [LOAD, until(35), ...RELOAD('currentScreen === 35 && quizState[34].done === true'), `__live.ans(3501, true)`, ...DONE(3501), `__live.reverse(3502)`, ...DONE(3502), walk(), ...END(39)] },
  '03-K': { expect: 'true 0.75', steps: [LOAD, walk({ 33: 'WW' }), ...END(39)] },
  '03-MOE': { expect: 'true 0.75', steps: [LOAD, walk({ 33: 'WW', 3801: 'WW', 3802: 'WW', 39: 'WW' }), ...END(39)] },
  '03-STOP': { expect: 'false 0.5', steps: [LOAD, walk({ 33: 'WW', 3502: 'WW' }), ...STOP] },
  '04-RIGHT': { expect: 'true', steps: [LOAD, until(41), ...RELOAD('currentScreen === 41'), walk(), ...END(42)] },
  '05-RIGHT': { expect: 'true 1', steps: [LOAD, until(45), `var i = document.querySelector('#q4501 .vi-input'); i.value = '\u0660\u066b\u0663'; i.dispatchEvent(new Event('input', { bubbles: true })); quizInputChange(4501)`,
    ...RELOAD(`currentScreen === 45 && document.querySelector('#q4501 .vi-input').value === '0.3' && document.getElementById('q4501-check').disabled === false`), `__live.arabic(4501)`, ...DONE(4501), walk(), ...END(51)] },
  '05-K': { expect: 'true 0.75', steps: [LOAD, walk({ 4402: 'WW' }), ...END(51)] },
  '05-K1': { expect: 'false 0.5', steps: [LOAD, walk({ 4402: 'WW', 4501: 'WW' }), ...END(51)] },
  '06-RIGHT': { expect: 'true 1', steps: [LOAD, until(55), ...RELOAD('currentScreen === 55 && quizState[54].done === true'), walk(), ...END(56)] },
  '06-K': { expect: 'true 0.75', steps: [LOAD, walk({ 56: 'WW' }), ...END(56)] },
  '06-K1': { expect: 'false 0.5', steps: [LOAD, walk({ 55: 'WW', 56: 'WW' }), ...END(56)] },
  '07-RIGHT': { expect: 'true 1', steps: [LOAD, until(58), `__live.ans(5801, true)`, ...DONE(5801), ...RELOAD('currentScreen === 58 && quizState[5801].done === true && quizState[5802].done === false'), `__live.arabic(5802)`, ...DONE(5802), walk(), ...END(59)] },
  '07-K': { expect: 'true 0.75', steps: [LOAD, walk({ 5802: 'WW' }), ...END(59)] },
  '07-K1': { expect: 'false 0.5', steps: [LOAD, walk({ 5802: 'WW', 5804: 'WW' }), ...END(59)] },
  '01-SLOW4G': { net: 1, expect: 'none', steps: [LOAD, until(10), ...SNAP] },
  '03-SLOW4G': { net: 1, expect: 'none', steps: [LOAD, until(34), `__live.ans(34, false)`, ...RELOAD('currentScreen === 34 && quizState[33].done === true && quizState[34].done === false && quizState[34].attempts === 1'), `__live.ans(34, true)`, ...DONE(34)] },
  '06-SLOW4G': { net: 1, expect: 'true 1', steps: [LOAD, walk(), ...END(56)] },
};
for (const k of Object.keys(R)) { const r = R[k];
  fs.writeFileSync(path.join(OUT, `ar-fa03-${k}.txt`), [`# comp ${BASE}${k.slice(0, 2)}/`, `# student M720-QA-FA03-AR${k.replace('-', '')}-${DAY}`, `# expect ${r.expect}`, ...(r.net ? ['# net slow4g'] : []), ...r.steps].join('\n') + '\n'); }
console.log(Object.keys(R).length + ' rounds, learners …-' + DAY);
