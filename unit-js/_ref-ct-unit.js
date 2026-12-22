'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-math-central-tendency-01 - unit behaviour for COMPONENTS 02-07 (יעד 17.1, MATH).
   Elad 17.11.26: component 01 stays on its own build (../unit.js); 02-07 are built from MATH only =
   template-library + the newest approved math units: read-visual-rep-02 (quiz-engine, motion, report-modal,
   styles -> ../../unit-css/math.css, the generic helpers below, lifted verbatim with their rv2 names so the
   lifted CSS hooks match) and intro-func-03 (engine.js). Companion config = component 01's (same storage key,
   so the choice made on screen 0 carries over). Function prefix for this unit's own code: `ct2`.
   ═══════════════════════════════════════════════════════════════════ */

const TOTAL_SCREENS = 54;   /* KICKOFF.md: screens 0-53 */

const CHARACTER_IDS = ['character-yellow', 'character-pink'];
const DEFAULT_CHARACTER = 'character-yellow';
const CHARACTER_STORAGE_KEY = 'centraltendency01_selectedCharacter';
const IMG = '../unit-assets/img/';
const CHARACTER_ASSETS = {
  'character-yellow': {
    standing: IMG + 'yellow-standing.png',
    peeking:  IMG + 'yellow-peeking.png',
    armsOut:  IMG + 'yellow-arms-out.png',
    pencil:   IMG + 'yellow-pencil.png',
    stretch:  IMG + 'yellow-stretch.png',
    launch2:  '../unit-assets/video/yellow-popcorn.mp4',  /* S18 (deck 25) yellow-avatar-eats-popcorn */
    launch3:  '../unit-assets/video/yellow-palette.mp4',  /* S26 (deck 34) Character_2_paint_palette */
    launch4:  '../unit-assets/video/yellow-smart.mp4',    /* S30 (deck 38) yellow-avatar-smart */
    launch6:  '../unit-assets/video/yellow-warmup.mp4',   /* S36 (deck 46) - the deck's flex pose; warm-up (also S15) */
    launch5:  '../unit-assets/video/yellow-palette.mp4',  /* S33 (deck 42) - 'learning another way' (the yellow folder has no unused clip left) */
    peak:     '../unit-assets/video/yellow-peak.mp4',   /* peak questions: ~/Documents/monsters/yellow/yellow-avatar-peak.mp4 (Elad 17.11) */
  },
  'character-pink': {
    standing: IMG + 'pink-happy.png',   /* the only pink still so far (KICKOFF "Asset gaps") */
    launch2:  '../unit-assets/video/pink-celebrate.mp4',  /* S18 Character_jumps_in_celebration */
    launch3:  '../unit-assets/video/pink-boxing.mp4',     /* S26 Character-2-Boxing */
    launch4:  '../unit-assets/video/pink-cheeks.mp4',     /* S30 Character_placing_hands_on_cheeks */
    launch6:  '../unit-assets/video/pink-running.mp4',    /* S36 pink-avatar-running */
    launch5:  '../unit-assets/video/pink-rocking.mp4',    /* S33 Character_sitting_in_rocking_chair */
    peak:     '../unit-assets/video/pink-peak.mp4',     /* pink has no *peak* clip: Character-2-Challenge.mp4 = the summit + flag scene */
  },
};
const POSE_FALLBACK = {};

window.lomdaState = window.lomdaState || { selectedCharacter: null };
function getStoredCharacter() {
  try {
    const v = localStorage.getItem(CHARACTER_STORAGE_KEY);
    return CHARACTER_IDS.includes(v) ? v : null;
  } catch (e) { return null; }
}
window.lomdaState.selectedCharacter = getStoredCharacter();

function characterAsset(pose) {
  const id = CHARACTER_IDS.includes(window.lomdaState.selectedCharacter)
    ? window.lomdaState.selectedCharacter : DEFAULT_CHARACTER;
  if (!CHARACTER_ASSETS[id][pose]) {
    const alt = (POSE_FALLBACK[pose] || []).find(p => CHARACTER_ASSETS[id][p]);
    pose = alt || 'standing';
  }
  return CHARACTER_ASSETS[id][pose];
}
/* Every companion slot is an <img|video data-char-pose="…">; on entry the
   slot takes the chosen companion's asset for that pose, and is tagged with
   who is showing. */
