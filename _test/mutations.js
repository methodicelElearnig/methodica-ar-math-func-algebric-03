/* ═══════════════════ negative tests — methodica-ar-math-func-algebric-03 ═══════════════════
   NOT DEPLOYED. Each mutation breaks ONE thing in the real source; the suite named beside it must then
   FAIL (exit code not 0). A suite that still passes is reported here as a hole. Every file is restored,
   also when a run throws. Do not run it with uncommitted work in the mutated files open in an editor.
   Runner from methodica-science-materials-climate-02/_test/mutations.js (2026-12-13); the list is this unit's.

   Run:  NODE_PATH=%LOCALAPPDATA%/lomda-test-tf/node_modules node _test/mutations.js [filter]
*/
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const BASE = path.join(__dirname, '..');
const U = 'methodica-ar-math-func-algebric-03';
const FILTER = process.argv[2] || '';
const RPT = 'verify-report.js', META = 'verify-metadata.js', RES = 'resume-flow.js', WG = 'write-guard.js';
const PLAT = 'unit-js/70-platform.js', ENG = 'unit-js/quiz-engine.js', QS = 'unit-js/questions.js';

/* [name, file, find (string, once) | null = a coded mutation, replace, suite, suite argument] */
const M = [
  /* ── reporting ── */
  ['the answered hook taken out of quizCheck', ENG, 'try { onQuizAnswered(screen, q, st, correct); }', 'try { /* gone */ }', RPT, '02'],
  ['the hint hook taken out', ENG, 'try { onQuizHint(screen); }', 'try { /* gone */ }', RPT, '02'],
  ['the commit hook taken out of quizCheck', ENG, 'try { onQuizCommitted(screen); }', 'try { /* gone */ }', RES, ''],
  ['a statement row reported with the other pill', PLAT, "if (v && t !== -1) prs.push({ source: i, target: labels[t] }); });", "if (v && t !== -1) prs.push({ source: i, target: labels[1 - t] }); });", RPT, '02'],
  ['a drop reported on the mirrored zone', PLAT, "pairs.push({ source: z, target: _text((q.tokens || [])[Number(t)]) });", "pairs.push({ source: q.zones.length - 1 - z, target: _text((q.tokens || [])[Number(t)]) });", RPT, '02'],
  ['performance steps reversed', PLAT, 'steps: vals.slice(),', 'steps: vals.slice().reverse(),', RPT, '01'],
  ['a choice reported one option off', PLAT, "if (q.type === 'single') return { choices: st.selected ? [_optIndex(q, st.selected)] : [] };", "if (q.type === 'single') return { choices: st.selected ? [(_optIndex(q, st.selected) + 1) % q.options.length] : [] };", RPT, '03'],
  ['02 passes at 3 of 5', U + '-02/script.js', 'var PART_PASS = { need: 4,', 'var PART_PASS = { need: 3,', RPT, '02'],
  ['03 has no stop', U + '-03/script.js', 'var XAPI_STOP = { at: 36, need: PART_PASS.need, sets: _C03_GATE };', 'var XAPI_STOP = null;', RPT, '03'],
  ['03 stops one screen late', U + '-03/script.js', 'var XAPI_STOP = { at: 36,', 'var XAPI_STOP = { at: 37,', RPT, '03'],
  ['03 scores the harder pair too', U + '-03/script.js', 'var PART_PASS = { need: 3, sets: _C03_GATE };', "var PART_PASS = { need: 3, sets: _C03_GATE.concat([['005/q1', '005/q2'], ['006/q1']]) };", RPT, '03'],
  ['05 passes at 2 of 4', U + '-05/script.js', 'var PART_PASS = { need: 3,', 'var PART_PASS = { need: 2,', RPT, '05'],
  ['06 passes at 2 of 4', U + '-06/script.js', 'var PART_PASS = { need: 3,', 'var PART_PASS = { need: 2,', RPT, '06'],
  ['07 needs all 4', U + '-07/script.js', 'var PART_PASS = { need: 3,', 'var PART_PASS = { need: 4,', RPT, '07'],
  ['a scroll re-opens the ended button', PLAT, "    try { restoreEndedButton(); } catch (e) { console.error('[resume] ended button after cmSSGate', e); }", '', RPT, '02'],
  ['the component end does not shut its button', PLAT, 'try { xapiEndComponent(res, lastScreenButton()); }', 'try { xapiEndComponent(res, null); }', RPT, '06'],
  /* ── learning path, YouTube ── */
  ['S5 המשך sends no selected', PLAT, "if (window.rv2Path === 'video' || window.rv2Path === 'read') xapiSelectedLearningType(window.rv2Path);", '/* gone */', RPT, '01'],
  ['a switch closes the item it leaves', PLAT, '  xapiPathSwitch();\n  xapiSelectedLearningType(path);', '  xapiSelectedLearningType(path);', RPT, '01'],
  ['the read path reports the video mediaFormat', U + '-01/script.js', "read: { item: '005', mediaFormat: 'text' }", "read: { item: '005', mediaFormat: 'video' }", META, ''],
  ['played sent on every PLAYING', PLAT, "if (state === 1) { if (st.open) return; st.open = true;", "if (state === 1) { st.open = true;", RPT, '01'],
  ['the switch off S6 does not close the open played first', PLAT, "if (currentScreen === 6 && typeof ytLeave === 'function') { var yf = document.getElementById('s6-yt'); if (yf) ytLeave(yf); }", '/* gone */', RPT, '01'],
  ['the YouTube embed gets the launch URL', PLAT, "u += '&origin=' + encodeURIComponent(window.location.origin);", "u += '&origin=' + encodeURIComponent(window.location.href);", RPT, '01'],
  /* ── resume ── */
  ['the flips not saved', PLAT, '  if (inPart(3)) mc.flip = _copy(mcFlipState.flipped);\n', '', RES, ''],
  ['the clip gate taken from sessionStorage on a new launch', PLAT, "try { if (/[?&]registration=/.test(location.search) && typeof fa3VidDone !== 'undefined') fa3VidDone = false; } catch (e) {}", '/* gone */', RES, ''],
  ['the guided pick not painted', PLAT, '  if (guidedState[n]) _guidedPaint(n);\n', '', RES, ''],
  ['the hangman end not restored', PLAT, '    if (mc.hang.done) window.lomdaState.hangmanDone = true;\n', '', RES, ''],
  ['a guided pick not flushed at once', PLAT, "_wrapAfter('guidedAnswer', function () { onUnitState(true); });", '', RES, ''],
  ['embedded questions not repainted', PLAT, '  emb.forEach(function (x) { if (document.getElementById(\'q\' + x.screen)) paintQuestion(x.screen, x); });\n', '', RES, ''],
  ['the verdicts not restored', PLAT, "    Object.keys(st.qResults).forEach(function (k) { XAPI_Q_RESULTS[k] = !!st.qResults[k]; });\n", '', RES, ''],
  ['a write before the restore', 'unit-js/40-resume.js', null, null, WG, ''],
  /* ── catalogue, boot ── */
  ['two options swapped in questions.js', QS, null, null, META, ''],
  ['an engine key changed in questions.js', QS, null, null, META, ''],
  ['a catalogue key changed', 'metadata/' + U + '-01.json', null, null, META, ''],
  ['a YouTube embed loads at boot', U + '-01/index.html', null, null, WG, ''],
  /* ── the Arabic twin's own rules (29.12.26) ── */
  ['a Hebrew word on a screen', U + '-04/index.html', '</body>', '<p>\u05e9\u05dc\u05d5\u05dd</p></body>', 'verify-arabic.js', '', '04'],
  ['Arabic digits not mapped in the number box', ENG, ".replace(/[\\u0660-\\u0669]/g, d => d.charCodeAt(0) - 0x0660)", '', 'verify-arabic.js', '', '05'],
  ['direction marks reach the answer', 'unit-js/20-xapi.js', ".replace(_XAPI_BIDI, '')", '', 'verify-arabic.js', '', '01'],
  ['a pattern id of the Hebrew twin', 'unit-js/10-identity.js', "metodica/720/ar/math/func-algebric/03/'", "metodica/720active/math/func-algebric/03/'", META, ''],
  ['a template image eager', QS, '<span class="if3-imgopt"><img loading="lazy" src=', '<span class="if3-imgopt"><img src=', WG, ''],
];

