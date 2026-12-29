/* ═══════════════════ the catalogue contract — methodica-ar-math-func-algebric-03 ═══════════════════
   NOT DEPLOYED. jsdom + harness.js: each component booted, its maps held against metadata/ and Kata's patterns.

   ids (component, items, unit) · SCREEN_TO_SUBCONTENT covers the part's range and names only catalogue items ·
   XAPI_QMAP maps every catalogue question exactly once to a question of this part, of a compatible type, with the
   catalogue's shape (options = answers in order, rows / blanks = sources / steps) · the right answer, built
   through the response layer from a right state, equals Kata's pattern (no walking) · XAPI_EVAL_ITEMS = the items
   with questions · the gates against the opening screens' numbers (written here by hand) · the learning paths
   and the YouTube item against the catalogue's mediaFormat.

   Run:  NODE_PATH=%LOCALAPPDATA%/lomda-test-tf/node_modules node _test/verify-metadata.js
*/
'use strict';
const fs = require('fs');
const path = require('path');
const H = require('./harness');
const R = H.makeReporter('verify-metadata');
const { ok, eq } = R;
const PATS = JSON.parse(fs.readFileSync(path.join(__dirname, 'kata-patterns.json'), 'utf8'));
const PREFIX = 'https://lomdot.education.gov.il/metodica/720/ar/math/func-algebric/03/';

/* engine type -> catalogue types it may report as */
const TYPES = { single: ['choice'], statement: ['matching'], dropdown: ['matching', 'performance', 'choice'], dnd: ['matching'], 'value-input': ['numeric'] };
/* hand-written gates (Vadim 13.12.26) and the numbers the opening screen must show */
const GATES = {
  '02': { need: 4, sets: 5, gateSets: 5, text: ['5 أسئلة', '4 أسئلة على الأقل'] },
  '03': { need: 3, sets: 4, gateSets: 4, extra: ['005/q1', '005/q2', '006/q1'], stop: 36, text: ['4 أسئلة', '3 أسئلة أو أكثر'] },
  '05': { need: 3, sets: 4, gateSets: 4, text: ['4 أسئلة'] },
  '06': { need: 3, sets: 4, gateSets: 4, text: ['4 بنود', '3 منها على الأقل'] },
  '07': { need: 3, sets: 4, gateSets: 4, text: [] },
};
const norm = s => String(s).normalize('NFC').replace(/[׳’ʼ]/g, "'").replace(/[\s\-־]+/g, ' ').trim();