function rvPaintCharacters(scope) {
  const who = CHARACTER_IDS.includes(window.lomdaState.selectedCharacter)
    ? window.lomdaState.selectedCharacter : DEFAULT_CHARACTER;
  (scope || document).querySelectorAll('[data-char-pose]').forEach(el => {
    const want = characterAsset(el.dataset.charPose);
    if (el.getAttribute('src') !== want) {
      el.setAttribute('src', want);
      if (el.tagName === 'VIDEO') el.load();
    }
    if (el.tagName === 'VIDEO') { el.currentTime = 0; el.play().catch(() => {}); }
    const usedPose = CHARACTER_ASSETS[who][el.dataset.charPose] ? el.dataset.charPose : 'standing';
    el.dataset.char = who;
    el.dataset.poseShown = usedPose;
  });
}


/* ─── per-screen entry ─────────────────────────────────────── */
let rv2PrevScreen = null;
function resetScreenState(n) {
  p3Fresh = (p3LastScreen !== n);
  rv2PrevScreen = p3LastScreen;
  p3LastScreen = n;
  if (typeof quizResetScreenState === 'function') quizResetScreenState(n);
  const sec = document.querySelector(`.screen[data-screen="${n}"]`);
  rvPaintCharacters(sec);
  if (sec) { requestAnimationFrame(() => rv2FitPhoto(sec)); setTimeout(() => rv2FitPhoto(sec), 300); }
  if (n === 35) ct4RangeEnter();
  if (P3_STAGE['s' + n]) p3Stage('s' + n);
  if (sec && sec.classList.contains('ct7-story') && typeof decorateBubbles === 'function') requestAnimationFrame(() => decorateBubbles(sec));
  if (sec && sec.dataset.run) ct6RunEnter(sec);
  if (sec) requestAnimationFrame(() => ct6TableFloat(sec));
}

/* ═══ component 04 · deck 42-44 · the class task (nothing graded) ═══════════════════════════════
   deck 44 - "הדמות והבועה מופיעה רק אחרי ההקלדה": the monsters + bubble show once the learner has typed something and
   paused (700ms), and stay; what was typed is kept for a return visit. */
/* Elad 17.11 (dslide 35): they appear at the SECOND typed character, with an entrance (fade + float up, the bubble a
   beat later). A return visit with a value already typed shows them at once, without replaying the entrance. */
function ct4RangeInput(el) {
  window.lomdaState.ct4Range = el.value;
  if (el.value.trim().length >= 2) ct4RangeShow(true);
}
function ct4RangeShow(animate) {
  const w = document.getElementById('s35-duo');
  if (!w || !w.hidden) return;
  w.hidden = false;
  w.classList.toggle('is-entering', !!animate);
  if (typeof decorateBubbles === 'function') requestAnimationFrame(() => decorateBubbles(document.getElementById('s35')));
}
function ct4RangeEnter() {
  const el = document.getElementById('s35-range');
  if (el && window.lomdaState.ct4Range && window.lomdaState.ct4Range.trim().length >= 2) { el.value = window.lomdaState.ct4Range; ct4RangeShow(false); }
}
window.addEventListener('resize', () => {
  const sec = document.querySelector('.screen.active');
  if (sec) rv2FitPhoto(sec);
});
/* QA 05.11.26 · dslides 29 + 32 (Elad: "fix this image.. to the left"): a fixed translate let the
   photo run into the nowrap stem lines at other window widths. Measure instead: the free area runs
   from the page margin (the content column's left) to the nearest stem text / table edge; the photo
   keeps its base width when it fits with a 40px gap each side, else shrinks, and sits CENTRED in
   that area (equal gaps, [[media-centred-in-free-area]]). The CSS translate's Y is kept. */