function once(src, find, file) {
  if (src.split(find).length !== 2) throw new Error('"' + find.slice(0, 60) + '" is not in ' + file + ' exactly once');
}
function mutate(name, file, find, repl) {
  const p = path.join(BASE, file);
  const src = fs.readFileSync(p, 'utf8');
  let out;
  if (name === 'two options swapped in questions.js') {
    /* swap the two image options of S22 (ids kept, so the key still points at the right picture) */
    const i = src.indexOf('screen: 22,'), a = src.indexOf("{ id: 'a'", i), b = src.indexOf("{ id: 'b'", a), e = src.indexOf('\n', b);
    if (i < 0 || a < 0 || b < 0 || e < 0) throw new Error('S22 options not found');
    const la = src.slice(a, src.indexOf('\n', a)), lb = src.slice(b, e);
    out = src.slice(0, a) + lb + src.slice(a + la.length, b) + la + src.slice(e);
  } else if (name === 'an engine key changed in questions.js') {
    const i = src.indexOf('screen: 34,'), k = src.indexOf("correct: 'c'", i);
    if (i < 0 || k < 0 || k - i > 1500) throw new Error('S34 key not found');
    out = src.slice(0, k) + "correct: 'a'" + src.slice(k + "correct: 'c'".length);
  } else if (name === 'a catalogue key changed') {
    const m = JSON.parse(src);
    m.subContent[0].questions[0].correctAnswers = [m.subContent[0].questions[0].answers[0]];
    out = JSON.stringify(m, null, 2) + '\n';
  } else if (name === 'a write before the restore') {
    /* scheduleResumeSave loses its _resumeReady guard */
    const f = 'function scheduleResumeSave() {\n  if (!RESUME_ENABLED || !_resumeReady || _restoring || _resumeReadFailed) return;';
    once(src, f, file);
    out = src.replace(f, 'function scheduleResumeSave() {\n  if (!RESUME_ENABLED || _restoring || _resumeReadFailed) return;');
  } else if (name === 'a YouTube embed loads at boot') {
    const f = '<iframe id="s6-yt" class="fa3-yt" data-src=';
    if (src.indexOf(f) === -1) throw new Error('embed not found');
    out = src.replace(f, '<iframe id="s6-yt" class="fa3-yt" src=');
  } else {
    once(src, find, file);
    out = src.replace(find, repl);
  }
  fs.writeFileSync(p, out);
  return () => fs.writeFileSync(p, src);
}