(async () => {
  eq('unit', 'unit id = the bare slug', H.unitMetadata().id, H.UNIT);
  for (const c of H.COMPONENTS) {
    const meta = H.metadata(c);
    const b = H.boot(c);
    await b.ready;
    const slug = H.PART_DIR(c);
    eq(c, 'XAPI_COMP_ID = metadata id', b.val('XAPI_COMP_ID'), meta.id);
    eq(c, 'XAPI_ID_PREFIX', b.val('XAPI_ID_PREFIX'), PREFIX);
    eq(c, 'XAPI_UNIT_ID', b.val('window.XAPI_UNIT_ID'), H.UNIT);
    const items = meta.subContent.map(it => it.id.replace(/\/$/, '').split('-').pop());
    meta.subContent.forEach((it, i) => eq(c, 'item ' + items[i] + ' id', b.val('xapiItemId("' + items[i] + '")'), it.id));

    /* the screen map */
    const s2s = b.json('SCREEN_TO_SUBCONTENT');
    const [a, z] = H.RANGE[c];
    for (let n = a; n <= z; n++) ok(c, 'S' + n + ' is mapped', !!s2s[n]);
    Object.keys(s2s).forEach(k => ok(c, 'S' + k + ' maps to a catalogue item', items.includes(s2s[k][0]), s2s[k][0]));
    items.forEach(it => ok(c, 'item ' + it + ' has a screen', Object.values(s2s).some(v => v[0] === it)));
    const order = Object.keys(s2s).map(Number).sort((x, y) => x - y).map(k => s2s[k][0]);
    ok(c, 'items appear in catalogue order along the screens', order.join() === [...order].sort().join(), order.join(' '));

    /* the question map */
    const qmap = b.json('XAPI_QMAP');
    const metaQs = [];
    meta.subContent.forEach((it, i) => (it.questions || []).forEach(q => metaQs.push({ item: items[i], qk: q.questionId.replace(/\/$/, '').split('/').pop(), q })));
    eq(c, 'one map entry per catalogue question', Object.keys(qmap).length, metaQs.length);
    metaQs.forEach(m => {
      const hits = Object.keys(qmap).filter(s => qmap[s][0] === m.item && qmap[s][1] === m.qk);
      eq(c, m.item + '/' + m.qk + ' mapped exactly once', hits.length, 1);
      if (hits.length !== 1) return;
      const n = Number(hits[0]);
      const q = b.json('(function(){ var q = QUESTIONS.find(function (x) { return x.screen === ' + n + '; }); return q ? { type: q.type, embedIn: q.embedIn, opts: (q.options || []).map(function (o) { var d = document.createElement("div"); d.innerHTML = o.html || o.label || ""; return d.textContent; }), rows: (q.statements || []).length, blanks: (q.blanks || []).length, zones: (q.zones || []).length, inputs: (q.correctInputs || []).length } : null; })()');
      if (!ok(c, 'S' + n + ' is a question of this part', q && b.val('inPart(' + (q && q.embedIn !== undefined ? q.embedIn : n) + ')') === true)) return;
      const t = m.q.questionType;
      ok(c, 'S' + n + ' ' + q.type + ' may report as ' + t, (TYPES[q.type] || []).includes(t));
      const src = m.q.answers && m.q.answers.source, steps = Array.isArray(m.q.correctAnswers) ? m.q.correctAnswers.filter(x => x && x.stepId != null) : [];
      if (q.type === 'single') {
        eq(c, 'S' + n + ' options = answers', q.opts.length, m.q.answers.length);
        q.opts.forEach((o, i) => ok(c, 'S' + n + ' option ' + i + ' is answers[' + i + ']',
          norm(o).startsWith(norm(m.q.answers[i]).split(/[/(]/)[0].replace(/,\d+$/, '').slice(0, 12)) || norm(m.q.answers[i]).startsWith(norm(o).slice(0, 12)),
          JSON.stringify([o, m.q.answers[i]])));
      }
      if (q.type === 'statement') eq(c, 'S' + n + ' rows = sources', q.rows, src.length);
      if (q.type === 'dnd') eq(c, 'S' + n + ' zones = sources', q.zones, src.length);
      if (q.type === 'dropdown' && t === 'matching') eq(c, 'S' + n + ' blanks = sources', q.blanks, src.length);
      if (q.type === 'dropdown' && t === 'performance') eq(c, 'S' + n + ' blanks = steps', q.blanks, steps.length);
      if (q.type === 'dropdown' && t === 'choice') eq(c, 'S' + n + ' one blank', q.blanks, 1);
      /* the right answer through the response layer = Kata's pattern */
      const resp = b.val('(function(){ var q = QUESTIONS.find(function (x) { return x.screen === ' + n + '; }); var st = {};' +
        ' if (q.type === "single") st.selected = q.correct;' +
        ' if (q.type === "statement") st.selectedSet = q.statements.map(function (s) { return String(s.correct); });' +
        ' if (q.type === "dropdown") st.selectedSet = q.blanks.map(function (x) { return x.correct; });' +
        ' if (q.type === "value-input") st.selectedSet = q.correctInputs.map(String);' +
        ' if (q.type === "dnd") { st.drops = {}; q.zones.forEach(function (z, i) { st.drops[i] = z.correct; }); }' +
        ' return xapiResponse("' + m.item + '", "' + m.qk + '", quizAnswerSpec(q, st)).response; })()');
      const pats = PATS[c + '-' + m.item + '/' + m.qk];
      ok(c, m.item + '/' + m.qk + ': the right answer = Kata pattern', Array.isArray(pats) && pats.includes(resp), JSON.stringify(resp) + ' vs ' + JSON.stringify(pats));
      /* metadata/ against Kata: the key the local catalogue holds builds Kata's pattern (a drift either way fails) */
      const L = '[,]', D = '[.]', ca = m.q.correctAnswers || [];
      const fromMeta = t === 'choice' ? m.q.answers.filter(x => ca.includes(x)).join(L)
        : t === 'matching' ? ca.map(x => x.source + D + x.target).join(L)
        : t === 'performance' ? ca.map(x => x.stepId + D + x.response).join(L)
        : String(ca[0]);
      ok(c, m.item + '/' + m.qk + ': metadata/ key builds Kata\'s pattern', Array.isArray(pats) && pats.includes(fromMeta), JSON.stringify(fromMeta) + ' vs ' + JSON.stringify(pats));
    });
    const evalItems = Object.keys(b.json('XAPI_EVAL_ITEMS')).sort();
    eq(c, 'XAPI_EVAL_ITEMS = the items with questions (01-007 guided has none)', evalItems, [...new Set(metaQs.map(m => m.item))].sort());

    /* gates */
    const g = GATES[c], pass = b.json('typeof PART_PASS !== "undefined" ? PART_PASS : null');
    if (!g) ok(c, 'no PART_PASS (no bar)', pass === null);
    else {
      ok(c, 'PART_PASS need ' + g.need + ', ' + g.sets + ' sets, gate over ' + g.gateSets,
         pass && pass.need === g.need && pass.sets.length === g.sets && (pass.gateSets || pass.sets).length === g.gateSets, JSON.stringify(pass));
      const allKeys = metaQs.map(m => m.item + '/' + m.qk).sort();
      ok(c, 'the sets (and the named extra exercises) cover every graded question exactly once', JSON.stringify([].concat(...pass.sets, g.extra || []).sort()) === JSON.stringify(allKeys));
      const html = b.val('document.querySelector(\'.screen[data-screen="' + H.RANGE[c][0] + '"]\').textContent').replace(/\s+/g, ' ');
      g.text.forEach(t => ok(c, 'the opening screen says "' + t + '"', html.includes(t), html.slice(0, 160)));
      if (!g.text.length || c === '05') ok(c, 'no bar on screen → the 60 % rule', g.need === Math.ceil(0.6 * g.sets));
      const stop = b.json('typeof XAPI_STOP !== "undefined" ? XAPI_STOP : null');
      if (g.stop) ok(c, 'XAPI_STOP at S' + g.stop + ' over the gate sets', stop && stop.at === g.stop && stop.need === g.need && JSON.stringify(stop.sets) === JSON.stringify(pass.gateSets || pass.sets));
      else ok(c, 'no XAPI_STOP', stop === null);
    }
    if (c === '03') eq(c, 'Kata recommendedAfterFail -> 02 (catalogue)', (meta.recommendedAfterFail || []).map(u => u.replace(/\/$/, '').split('/').pop()), [H.PART_DIR('02')]);

    /* learning path + YouTube */
    if (c === '01') {
      const lp = b.json('XAPI_LEARNING_PATHS');
      Object.keys(lp).forEach(k => eq(c, 'path ' + k + ': mediaFormat = item ' + lp[k].item + "'s", lp[k].mediaFormat, meta.subContent[items.indexOf(lp[k].item)].mediaFormat));
      eq(c, 'paths: video and read', Object.keys(lp).sort(), ['read', 'video']);
      const yt = b.json('XAPI_YT_ITEMS');
      eq(c, 'the YouTube item is the catalogue video item', meta.subContent[items.indexOf(yt[6])].mediaFormat, 'video');
    }
    ok(c, 'no console.error', b.errors.length === 0, b.errors.slice(0, 2).join(' | '));
    b.close();
  }
  R.done();
})().catch(e => { console.error(e); process.exitCode = 2; });