/* top of the screen's feedback panel (screen px) when it opens with its LONGEST text - null if there is none */
function rv2FeedTop(sec) {
  const box = sec.querySelector('.quiz-feedbox');
  const q = (typeof QUESTIONS !== 'undefined') && QUESTIONS.find(x => 'q' + x.screen === sec.id);
  if (!box || !q || !q.fb) return null;
  if (/is-(correct|wrong)/.test(box.className)) return box.getBoundingClientRect().top;
  const fbs = [q.fb.wrong, q.fb.correct].filter(f => f && f.body);
  if (!fbs.length) return null;
  let top = Infinity;
  const keepCls = box.className, keepVis = box.style.visibility;
  fbs.forEach(fb => {
    box.className = 'quiz-feedbox is-wrong'; box.style.visibility = 'hidden';
    /* ct2 17.11: a non-choice final also carries the "מעבר לתשובה שלי" toggle - measure it too */
    const toggle = (fb === q.fb.wrong && !['single', 'multi'].includes(q.type)) ? '<button class="fb-answer-toggle">מעבר לתשובה שלי</button>' : '';
    box.innerHTML = `<div class="scq-fb-title">${fb.title}</div><div class="fb-body">${fb.body}</div>${toggle}`;
    const r = box.getBoundingClientRect();
    if (r.height) top = Math.min(top, r.top);
  });
  box.className = keepCls; box.style.visibility = keepVis; box.innerHTML = '';
  return isFinite(top) ? top : null;
}
function rv2FitPhoto(sec) {
  const img = sec && sec.querySelector('.rv2-photo[data-fit]');   /* ct2: an img OR a figure wrapper (photo + live labels) */
  if (!img || !img.offsetWidth) return;
  const base = +img.dataset.fit, GAP = 40;
  img.style.width = base + 'px'; img.style.translate = '';
  const ty = (getComputedStyle(img).translate.split(' ')[1]) || '0px';
  img.style.translate = '0px ' + ty;
  const k = img.getBoundingClientRect().width / img.offsetWidth || 1;
  const col = img.closest('.quiz-content') || img.parentElement;
  const left = col.getBoundingClientRect().left;
  let right = Infinity;
  sec.querySelectorAll('.quiz-stem p').forEach(el => {          /* the TEXT, not the p's block box */
    const rg = document.createRange(); rg.selectNodeContents(el);
    [...rg.getClientRects()].forEach(b => { if (b.width) right = Math.min(right, b.left); });
  });
  sec.querySelectorAll('.quiz-stem .car-table').forEach(el => { right = Math.min(right, el.getBoundingClientRect().left); });
  if (!isFinite(right)) return;
  const free = (right - left) / k;
  let w = Math.min(base, free - 2 * GAP);
  /* QA 16.11 (Elad, dslide 32 "still clips"): the feedback panel opens at its standard bottom-left place
     ([[feedback-normal-place]]) and covered the photo's lower part. Measure the panel with this screen's
     longest feedback (rendered invisibly) and keep the photo's bottom a GAP above its top. */
  const fbTop = rv2FeedTop(sec);
  if (fbTop !== null) {
    const ir = img.getBoundingClientRect();
    const ratio = (img.naturalWidth && img.naturalHeight) ? img.naturalWidth / img.naturalHeight : ir.width / ir.height;
    const maxH = (fbTop - ir.top) / k - GAP / 2;
    if (maxH > 0) w = Math.min(w, maxH * ratio);
  }
  img.style.width = w + 'px';
  const want = left + ((free - w) / 2) * k;
  const dx = (want - img.getBoundingClientRect().left) / k;
  img.style.translate = dx + 'px ' + ty;
}

/* Deck 40 (screen 22): the table rows drag into a new order - "כל השורה זזה, גם X וגם Y", a ⠿
   handle beside each row. The drag standard's pointer pattern: press a row, a clone of it
   (.rv2-row-ghost) follows the pointer vertically inside the scaled stage, the row itself dims
   and slides to the slot under the pointer as it passes the other rows' midpoints. Optional -
/* A screen's clip: rewind + play on entry (muted, so autoplay is allowed), pause when away. */
function rv2Clip(id, on) {
  const v = document.getElementById(id);
  if (!v) return;
  if (on) { try { v.currentTime = 0; } catch (e) {} const p = v.play(); if (p && p.catch) p.catch(() => {}); }
  else v.pause();
}