let holes = 0, ran = 0;
/* SHARD=i/n runs every n-th mutation: one COPY of the repo per shard, never two shards in one tree */
const [SI, SN] = (process.env.SHARD || '0/1').split('/').map(Number);
for (const [mi, [name, file, find, repl, suite, arg, comps]] of M.entries()) {
  if (mi % SN !== SI) continue;
  if (FILTER && name.indexOf(FILTER) === -1 && suite.indexOf(FILTER) === -1) continue;
  let restore = null, verdict;
  try {
    restore = mutate(name, file, find, repl);
    const r = spawnSync(process.execPath, [path.join(__dirname, suite)].concat(arg ? [arg] : []), { cwd: BASE, env: Object.assign({}, process.env, comps ? { COMPS: comps } : {}), encoding: 'utf8', timeout: 600000 });
    const m = /(\d+) passed, (\d+) failed/.exec(r.stdout || '');
    verdict = (r.status !== 0 && m && Number(m[2]) > 0) ? 'caught (' + m[2] + ' failed)' : (r.status !== 0 ? 'caught (the suite crashed: exit ' + r.status + ')' : 'NOT CAUGHT');
  } catch (e) {
    verdict = 'NOT RUN: ' + e.message;
  } finally {
    if (restore) restore();
  }
  ran++;
  if (!/^caught/.test(verdict)) holes++;
  console.log((/^caught/.test(verdict) ? '  ok   ' : '  HOLE ') + name + '  ->  ' + suite + (arg ? ' ' + arg : '') + ': ' + verdict);
}
console.log('\nmutations: ' + (ran - holes) + ' caught, ' + holes + ' not caught, of ' + ran);
process.exitCode = holes ? 1 : 0;