/* ─── Speech-bubble frame (Figma 551:12741 / 551:12742), vendored verbatim
   from the approved builds. engine.js calls decorateBubbles(screen) on every
   goTo. ─── */
function bubblePathBottom(w, h, tx) {
  const r = 10, i = 1, td = 15.3, tw = 17;
  const cx = Math.min(w - r - tw - 2, Math.max(r + tw + 2, w * (isFinite(tx) ? tx : 0.5)));
  return `M ${i + r} ${i} H ${w - i - r} A ${r} ${r} 0 0 1 ${w - i} ${i + r}` +
    ` V ${h - i - r} A ${r} ${r} 0 0 1 ${w - i - r} ${h - i}` +
    ` H ${cx + tw} L ${cx} ${h - i + td} L ${cx - tw} ${h - i}` +
    ` H ${i + r} A ${r} ${r} 0 0 1 ${i} ${h - i - r}` +
    ` V ${i + r} A ${r} ${r} 0 0 1 ${i + r} ${i} Z`;
}

function bubblePathSideLeft(w, h) {
  const r = 8.5, i = 1, cy = h / 2, td = 17.6, th = 11.3;
  return `M ${i + r} ${i} H ${w - i - r} A ${r} ${r} 0 0 1 ${w - i} ${i + r}` +
    ` V ${h - i - r} A ${r} ${r} 0 0 1 ${w - i - r} ${h - i}` +
    ` H ${i + r} A ${r} ${r} 0 0 1 ${i} ${h - i - r}` +
    ` V ${cy + th} L ${i - td} ${cy} L ${i} ${cy - th}` +
    ` V ${i + r} A ${r} ${r} 0 0 1 ${i + r} ${i} Z`;
}

function bubblePathSideRight(w, h) {
  const r = 8.5, i = 1, cy = h / 2, td = 17.6, th = 11.3;
  return `M ${i + r} ${i} H ${w - i - r} A ${r} ${r} 0 0 1 ${w - i} ${i + r}` +
    ` V ${cy - th} L ${w - i + td} ${cy} L ${w - i} ${cy + th}` +
    ` V ${h - i - r} A ${r} ${r} 0 0 1 ${w - i - r} ${h - i}` +
    ` H ${i + r} A ${r} ${r} 0 0 1 ${i} ${h - i - r}` +
    ` V ${i + r} A ${r} ${r} 0 0 1 ${i + r} ${i} Z`;
}

function decorateBubbles(scope) {
  (scope || document).querySelectorAll('.speech-bubble').forEach(b => {
    const w = b.offsetWidth, h = b.offsetHeight;
    if (!w || !h) return;
    const key = w + 'x' + h;
    if (b.dataset.bubbleSize === key) return;
    b.dataset.bubbleSize = key;
    const stale = b.querySelector('.bubble-shape');
    if (stale) stale.remove();
    if (!b.dataset.bubbleWatched) {
      b.dataset.bubbleWatched = '1';
      if (window.ResizeObserver) {
        new ResizeObserver(() => decorateBubbles(b.parentElement || b)).observe(b);
      }
    }
    let svg;
    if (b.classList.contains('side-bubble--right')) {
      const td = 18;
      svg = `<svg class="bubble-shape" style="left:0;top:0;width:${w + td}px;height:${h}px" ` +
        `viewBox="0 0 ${w + td} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
        `<path d="${bubblePathSideRight(w, h)}" fill="white" stroke-width="2" stroke-linejoin="round"/></svg>`;
    } else if (b.classList.contains('side-bubble')) {
      const td = 18;
      svg = `<svg class="bubble-shape" style="left:${-td}px;top:0;width:${w + td}px;height:${h}px" ` +
        `viewBox="${-td} 0 ${w + td} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
        `<path d="${bubblePathSideLeft(w, h)}" fill="white" stroke-width="2" stroke-linejoin="round"/></svg>`;
    } else {
      const td = 17;
      svg = `<svg class="bubble-shape" style="left:0;top:0;width:${w}px;height:${h + td}px" ` +
        `viewBox="0 0 ${w} ${h + td}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
        `<path d="${bubblePathBottom(w, h, parseFloat(b.dataset.tailAt))}" fill="white" stroke-width="2" stroke-linejoin="round"/></svg>`;
    }
    b.insertAdjacentHTML('afterbegin', svg);
  });
}
function advanceScreen() { goTo(currentScreen + 1); }

/* ── the DRAG-gesture hint (Figma 2915:35185 "Cursor Drag", Math variant) ──
   show over the FIRST draggable element only; hide as soon as the learner
   starts dragging it. */
function makeDragHint(id) {
  const el = document.createElement('div');
  el.className = 'drag-hint';
  el.id = id;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML =
    '<div class="drag-hint__travel">' +
      '<div class="drag-hint__ripple"><img src="../unit-assets/img/hint/ripple-ring-2.svg" alt=""></div>' +
      '<div class="drag-hint__cursor"><img src="../unit-assets/img/hint/cursor.svg" alt=""></div>' +
    '</div>';
  return el;
}

/* The stage is CSS-scaled: a delta read from getBoundingClientRect() is in
   SCREEN px and has to come back to layout px before it is written as a
   style inside that stage. */
function stageScale() {
  const app = document.getElementById('app');
  if (!app) return 1;
  const m = new DOMMatrixReadOnly(getComputedStyle(app).transform);
  return m.a || 1;
}

/* ── the click-hint sprite (percent-04's `makeClickHint`, verbatim) ── */
const SPARK_DIRS = [
  [0, -80], [56.57, -56.57], [80, 0], [56.57, 56.57],
  [0, 80], [-56.57, 56.57], [-80, 0], [-56.57, -56.57],
];
function makeClickHint(id) {
  const el = document.createElement('div');
  el.className = 'click-hint';
  el.id = id;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML =
    '<div class="click-hint__ripple1"><img src="../unit-assets/img/hint/ripple-ring-1.svg" alt=""></div>' +
    '<div class="click-hint__ripple2"><img src="../unit-assets/img/hint/ripple-ring-2.svg" alt=""></div>' +
    SPARK_DIRS.map(([dx, dy], i) =>
      `<div class="click-hint__spark" style="--dx:${dx}px; --dy:${dy}px; --d:${i * 3}ms"><img src="../unit-assets/img/hint/spark.svg" alt=""></div>`
    ).join('') +
    '<div class="click-hint__cursor"><img src="../unit-assets/img/hint/cursor.svg" alt=""></div>';
  return el;
}


/* deck 60 / 66 (notes "הנפשת העמוד"): title, Ariel's bubble, Noam's bubble, the bottom text - first visit only.
   The 26.10 no-gradual-reveal order was REVERTED 09.11 (staged reveals are back), so P3_STAGE_OFF is false. */
const P3_STAGE = { s48: { sel: '[data-stage]', first: 250, step: 900, gate: false }, s53: { sel: '[data-stage]', first: 250, step: 900, gate: false } };
const P3_FADE_MS = 300;                 /* matches the opacity transition in styles.css */
const p3StageTimers = {};
let p3LastScreen = null;   /* see resetScreenState: repeat-entry guard */
let p3Fresh = true;

/* QA 28.10 (UNIT-WIDE, Elad dslide 3 "גורף"; standing rule 720-no-gradual-reveal): no gradual
   reveal anywhere, even where the deck asks for it - every screen shows all its text at once
   and nothing gates המשך on a reveal timer. */
const P3_STAGE_OFF = false;
function p3Stage(id) {
  const el = document.getElementById(id);
  const cfg = P3_STAGE[id];
  if (!el || !cfg) return;
  if (P3_STAGE_OFF) {
    (p3StageTimers[id] || []).forEach(clearTimeout);
    el.classList.remove('is-revealing');
    el.querySelectorAll(cfg.sel).forEach(it => it.classList.add('is-in'));
    const btn = el.querySelector('.btn-continue');
    if (btn && cfg.gate) btn.disabled = false;
    return;
  }
  if (!p3Fresh) return;                   /* duplicate DEV_GOTO for this entry */
  (p3StageTimers[id] || []).forEach(clearTimeout);
  p3StageTimers[id] = [];
  const items = [...el.querySelectorAll(cfg.sel)];
  el.classList.add('is-revealing');
  items.forEach(it => it.classList.remove('is-in'));
  void el.offsetWidth;                    /* commit the hidden state first */
  items.forEach((it, i) => {
    p3StageTimers[id].push(setTimeout(() => it.classList.add('is-in'), cfg.first + i * cfg.step));
  });

  if (!cfg.gate || !items.length) return;
  /* Released on a timer rather than `transitionend`: an interrupted
     transition fires no end event, and the button must never stay locked. */
  const btn = el.querySelector('.btn-continue');
  if (!btn) return;
  btn.disabled = true;
  const last = cfg.first + (items.length - 1) * cfg.step + P3_FADE_MS + 60;
  p3StageTimers[id].push(setTimeout(() => { btn.disabled = false; }, last));
}




/* ═══ component 06 · deck 51 / 53 · the runner applet ══════════════════════════════════════════════════════
   Elad 17.11: the producer's app (unit-assets/applets/runners-race.html; the pristine file is in
   producer-assets/applets/), embedded with the engine's applet frame (zoom in place). It posts {type:'rr-done'} when
   the deck's condition is met - deck 51: all five crossed the line; deck 53 (?mode=lior): Lior ran - and only then
   המשך opens (notes: "לאחר הזנקת כל חמשת הרצים ... ייפתח כפתור המשך" / "לאחר ההזנקה ... ייפתח כפתור המשך"). */
window.lomdaState.ct6Run = window.lomdaState.ct6Run || { all: false, lior: false };
function ct6RunEnter(sec) {
  const track = sec.querySelector('.ct6-track'), mode = sec.dataset.run;
  if (!track.dataset.built) {
    track.dataset.built = '1';
    track.innerHTML = appletEmbed('../unit-assets/applets/runners-race.html' + (mode === 'lior' ? '?mode=lior' : ''),
      mode === 'lior' ? 'יישומון: הזניקו את ליאור' : 'יישומון: הזניקו את חמשת הרצים', { w: 1100, h: 568, boxW: 1200, boxH: 500 });
  }
  sec.querySelector('.btn-continue').disabled = !window.lomdaState.ct6Run[mode];
}
/* zoom: the app fits ITSELF to its window (CSS zoom inside runners-race.html), so the engine's own in-place
   zoom (iframe = the zoom box) shows it whole, with no scroll and no transform */
window.addEventListener('message', e => {
  const d = e.data;
  if (!d || d.type !== 'rr-done' || !(d.mode in window.lomdaState.ct6Run)) return;
  window.lomdaState.ct6Run[d.mode] = true;
  const sec = document.querySelector(`.ct6-run-screen[data-run="${d.mode}"]`);
  if (sec) sec.querySelector('.btn-continue').disabled = false;
});

/* deck 52 / 54 / 55 - "טבלה צפה מהמסך הקודם": a .ct6-table glides from where the previous screen showed it */
let ct6LastTable = null;
function ct6TableFloat(sec) {
  const t = sec.querySelector('.ct6-table');
  if (!t || !t.offsetWidth) { ct6LastTable = null; return; }
  const r = t.getBoundingClientRect(), from = ct6LastTable;
  ct6LastTable = { left: r.left, top: r.top };
  if (!from || !p3Fresh) return;
  const k = stageScale() || 1, dx = (from.left - r.left) / k, dy = (from.top - r.top) / k;
  if (Math.abs(dx) < 2 && Math.abs(dy) < 2) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  t.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.2, .8, .2, 1)' });
}
