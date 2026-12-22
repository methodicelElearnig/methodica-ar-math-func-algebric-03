'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-math-func-agebric-03 - unit behaviour (יעד 22.3, MATH), kickoff 22.11.26.
   Built from MATH only ([[math-from-math]]): central-tendency-01's math engine (read-visual-rep-02 quiz-engine /
   motion / report-modal + intro-func-03 engine.js) and its generic helpers (bubbles, gestures, staging), lifted
   verbatim with their rv2 / p3 names so the lifted CSS hooks match; read-visual-rep-02's carousel + read / video
   choice; read-visual-rep-01's two-way flip; intro-func-03's guided builder. This unit's own code: prefix `fa3`.
   ═══════════════════════════════════════════════════════════════════ */

const TOTAL_SCREENS = 60;   /* KICKOFF.md: screens 0-59 */

/* ONE companion in this unit - the purple monster (no character selection). Every pose the notes ask for is
   owed (KICKOFF "Asset gaps"); the default still stands in, transitions play a clip from the monster library. */
const CHARACTER_IDS = ['character-purple'];
const DEFAULT_CHARACTER = 'character-purple';
const IMG = '../unit-assets/img/';
const VID = '../unit-assets/video/';
const CHARACTER_ASSETS = {
  'character-purple': {
    standing: IMG + 'purple-standing.png',
    read:     VID + 'purple-read.mp4',        /* S5 learning-path card "לקרוא ולהתנסות" (notes: reading on a skateboard - owed) */
    magic:    VID + 'purple-magic.mp4',       /* S5 card "לראות סרטון" (notes: a play icon on the belly - owed) */
    jumpRope: VID + 'purple-jump-rope.mp4',   /* S11 deck 22 "בגדי ספורט ... מתכוננת לריצה" */
    backflip: VID + 'purple-backflip.mp4',    /* S21 deck 32 warm-up ("מזיעה מחום" - owed) */
    waving:   VID + 'purple-waving.mp4',      /* S24 deck 36 practice launch (calm - the deck's default pose) */
    glow:     VID + 'purple-glow.mp4',        /* S32 deck 47 basic-practice launch ("מרימה אגודל" - owed) */
    rubik:    VID + 'purple-rubik.mp4',       /* S37 deck 53 the harder pair ("קושי גבוה יותר") */
    trophy:   VID + 'purple-trophy.mp4',      /* S40 deck 58 class-task launch (Elad 22.11: Holding_trophy clip, whitened + cropped) */
    peak:     VID + 'purple-peak.mp4?v=4',     /* S52 deck 79 peak launch (Elad 22.11: Character_climbing_up_mountain - camera drift cancelled per frame, flag top patched from frame 1; colours untouched (Elad 22.11), no whitening - the mountain is grey/white) */
  },
};
const POSE_FALLBACK = {};

window.lomdaState = window.lomdaState || { selectedCharacter: DEFAULT_CHARACTER };
function characterAsset(pose) {
  const set = CHARACTER_ASSETS[DEFAULT_CHARACTER];
  if (!set[pose]) pose = (POSE_FALLBACK[pose] || []).find(p => set[p]) || 'standing';
  return set[pose];
}
/* Every companion slot is an <img|video data-char-pose="…">; on entry the slot takes that pose's asset. */
function rvPaintCharacters(scope) {
  (scope || document).querySelectorAll('[data-char-pose]').forEach(el => {
    const want = characterAsset(el.dataset.charPose);
    if (el.getAttribute('src') !== want) {
      el.setAttribute('src', want);
      if (el.tagName === 'VIDEO') el.load();
    }
    if (el.tagName === 'VIDEO') { el.currentTime = 0; el.play().catch(() => {}); }
    el.dataset.char = DEFAULT_CHARACTER;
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
  fa3YtStop(n);
  if (rv2PrevScreen != null && rv2PrevScreen !== n) fa3ReadLeave(rv2PrevScreen);   /* QA 29.11: leaving a narrated screen silences it */
  if (FA3_NARR[n]) { fa3ReadEnsure(n); fa3ReadPaint(n); }
  if (n === 6 || n === 10) fa3Path = n;     /* which way the learner reached S11 (video / reading) */
  if (n === 7) {                            /* QA 06.12: S7 back = where the learner came from - S5 (chose reading), S6 only via the video's switch */
    if (rv2PrevScreen === 5 || rv2PrevScreen === 6) fa3S7From = rv2PrevScreen;
    const bk = sec && sec.querySelector('.quiz-back');
    if (bk) bk.setAttribute('onclick', `goTo(${fa3S7From})`);
  }
  switch (n) {
    /* ── component 01 · deck 3-34 ── */
    case 1: fa3StationEnter(); break;          /* deck 4: click the glowing station */
    case 3: mcFlipEnter(); break;              /* deck 6+7: flip cards (mc01 template) */
    case 5: rv2PathEnter(); break;             /* deck 9: read / video */
    case 6: fa3VidEnter(); break;              /* deck 10: the video - המשך opens when it ends */
    case 8: fa3CarEnter('s8'); break;          /* deck 15-18: carousel pages 2-5 */
    /* ── component 02 · deck 36-45 ── */
    case 25: case 31: case 35: case 38: cmScrollEnter(n); cmEmbedEnter(n); break;   /* scroll runs 37+38 / 44+45 / 50+51 / 54+55 */
    case 27: fa3HangmanEnter(); break;          /* deck 40: the hangman */
    case 28: fa3HangmanPic(); break;            /* deck 41: the learner's own hangman from S27 */
    case 29: fa3KnowHint(); break;              /* deck 42: the click gesture on "הידעת?" */
    case 30: requestAnimationFrame(fa3TipAlign); break;
    /* ── component 05 · deck 62-77 ── */
    case 44: case 45: case 46: cmScrollEnter(n); cmEmbedEnter(n); break;   /* scroll runs 63+64 / 65+67+68 / 69+70+71 */
    case 50: break;   /* deck 43: each note on its table row's centre */
  }
  if (sec) fa3StepperPaint(sec);
  if (sec) fa3CarGate(sec);
  if (sec && sec.classList.contains('fa3-g')) fa3GuidedPills(sec);
  if (P3_STAGE['s' + n]) p3Stage('s' + n);
  if (sec) fa3StageEnter(sec);
}
/* Elad 22.11 (dslides 13+): the guided answer pills sit SIDE BY SIDE when the row fits the callout, else stacked; either way
   every pill in the group = the widest one (one width, one height). Measured on entry (a hidden screen measures 0). */
function fa3GuidedPills(sec) {
  const box = sec.querySelector('.gc-opts');
  if (!box) return;
  const run = () => {
    const pills = [...box.querySelectorAll('.gc-opt')];
    if (!pills.length || !box.offsetWidth) return;
    box.classList.remove('fa3-row'); pills.forEach(p => { p.style.width = ''; });
    const w = Math.ceil(Math.max(...pills.map(p => p.getBoundingClientRect().width / stageScale())));
    pills.forEach(p => { p.style.width = w + 'px'; });
    const gap = 10, avail = box.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(box.parentElement).paddingInlineStart || 0);
    if (pills.length * w + (pills.length - 1) * gap <= avail) box.classList.add('fa3-row');
  };
  requestAnimationFrame(run);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
}
/* DEV harness: land on a carousel page (screen 8 = deck 15-18) */
function unitDevStep(n, k) { if (n === 8) fa3CarShow('s8', k - 1); if ([25, 31, 35, 38, 44, 45, 46].includes(n)) devGoToStep(n, k); }


/* ═══════════════════════════════════════════════════════════════════
   S1 · deck slide 4 - "ללא כפתור המשך - לחיצה על העמדה מעבירה לעמוד הבא": the station glows (the deck's own
   cut-out with its yellow-green outline, laid on the photo at the deck rect) and is the only way on. The click
   gesture sits on it (plays twice, then goes).
   ═══════════════════════════════════════════════════════════════════ */
function fa3StationEnter() {
  const sec = document.getElementById('s1');
  if (!sec || document.getElementById('s1-hint-station')) return;
  const btn = sec.querySelector('.fa3-station');
  const hint = makeClickHint('s1-hint-station');
  hint.addEventListener('animationend', e => { if (e.animationName === 'hintR1Op') hint.remove(); });
  btn.appendChild(hint);
}


/* ═══════════════════════════════════════════════════════════════════
   The carousel run, deck 14-21 (Figma Carousel 1118:13364, read-visual-rep-02's rv2-car chrome): the read path's
   seven pages. Deck 15-18 are teaching pages = ONE carousel screen (S8, 4 panels); deck 14, 20 and 21 carry a
   dropdown question each = engine screens S7, S9, S10 dressed in the SAME chrome (title, chevrons, one 7-dot
   strip with the page's dot on, the read / video switch), so the run reads as one carousel. Forward chevron on the
   LEFT (RTL next); on a question page it opens once the question is answered (as המשך).
   ═══════════════════════════════════════════════════════════════════ */
const RV2_CHEVRON = '<svg viewBox="0 0 22 40" aria-hidden="true"><path d="M20 2 3 20l17 18" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const FA3_CAR_PAGES = 7;
const FA3_MODE_ICON_READ = '<svg class="mode-icon mode-icon-read" viewBox="0 0 19.5 25.3776" aria-hidden="true"><path d="M3.13776 0.75H16.3622C17.6809 0.75 18.75 1.81903 18.75 3.13775V24.6275H0.75V3.13775C0.75 1.81903 1.81903 0.75 3.13776 0.75Z" stroke="currentColor" stroke-width="1.5" fill="none"></path><path d="M14.5258 4.97452H4.97479V6.44391H14.5258V4.97452Z" stroke="currentColor" fill="none"></path><path d="M14.5258 10.1175H4.97479V11.5869H14.5258V10.1175Z" stroke="currentColor" fill="none"></path><path d="M14.5256 15.2602H8.64807V16.7296H14.5256V15.2602Z" stroke="currentColor" fill="none"></path></svg>';
const FA3_MODE_ICON_WATCH = '<svg class="mode-icon mode-icon-watch" viewBox="0 0 21.3311 21.3314" aria-hidden="true"><path d="M10.6654 21.3311C7.81657 21.3311 5.13834 20.2217 3.12369 18.2071C1.10936 16.1928 0 13.5142 0 10.6654C0 7.81657 1.10936 5.13834 3.12369 3.12401C5.13834 1.10936 7.81657 0 10.6654 0C13.5142 0 16.1924 1.10936 18.2071 3.12401C20.2214 5.13834 21.3311 7.81689 21.3311 10.6657C21.3311 13.5145 20.2217 16.1928 18.2071 18.2074C16.1928 20.2217 13.5142 21.3314 10.6654 21.3314V21.3311Z" fill="currentColor"></path><path class="mode-icon-play" d="M6.40469 16.4193C5.88206 16.4193 5.457 15.9942 5.457 15.4716V5.63209C5.457 5.10946 5.88206 4.6844 6.40469 4.6844C6.57019 4.6844 6.72899 4.72744 6.87631 4.81258L15.3976 9.7325C15.6938 9.90342 15.8708 10.2099 15.8708 10.552C15.8708 10.8942 15.6938 11.2006 15.3976 11.3715L6.87631 16.2914C6.72899 16.3766 6.57019 16.4196 6.40469 16.4193Z"></path></svg>';
/* the read path's switch: "לקרוא ולהתנסות" active, "לצפות בסרטון" opens the video (S6) */
const FA3_MODE_SWITCH_READ = `<div class="mode-switch" data-persist role="group" aria-label="اختيار طريقة التعلّم">
  <button class="mode-seg is-active" type="button" aria-pressed="true"><span class="mode-seg-label">القراءة والتجربة</span>${FA3_MODE_ICON_READ}</button>
  <button class="mode-seg" type="button" aria-pressed="false" onclick="goTo(6)"><span class="mode-seg-label">مشاهدة الفيديو</span>${FA3_MODE_ICON_WATCH}</button>
</div>`;
function fa3CarDots(page) {
  return `<div class="rv2-car-dots" data-persist role="progressbar" aria-valuemin="1" aria-valuemax="${FA3_CAR_PAGES}" aria-valuenow="${page}" aria-label="الصفحة ${page} من ${FA3_CAR_PAGES}">` +
    Array.from({ length: FA3_CAR_PAGES }, (_, k) => `<span class="rv2-car-dot${k === page - 1 ? ' is-on' : ''}" data-k="${k}"></span>`).join('') + `</div>`;
}
/* the engine builds its screens inside engine.js's DOMContentLoaded handler (registered last) - so the question
   pages are dressed by wrapping the builder, as read-visual-rep-01 adds its companions */
(function () {
  const build = window.quizBuildScreens;
  if (typeof build !== 'function') return;
  window.quizBuildScreens = function () {
    build.apply(this, arguments);
    QUESTIONS.forEach(q => {
      const sec = document.getElementById('q' + q.screen);
      if (!sec) return;
      if (q.car) fa3CarDecorate(sec, q);
      if (q.reminder) sec.dataset.reminder = '1';
    });
    fa3ReminderBuild();
  };
})();
function fa3CarDecorate(sec, q) {
  sec.classList.add('fa3-carq');
  sec.insertAdjacentHTML('afterbegin', `<h1 class="ts-title p3-title-top rv2-car-title fa3-car-title" data-persist>${q.title || FA3_CAR_TITLE}</h1>`);
  sec.insertAdjacentHTML('beforeend',
    /* Elad 02.12 (ds 7): the carousel's FIRST page has nothing before it - the right chevron is disabled (the video is
       reached only from the read / video switch below) and the left one is active from the start */
    `<button type="button" class="rv2-car-arrow rv2-car-arrow--next" aria-label="التالي"${q.car === 1 ? '' : ' disabled'} onclick="goTo(${q.screen + 1})">${RV2_CHEVRON}</button>` +
    `<button type="button" class="rv2-car-arrow rv2-car-arrow--prev" aria-label="السابق"${q.car === 1 ? ' disabled' : ` onclick="goTo(${q.screen - 1})"`}>${RV2_CHEVRON}</button>` +
    fa3CarDots(q.car) + FA3_MODE_SWITCH_READ);
}
/* a question page's forward chevron opens with its המשך (the engine's quizFinish) */
function fa3CarGate(sec) {
  if (!sec.classList.contains('fa3-carq')) return;
  const n = Number(sec.dataset.screen), st = (typeof quizState !== 'undefined') && quizState[n];
  const next = sec.querySelector('.rv2-car-arrow--next');
  const q = QUESTIONS.find(x => x.screen === n);
  if (next) next.disabled = !(q && q.car === 1) && !(st && st.done);
}
(function () {
  const fin = window.quizFinish;
  if (typeof fin !== 'function') return;
  window.quizFinish = function (screen) {
    const r = fin.apply(this, arguments);
    const sec = document.getElementById('q' + screen);
    if (sec) fa3CarGate(sec);
    return r;
  };
})();
/* S8: the teaching pages (deck 15-18) = panels 0-3 = pages 2-5 of the strip */
const fa3Car = {};
function fa3CarShow(id, k) {
  const sec = document.getElementById(id);
  if (!sec) return;
  const panels = [...sec.querySelectorAll('.rv2-car-panel')];
  const st = fa3Car[id] || (fa3Car[id] = { k: 0, seen: 0 });
  st.k = Math.max(0, Math.min(panels.length - 1, k));
  st.seen = Math.max(st.seen, st.k);
  panels.forEach((p, i) => { p.hidden = i !== st.k; });
  sec.dataset.panel = st.k;   /* CSS: the shared x → f(x) diagram's labels / presence per page */
  const page = Number(sec.dataset.carFirst) + st.k;
  sec.querySelectorAll('.rv2-car-dot').forEach((d, i) => d.classList.toggle('is-on', i === page - 1));
  const bar = sec.querySelector('.rv2-car-dots');
  if (bar) { bar.setAttribute('aria-valuenow', page); bar.setAttribute('aria-label', `الصفحة ${page} من ${FA3_CAR_PAGES}`); }
  /* the strip's first / last page is a question screen: the chevrons always lead on */
  const cont = sec.querySelector('.btn-continue');
  if (cont) cont.disabled = st.seen < panels.length - 1;
  /* deck 18 introduces the reminder button (its arrow points at it): shown from that page on */
  sec.classList.toggle('fa3-show-reminder', !!panels[st.k].dataset.reminder);
  if (typeof decorateBubbles === 'function') requestAnimationFrame(() => decorateBubbles(panels[st.k]));
  if (window.parent !== window) window.parent.postMessage({ type: 'DEV_SCREEN', screen: Number(sec.dataset.screen), step: st.k + 1 }, '*');
}
function fa3CarGo(id, d) {
  const sec = document.getElementById(id), st = fa3Car[id] || { k: 0 };
  const n = sec.querySelectorAll('.rv2-car-panel').length, k = st.k + d;
  if (k < 0) { goTo(Number(sec.dataset.screen) - 1); return; }
  if (k > n - 1) { goTo(Number(sec.dataset.screen) + 1); return; }
  fa3CarShow(id, k);
}
function fa3CarEnter(id) {
  /* re-entering from the screen AFTER (חזרה / the back chevron) lands on the last panel */
  const sec = document.getElementById(id);
  const back = rv2PrevScreen !== null && rv2PrevScreen > Number(sec.dataset.screen);
  const n = sec.querySelectorAll('.rv2-car-panel').length;
  fa3CarShow(id, back ? n - 1 : ((fa3Car[id] && fa3Car[id].k) || 0));
}
document.addEventListener('keydown', e => {
  const sec = document.querySelector('.screen.active[data-carousel]');
  if (!sec || e.target.closest('input, textarea, select')) return;
  if (e.key === 'ArrowLeft') { e.stopImmediatePropagation(); fa3CarGo(sec.id, 1); }
  if (e.key === 'ArrowRight') { e.stopImmediatePropagation(); fa3CarGo(sec.id, -1); }
}, true);


/* ═══════════════════════════════════════════════════════════════════
   The reminder ("לחצו לתזכורת: מי תלוי במי?", deck 18 / 19): a green button top-right on every screen that draws
   it (data-reminder), opening the deck-19 popup - "פופ-אפ שיחזור על עצמו פעמים רבות במהלך הלומדה". The popup =
   the deck's white card (title, x -> f(x) with its labels and captions, the companion), closed with the approved
   X (40x40, Figma Close 1589:17081) - the deck's drawn המשך is the screen behind it.
   ═══════════════════════════════════════════════════════════════════ */
const FA3_XF_DIAGRAM = `<div class="fa3-xf" aria-hidden="true">
  <div class="fa3-xf-col fa3-xf-col--x"><span class="fa3-xf-name">متغيّر مستقل</span><span class="fa3-xf-circle">x</span><span class="fa3-xf-cap">القيمة التي اختيرت<br>لتعويضها في الدالة</span></div>
  <img class="fa3-xf-arrow" src="../unit-assets/img/arrow-plain.svg" alt="">
  <div class="fa3-xf-col fa3-xf-col--f"><span class="fa3-xf-name">متغيّر تابع</span><span class="fa3-xf-circle" dir="ltr">f(x)</span><span class="fa3-xf-cap">القيمة التي نحصل عليها<br>تبعًا لـ x</span></div>
</div>`;
const FA3_XF_SR = '<p class="sr-only">متغيّر مستقل: x، القيمة التي اختيرت لتعويضها في الدالة. السهم يؤدّي منه إلى المتغيّر التابع: f(x)، القيمة التي نحصل عليها تبعًا لـ x.</p>';
function fa3ReminderBuild() {
  const app = document.getElementById('app');
  if (!document.getElementById('fa3-reminder-pop')) {
    const pop = document.createElement('div');
    pop.id = 'fa3-reminder-pop';
    pop.className = 'fa3-reminder-pop m-popup hidden';
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true'); pop.setAttribute('aria-labelledby', 'fa3-reminder-title');
    pop.innerHTML = `<div class="fa3-reminder-card">
      <button class="applet-zoom-btn applet-close-btn fa3-reminder-close" type="button" aria-label="إغلاق التذكير" onclick="fa3ReminderClose()"><svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"><line x1="2" y1="2" x2="13" y2="13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><line x1="13" y1="2" x2="2" y2="13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
      <h2 class="fa3-reminder-title" id="fa3-reminder-title">مَن يعتمد على مَن؟</h2>
      <img class="fa3-reminder-char" data-char-pose="curious" src="" alt="" data-no-zoom>
      ${FA3_XF_DIAGRAM}${FA3_XF_SR}
    </div>`;
    app.appendChild(pop);
  }
  document.querySelectorAll('.screen[data-reminder]').forEach(sec => {
    if (sec.querySelector('.fa3-reminder-btn')) return;
    /* Elad 22.11 (dslide 8.4): the project's button look - one-line 40px pill, the nav-label sizer so the bold hover never
       changes its width */
    sec.insertAdjacentHTML('beforeend', `<button type="button" class="fa3-reminder-btn" onclick="fa3ReminderOpen(this)" aria-haspopup="dialog"><span class="nav-label" data-label="اضغطوا للتذكير: مَن يعتمد على مَن؟">اضغطوا للتذكير: مَن يعتمد على مَن؟</span></button>`);
  });
}
let fa3ReminderFrom = null;
function fa3ReminderOpen(btn) {
  const pop = document.getElementById('fa3-reminder-pop');
  rvPaintCharacters(pop);
  pop.classList.remove('hidden');
  fa3ReminderFrom = btn;
  pop.querySelector('.fa3-reminder-close').focus({ preventScroll: true });
}
function fa3ReminderClose() {
  document.getElementById('fa3-reminder-pop').classList.add('hidden');
  if (fa3ReminderFrom) fa3ReminderFrom.focus({ preventScroll: true });
}
document.addEventListener('keydown', e => {
  const pop = document.getElementById('fa3-reminder-pop');
  if (e.key === 'Escape' && pop && !pop.classList.contains('hidden')) fa3ReminderClose();
});
/* static screens carrying data-reminder get theirs once the DOM is in (question screens: after the engine builds) */
document.addEventListener('DOMContentLoaded', fa3ReminderBuild);


/* ═══════════════════════════════════════════════════════════════════
   S3 · deck slides 6+7 - flip cards = materials-climate-01 dslide 17 (Elad 22.11.26: the approved template), its
   mcFlip lifted as is (screen id s3): two-way turn, the 3D perspective only DURING the turn (crisp text at rest),
   the gesture on the FIRST card only (never re-armed), המשך once every card was turned.
   ═══════════════════════════════════════════════════════════════════ */
const mcFlipState = { flipped: {} };
function mcFlip(cardEl) {
  const i = Number(cardEl.dataset.index);
  const inner = cardEl.querySelector('.frc-card-inner');
  cardEl.classList.add('is-turning');
  if (inner) inner.addEventListener('transitionend', () => cardEl.classList.remove('is-turning'), { once: true });
  const open = cardEl.classList.toggle('is-flipped');
  cardEl.setAttribute('aria-expanded', String(open));
  const front = cardEl.querySelector('.frc-card-front'), back = cardEl.querySelector('.frc-card-back');
  if (front) front.toggleAttribute('aria-hidden', open);
  if (back) back.toggleAttribute('aria-hidden', !open);
  mcFlipState.flipped[i] = true;
  const h = document.getElementById('s3-hint-cards');
  if (h) h.remove();
  mcFlipGate();
}
function mcFlipGate() {
  const c = document.getElementById('s3-continue');
  if (c) c.disabled = [0, 1, 2].some(i => !mcFlipState.flipped[i]);
}
function mcFlipEnter() {
  mcFlipGate();
  if (document.getElementById('s3-hint-cards')) return;
  if (![0, 1, 2].some(k => mcFlipState.flipped[k])) mcFlipHint(0);
}
/* the gesture on the card's top-right corner (28.10), measured on entry in stage px */
function mcFlipHint(k) {
  const sec = document.getElementById('s3');
  const card = sec && sec.querySelector(`.frc-card[data-index="${k}"]`);
  if (!card) return;
  const old = document.getElementById('s3-hint-cards');
  if (old) old.remove();
  const hint = makeClickHint('s3-hint-cards');
  sec.appendChild(hint);
  requestAnimationFrame(() => {
    const sc = stageScale(), sr = sec.getBoundingClientRect(), r = card.getBoundingClientRect();
    hint.style.left = ((r.right - sr.left) / sc - 150 - 18) + 'px';
    hint.style.top = ((r.top - sr.top) / sc - 150 + 18) + 'px';
  });
}


/* ═══════════════════════════════════════════════════════════════════
   S5 · deck slide 9 - LearnModeChoice (read-visual-rep-02's rv2SelectPath, lifted; this unit's s5).
   Right card = read (the carousel S7), left = video (S6); option-cards is ltr, so the first child is leftmost.
   ═══════════════════════════════════════════════════════════════════ */
window.rv2Path = null;
function rv2SelectPath(card) {
  document.querySelectorAll('#s5 .option-card').forEach(c => {
    c.classList.toggle('selected', c === card);
    c.setAttribute('aria-checked', c === card ? 'true' : 'false');
  });
  window.rv2Path = card.dataset.value;
  const b = document.getElementById('s5-continue');
  if (b) b.disabled = false;
}
function rv2PathEnter() {
  document.querySelectorAll('#s5 .option-card').forEach(c => {
    const on = c.dataset.value === window.rv2Path;
    c.classList.toggle('selected', on);
    c.setAttribute('aria-checked', on ? 'true' : 'false');
  });
  const b = document.getElementById('s5-continue');
  if (b) b.disabled = !window.rv2Path;
}
document.addEventListener('keydown', e => {
  const card = e.target.closest && e.target.closest('#s5 .option-card');
  if (card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); rv2SelectPath(card); }
});


/* ═══════════════════════════════════════════════════════════════════
   Guided Instruction Flow, deck 23-31 (screens 12-20) - intro-func-03's builder (QA 17.11 rounds), lifted with
   its names. Two changes for this deck: the two-line instruction shows on the first state only (deck 23; from 24
   on the deck drops it), and the frame keeps ONE rect for the whole flow (same-place rule).
   ═══════════════════════════════════════════════════════════════════ */
const guidedState = {};
const GC_BULB = `<svg class="gc-bulb" viewBox="0 0 20.997 27.9988" fill="none" aria-hidden="true">
  <path d="M17.4818 2.65764C15.2512 0.668476 12.2563 -0.275357 9.25683 0.0699765C4.59833 0.60431 0.748334 4.35748 0.103168 8.99148C-0.387999 12.5078 0.894168 16.0031 3.532 18.34C4.99267 19.6338 5.83033 21.5191 5.83033 23.5095V23.9155C5.83033 26.1671 7.662 27.9988 9.91367 27.9988H11.0803C13.332 27.9988 15.1637 26.1671 15.1637 23.9155V23.5095C15.1637 21.5308 16.0072 19.6321 17.4877 18.3143C19.6108 16.4243 20.9968 13.6885 20.9968 10.6666C20.9968 7.51914 19.6435 4.58398 17.4818 2.65764ZM13.9968 23.9155C13.9968 25.5236 12.6885 26.8319 11.0803 26.8319H9.91367C8.3055 26.8319 6.99717 25.5236 6.99717 23.9155V23.6666H13.9968V23.9155ZM16.7117 17.4441C15.1252 18.8546 14.1655 20.7801 13.9968 22.4996H12.2503V15.4996C12.2503 15.1776 11.9888 14.9161 11.6668 14.9161C11.3448 14.9161 11.0833 15.1776 11.0833 15.4996V22.4996H9.91367V15.4996C9.91367 15.1776 9.65217 14.9161 9.33017 14.9161C9.00817 14.9161 8.74667 15.1776 8.74667 15.4996V22.4996H6.99717C6.83433 20.7906 5.87233 18.8686 4.30667 17.4791C1.97967 15.4166 0.850168 12.3373 1.28217 9.15181C1.85183 4.95064 5.32617 1.68881 9.34733 1.23231C11.9958 0.928476 14.6432 1.76381 16.6118 3.51864C18.5233 5.22314 19.8298 7.81948 19.8298 10.6666C19.8298 13.3348 18.5967 15.7626 16.7117 17.4441Z" fill="currentColor"/>
</svg>`;
function buildGuidedScreens() {
  if (typeof GUIDED === 'undefined') return;
  const app = document.getElementById('app');
  const backRef = document.getElementById('quiz-hint-overlay');
  GUIDED.forEach(cfg => {
    if (!inPart(cfg.screen)) return;
    guidedState[cfg.screen] = { done: false, selected: null };
    const sec = document.createElement('section');
    sec.className = 'screen g-screen if3-g fa3-g' + (cfg.wide ? ' fa3-g--wide' : '');
    sec.dataset.screen = cfg.screen;
    sec.id = `g${cfg.screen}`;
    const opts = cfg.q ? `<div class="gc-opts" role="radiogroup" aria-label="خيارات الإجابة">
      ${cfg.q.opts.map((o, i) => `
        <div class="gc-opt" role="radio" aria-checked="false" tabindex="0" data-idx="${i}"
             onclick="guidedAnswer(${cfg.screen}, this)"
             onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();guidedAnswer(${cfg.screen}, this);}">${o}</div>`).join('')}
    </div>` : '';
    sec.innerHTML = `
      <h1 class="g-title">${G_TITLE}</h1>
      ${cfg.intro ? `<p class="g-intro">${G_INTRO}</p>` : ''}
      <div class="g-layout g-layout--low">
        <div class="g-right">
          <div class="g-frame" data-persist>${cfg.frame}</div>
        </div>
        ${cfg.card ? `<aside class="g-callout" aria-label="تعليمات المرحلة">
          ${GC_BULB}
          <div class="gc-text">${cfg.card}</div>
          ${opts}
        </aside>` : `<aside class="g-callout g-callout--ghost" aria-hidden="true"></aside>`}
      </div>
      ${cfg.q
        ? `<button class="btn-continue" id="g${cfg.screen}-check" disabled onclick="goTo(${cfg.screen + 1})">متابعة</button>`
        : `<button class="btn-continue" onclick="goTo(${cfg.screen + 1})">متابعة</button>`}
      <button class="btn-back" onclick="goTo(${cfg.screen - 1})">رجوع</button>`;
    app.insertBefore(sec, backRef);
  });
}
function guidedAnswer(screen, el) {
  const st = guidedState[screen];
  if (st.done) return;
  st.done = true;
  st.selected = Number(el.dataset.idx);
  const cfg = GUIDED.find(g => g.screen === screen);
  document.querySelectorAll(`#g${screen} .gc-opt`).forEach(o => {
    const idx = Number(o.dataset.idx);
    o.classList.add('locked');
    o.classList.remove('selected');
    o.setAttribute('aria-checked', o === el ? 'true' : 'false');
    if (idx === cfg.q.correct) o.classList.add('correct');
    if (idx === st.selected) o.classList.add('chosen');   /* 25.11: the pick is ALWAYS marked - a right pick = lavender + ✓ (Figma 4384:35466) */
  });
  document.getElementById(`g${screen}-check`).disabled = false;
}
/* before engine.js's DOMContentLoaded handler counts and opens the screens */
document.addEventListener('DOMContentLoaded', buildGuidedScreens);


/* ═══ helpers lifted verbatim from central-tendency-01 unit-js/math/unit.js (= read-visual-rep-02) ═══ */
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
    if (b.hasAttribute('data-tail-at')) {          /* 25.11 (ds 1): a photo bubble whose tail points DOWN at the speaker */
      const td = 17;
      svg = `<svg class="bubble-shape" style="left:0;top:0;width:${w}px;height:${h + td}px" ` +
        `viewBox="0 0 ${w} ${h + td}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
        `<path d="${bubblePathBottom(w, h, parseFloat(b.dataset.tailAt))}" fill="white" stroke-width="2" stroke-linejoin="round"/></svg>`;
    } else if (b.classList.contains('side-bubble--right')) {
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
      /* Elad 22.11 (standing, every unit): the gesture is the GLOVE HAND, not the arrow cursor (air-uses-01 hand.svg) */
      '<div class="drag-hint__cursor drag-hint__hand"><img src="../unit-assets/img/hint/hand.svg" alt=""></div>' +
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
    '<div class="click-hint__ripple1"><img src="../unit-assets/img/hint/ripple-ring-1.svg?v=2" alt=""></div>' +
    '<div class="click-hint__ripple2"><img src="../unit-assets/img/hint/ripple-ring-2.svg" alt=""></div>' +
    SPARK_DIRS.map(([dx, dy], i) =>
      `<div class="click-hint__spark" style="--dx:${dx}px; --dy:${dy}px; --d:${i * 3}ms"><img src="../unit-assets/img/hint/spark.svg?v=2" alt=""></div>`
    ).join('') +
    '<div class="click-hint__cursor click-hint__hand"><img src="../unit-assets/img/hint/hand.svg" alt=""></div>';   /* glove hand (Elad 22.11) */
  return el;
}

const P3_STAGE = {};   /* no staged screen in component 01 */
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

/* ═══════════════════════════════════════════════════════════════════
   Scroll screens with ENGINE questions inside (deck 37+38 = S25, 44+45 = S31) - Elad 22.11 chose the scroll set:
   central-tendency-01 comp 01 S7's block (= character-materials-02, 26.10, approved ScrollSetScreen policy, maven §8l)
   LIFTED AS IS below (cmSS*, cmEmbed*). Sections open step by step; each question has its own צדקתי? + inline
   feedback; the screen's המשך opens once every question is answered AND the end was reached.
   ═══════════════════════════════════════════════════════════════════ */
const CM_SCROLL_QS = [];
const cmSS = { scr: {} };
const cmSSq = id => CM_SCROLL_QS.find(q => q.id === id);
const cmSSBox = id => document.querySelector(`[data-ss-q="${id}"]`);
const cmSSScr = n => (cmSS.scr[n] = cmSS.scr[n] || { end: false, devOpen: 0, hintTop: 0 });
const cmSSQs = n => CM_SCROLL_QS.filter(q => q.screen === n);
const CM_BULB = `<svg class="quiz-hint-icon" viewBox="0 0 25.9999 22.2883" fill="none" aria-hidden="true"><path d="M17.7925 2.76345C16.3676 1.37911 14.5057 0.68776 12.5488 0.815545C9.07995 1.04163 6.27286 3.9168 6.01796 7.50134C5.85646 9.77363 6.7035 11.9443 8.34374 13.4548C9.23036 14.2723 9.74016 15.465 9.74016 16.7265H11.2284H14.7733H16.2615C16.2615 15.4847 16.7919 14.2707 17.7181 13.3959C19.17 12.0263 20.0012 10.0751 20.0012 8.04361C20.0012 6.01215 19.1953 4.12486 17.7909 2.76018L17.7925 2.76345ZM13.0001 5.54524C11.6701 5.54524 10.5856 6.66582 10.5856 8.04525C10.5856 8.46956 10.2515 8.81524 9.84149 8.81524C9.43143 8.81524 9.09736 8.46956 9.09736 8.04525C9.09736 5.8172 10.8484 4.00527 13.0001 4.00527C13.4133 4.00527 13.7473 4.35094 13.7473 4.77525C13.7473 5.19957 13.4133 5.54524 13.0001 5.54524Z" fill="currentColor"/><path d="M9.73858 19.6245C9.73858 20.3289 9.99823 20.9908 10.478 21.4904L10.4938 21.5068C10.9783 22.0098 11.6242 22.2883 12.3114 22.2883H13.6888C14.3775 22.2883 15.025 22.0114 15.5111 21.5052C15.9956 21.0039 16.2631 20.3355 16.2631 19.6277V17.9895H9.73858V19.6245ZM11.2268 19.5294H14.7717V19.6277C14.7717 19.9243 14.6609 20.2077 14.4566 20.419C14.254 20.6254 13.9753 20.7483 13.6888 20.7483H12.3114C12.028 20.7483 11.7588 20.6336 11.5561 20.4305L11.5451 20.4174C11.3424 20.211 11.2268 19.9226 11.2268 19.6261V19.5311V19.5294Z" fill="currentColor"/><path d="M25.2558 7.27531H22.607C22.1954 7.27531 21.8629 7.62099 21.8629 8.0453C21.8629 8.46961 22.197 8.81529 22.607 8.81529H25.2558C25.6674 8.81529 25.9999 8.46961 25.9999 8.0453C25.9999 7.62099 25.6658 7.27531 25.2558 7.27531Z" fill="currentColor"/><path d="M4.1386 8.0453C4.1386 7.61935 3.80453 7.27531 3.39447 7.27531H0.744124C0.332481 7.27531 0 7.62099 0 8.0453C0 8.46961 0.334064 8.81529 0.744124 8.81529H3.39289C3.80453 8.81529 4.13701 8.46961 4.13701 8.0453H4.1386Z" fill="currentColor"/><path d="M20.8702 3.11398C21.0175 3.11398 21.1663 3.06811 21.2961 2.97472L23.4667 1.40198C23.804 1.15788 23.8847 0.677863 23.6488 0.328911C23.4129 -0.0200418 22.949 -0.105232 22.6118 0.140509L20.4412 1.71325C20.1039 1.95736 20.0232 2.43737 20.2591 2.78632C20.4032 3.00094 20.6343 3.11562 20.8702 3.11562V3.11398Z" fill="currentColor"/><path d="M4.70372 13.1172L2.53309 14.69C2.19586 14.9341 2.11512 15.4141 2.35102 15.763C2.49509 15.9777 2.72625 16.0923 2.96215 16.0923C3.10939 16.0923 3.25822 16.0465 3.38804 15.9531L5.55867 14.3803C5.8959 14.1362 5.97665 13.6562 5.74074 13.3073C5.50484 12.9583 5.04095 12.8731 4.70372 13.1189V13.1172Z" fill="currentColor"/><path d="M23.4668 14.6884L21.2961 13.1157C20.9589 12.8716 20.495 12.9567 20.2591 13.3041C20.0232 13.653 20.1055 14.133 20.4412 14.3771L22.6118 15.9499C22.7416 16.0449 22.8904 16.0891 23.0377 16.0891C23.272 16.0891 23.5032 15.9744 23.6488 15.7598C23.8847 15.4109 23.8024 14.9309 23.4668 14.6868V14.6884Z" fill="currentColor"/><path d="M5.55869 1.71322L3.38806 0.140478C3.05083 -0.103625 2.58694 -0.0184349 2.35104 0.328879C2.11513 0.677832 2.19746 1.15785 2.53311 1.40195L4.70374 2.97469C4.83356 3.06971 4.98239 3.11395 5.12963 3.11395C5.36395 3.11395 5.5951 2.99927 5.74076 2.78465C5.97666 2.4357 5.89434 1.95569 5.55869 1.71158V1.71322Z" fill="currentColor"/></svg>`;
function cmScrollBuild() {
  if (typeof CM_SCROLL_QS === 'undefined') return;
  CM_SCROLL_QS.forEach(q => {
    const scroll = document.getElementById(`s${q.screen}-scroll`);
    if (!scroll) return;   /* another component's screen */
    cmSS[q.id] = { attempts: 0, done: false, sel: [] };
    const stem = scroll.querySelector(`[data-ss-stem="${q.id}"]`);
    if (stem && q.stem) stem.innerHTML = q.stem;
    const tbl = scroll.querySelector(`[data-ss-table="${q.id}"]`);
    if (tbl && q.content) tbl.innerHTML = q.content;
    const box = cmSSBox(q.id);
    if (!box) return;
    const multi = q.type === 'multi';
    /* 26.10: a dropdown question (deck 57's key tree) - selects in the layout */
    const ddSel = i => `<select class="dd-select" data-slot="${i}" onchange="cmSSDropChange('${q.id}')">
      <option value="" disabled hidden selected>${q.blanks[i].placeholder || 'اختاروا'}</option>${q.blanks[i].pool.map(v => `<option value="${v}">${v}</option>`).join('')}</select>`;
    const answers = q.type === 'dropdown'
      ? q.layout.replace(/\{\{(\d+)\}\}/g, (_, i) => ddSel(Number(i)))
      : null;
    box.innerHTML = answers !== null ? `${answers}
      <div class="cm-ss-actions">
        <button type="button" class="quiz-check cm-ss-check" disabled onclick="cmSSCheck('${q.id}')"><span class="nav-label" data-label="هل إجابتي صحيحة؟">هل إجابتي صحيحة؟</span></button>
        ${q.hint && q.hintPolicy !== 'none' ? `<button type="button" class="quiz-hint cm-ss-hintbtn"${q.hintPolicy === 'after-wrong' ? ' hidden' : ''} aria-expanded="false" onclick="cmSSHintToggle('${q.id}')">${CM_BULB}<span class="nav-label" data-label="هل يمكنني الحصول على تلميح؟">هل يمكنني الحصول على تلميح؟</span></button>` : ''}
      </div>
      <div class="cm-ss-fb" aria-live="polite"></div>` : `
      <div class="scq-answers" role="${multi ? 'group' : 'radiogroup'}" aria-label="خيارات الإجابة">
        ${q.options.map(o => `
        <div class="scq-opt ${multi ? 'is-multi' : ''}" role="${multi ? 'checkbox' : 'radio'}" aria-checked="false" tabindex="0"
             data-id="${o.id}" onclick="cmSSSelect('${q.id}', this)"
             onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();cmSSSelect('${q.id}', this);}">
          <span class="scq-radio ${multi ? 'is-box' : ''}"></span>
          <span class="scq-opt-text">${o.html}</span>
        </div>`).join('')}
      </div>
      <div class="cm-ss-actions">
        <button type="button" class="quiz-check cm-ss-check" disabled onclick="cmSSCheck('${q.id}')"><span class="nav-label" data-label="هل إجابتي صحيحة؟">هل إجابتي صحيحة؟</span></button>
        ${q.hint && q.hintPolicy !== 'none' ? `<button type="button" class="quiz-hint cm-ss-hintbtn"${q.hintPolicy === 'after-wrong' ? ' hidden' : ''} aria-expanded="false" onclick="cmSSHintToggle('${q.id}')">${CM_BULB}<span class="nav-label" data-label="هل يمكنني الحصول على تلميح؟">هل يمكنني الحصول على تلميح؟</span></button>` : ''}
      </div>
      <div class="cm-ss-fb" aria-live="polite"></div>`;
  });
  document.querySelectorAll('.cm-ss-screen').forEach(sec => {
    const n = Number(sec.dataset.screen), scroll = document.getElementById(`s${n}-scroll`);
    if (!scroll) return;
    /* the gesture goes on the learner's own scroll - not on the smooth
       scrollIntoView that brings a feedback panel into view (a move of 40px+
       away from where the hint was shown) */
    scroll.addEventListener('scroll', () => {
      const h = document.getElementById(`s${n}-hint-scroll`);
      if (h && Math.abs(scroll.scrollTop - cmSSScr(n).hintTop) > 40) h.remove();
      cmSSLatchEnd(n);
    }, { passive: true });
    cmSSReveal(n);
  });
}
/* Elad 26.10: the scroll opens step by step - a section AFTER an unanswered
   question stays closed until that question is answered (S5: deck 8 + 9 show on
   entry; 9 opens 10 + 11, 11 opens 12 + 13, 13 opens 14, 14 opens 15).
   `devOpen` lets the DEV bar's n.k reach a section without answering. */
function cmSSReveal(n) {
  const secs = [...document.querySelectorAll(`#s${n} .cm-ss-sec`)];
  let open = true;
  secs.forEach((sec, i) => {
    sec.classList.toggle('is-locked', !open && i >= cmSSScr(n).devOpen);
    const qb = sec.querySelector('[data-ss-q]');
    if (qb && !(cmSS[qb.dataset.ssQ] && cmSS[qb.dataset.ssQ].done)) open = false;
    const eb = sec.querySelector('[data-embed-q]');
    if (eb && !(typeof quizState !== 'undefined' && quizState[eb.dataset.embedQ] && quizState[eb.dataset.embedQ].done)) open = false;
  });
}
/* the scroll gesture beside the bar whenever there is more below the view -
   on entry and again each time an answer opens the next section (Elad 26.10) */
function cmSSHint(n, delay) {
  const sec = document.getElementById(`s${n}`), sc = document.getElementById(`s${n}-scroll`);
  if (!sec || !sc || typeof makeClickHint !== 'function') return;
  setTimeout(() => {
    if (!sec.classList.contains('active')) return;
    const id = `s${n}-hint-scroll`, old = document.getElementById(id);
    if (old) old.remove();
    if (sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 8) return;   /* nothing more below */
    cmSSScr(n).hintTop = sc.scrollTop;
    const hint = makeClickHint(id);
    hint.addEventListener('animationend', e => {
      if (e.target === hint && e.animationName === 'hintDrift') hint.remove();
    });
    sec.appendChild(hint);
  }, delay);
}
function cmSSLatchEnd(n) {
  const sc = document.getElementById(`s${n}-scroll`);
  /* "the end" is the end of the WHOLE scroll: only once the last section is open */
  const last = document.querySelector(`#s${n} .cm-ss-sec:last-child`);
  if (sc && sc.clientHeight && last && !last.classList.contains('is-locked') &&
      sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 8) cmSSScr(n).end = true;
  cmSSGate(n);
}
function cmSSGate(n) {
  const btn = document.getElementById(`s${n}-continue`);
  if (!btn || typeof CM_SCROLL_QS === 'undefined') return;
  const embedsDone = (typeof QUESTIONS === 'undefined') || QUESTIONS.filter(q => q.embedIn === n)
    .every(q => quizState[q.screen] && quizState[q.screen].done);
  const qsDone = embedsDone && cmSSQs(n).every(q => cmSS[q.id] && cmSS[q.id].done);
  /* Elad 25.11 (ds 25, every scroll screen): once every question is answered (its feedback is on screen) המשך is open -
     no need to scroll to the very end. A scroll with NO question still asks for the end. */
  const hasQs = cmSSQs(n).length > 0 || (typeof QUESTIONS !== 'undefined' && QUESTIONS.some(q => q.embedIn === n));
  btn.disabled = !(qsDone && (hasQs || cmSSScr(n).end));
}
function cmSSAllDone(n) {
  return (typeof QUESTIONS === 'undefined' || QUESTIONS.filter(q => q.embedIn === n).every(q => quizState[q.screen] && quizState[q.screen].done))
    && cmSSQs(n).every(q => cmSS[q.id] && cmSS[q.id].done);
}
/* on entry: re-check the gate, and show the scroll gesture when there is more
   below (measured on entry - a display:none scroller measures 0) */
function cmScrollEnter(n) {
  if (!document.getElementById(`s${n}-scroll`)) return;
  cmSSReveal(n);
  cmSSLatchEnd(n);
  /* Elad 25.11 (ds 31, "two gestures are confusing"): while an unanswered question is fully in view the scroll gesture
     waits - it comes after צדקתי (cmEmbed's check), when the next section opens. It still shows on entry when the open
     question itself runs below the view. */
  if (!cmSSPendingInView(n)) cmSSHint(n, 320);
}
function cmSSPendingInView(n) {
  const sc = document.getElementById(`s${n}-scroll`);
  if (!sc) return false;
  const host = [...sc.querySelectorAll('.cm-ss-sec:not(.is-locked) [data-embed-q], .cm-ss-sec:not(.is-locked) [data-ss-q]')].find(h => {
    const id = h.dataset.embedQ || h.dataset.ssQ;
    return !((typeof quizState !== 'undefined' && quizState[id] && quizState[id].done) || (cmSS[id] && cmSS[id].done));
  });
  if (!host) return false;
  const check = host.querySelector('.quiz-check') || host;
  return check.getBoundingClientRect().bottom <= sc.getBoundingClientRect().bottom + 1;
}
/* DEV bar: "n.k" lands on the k-th deck slide inside a scroll screen and
   reports the step back, so the arrows walk n.1 … n.last (engine.js hook) */
function devGoToStep(n, k) {
  const sc = document.getElementById(`s${n}-scroll`);
  if (!sc) return;
  cmSSScr(n).devOpen = Math.max(cmSSScr(n).devOpen, k);   /* review only: open up to slide k */
  cmSSReveal(n);
  const sec = sc.querySelectorAll('.cm-ss-sec')[k - 1];
  if (!sec) return;
  sc.scrollTop = sec.offsetTop;
  if (window.parent !== window) window.parent.postMessage({ type: 'DEV_SCREEN', screen: n, step: k }, '*');
}
/* ── an ENGINE question embedded in a scroll section (26.10, deck 69: a drag in a
   scroll). Its QUESTIONS entry carries `embedIn: <host screen>` and a pseudo screen
   number outside every part range, so quizBuildScreens skips it; here it is built
   into [data-embed-q] as a .quiz-screen wrapper, so the engine's own drag, marks,
   retry, partly-right wording, answer toggle and hint card all work unchanged. The
   scroll-set rules hold: its צדקתי? sits under the question and never becomes המשך,
   the feedback is inline, the screen's המשך is the only way on. ── */
function cmEmbedBuild() {
  if (typeof QUESTIONS === 'undefined') return;
  QUESTIONS.filter(q => q.embedIn !== undefined).forEach(q => {
    const host = document.querySelector(`[data-embed-q="${q.screen}"]`);
    if (!host) return;
    quizState[q.screen] = { attempts: 0, done: false, hintUsed: false, selected: null, selectedSet: [], drops: {} };
    host.innerHTML = `<div class="quiz-screen cm-embed" id="q${q.screen}" data-screen="${q.screen}">
      ${q.stem ? `<div class="quiz-stem">${q.stem}</div>` : ''}
      ${quizInteractionHTML(q)}
      <div class="cm-ss-actions">
        <button type="button" class="quiz-check cm-ss-check" id="q${q.screen}-check" disabled onclick="cmEmbedCheck(${q.screen})"><span class="nav-label" data-label="هل إجابتي صحيحة؟">هل إجابتي صحيحة؟</span></button>
        ${q.hintPolicy === 'none' ? '' : `<button type="button" class="quiz-hint cm-ss-hintbtn" id="q${q.screen}-hint" onclick="quizOpenHint(${q.screen})"${q.hintPolicy === 'after-wrong' ? ' style="visibility:hidden"' : ''}>${CM_BULB}<span class="nav-label" data-label="هل يمكنني الحصول على تلميح؟">هل يمكنني الحصول على تلميح؟</span></button>`}
      </div>
      <div class="quiz-feedbox" id="q${q.screen}-feedbox"></div>
    </div>`;
    if (q.type === 'dnd') quizDndRender(q.screen, q);
    /* resolved: the bar label stays צדקתי? (disabled), the host scroll opens on */
    window[`s${q.screen}Resolved`] = () => {
      const c = document.getElementById(`q${q.screen}-check`);
      if (c) { navLabel(c, 'هل إجابتي صحيحة؟'); c.disabled = true; }
      cmSSReveal(q.embedIn); cmSSGate(q.embedIn);
      /* 25.11: after the LAST question no gesture - nothing left to do below. QA 29.11 (Elad, ds 44 and after): no
         gesture either when the answer opens the LAST question - the learner already knows the screen scrolls. */
      const left = QUESTIONS.filter(x => x.embedIn === q.embedIn && !(quizState[x.screen] && quizState[x.screen].done)).length;
      if (!cmSSAllDone(q.embedIn) && (q.embedIn < 44 || left > 1)) cmSSHint(q.embedIn, 900);
      const fb = document.getElementById(`q${q.screen}-feedbox`);
      if (fb) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
  });
}
function cmEmbedCheck(n) {
  const st = quizState[n];
  if (!st || st.done) return;   /* the engine would treat a second press as "next" */
  quizCheck(n);
  const fb = document.getElementById(`q${n}-feedbox`);
  if (fb && !st.done) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
/* on entering a host screen: the drag gesture hint, measured now (visible) */
function cmEmbedEnter(host) {
  QUESTIONS.filter(q => q.embedIn === host && q.type === 'dnd').forEach(q => quizDndHintInit(q.screen));
}



/* ═══ component 02 · the question stepper on the screens the engine does not build (scroll hosts, the hangman, the tip):
   `data-stepper="group:index:total"` -> the engine's own strip (quizStepperHTML), painted from the group's state ═══ */
function fa3StepperBuild() {
  document.querySelectorAll('.screen[data-stepper]').forEach(sec => {
    if (sec.querySelector('.qstepper')) return;
    const [group, index, total] = sec.dataset.stepper.split(':');
    sec.insertAdjacentHTML('afterbegin', quizStepperHTML({ step: { group, index: Number(index), total: Number(total) } }));
  });
}
function fa3StepperPaint(sec) {
  const bar = sec && sec.querySelector('.qstepper');
  if (!bar || !sec.dataset.stepper) return;
  const [group, index] = sec.dataset.stepper.split(':');
  quizStepperPaint(bar, group, Number(index));
}
document.addEventListener('DOMContentLoaded', fa3StepperBuild);

/* ═══ S27 · deck 40 - the hangman game (ours, from the notes' prompt). המשך opens when the game ends (win or loss); a
   finished game stays finished on a return (the iframe is not reloaded) ═══ */
window.lomdaState.hangmanDone = window.lomdaState.hangmanDone || false;
window.addEventListener('message', e => {
  if (!e.data || e.data.type !== 'fa3-hangman' || !e.data.done) return;
  window.lomdaState.hangmanDone = true;
  const c = document.getElementById('s27-continue');
  if (c) c.disabled = false;
});
function fa3HangmanEnter() {
  const c = document.getElementById('s27-continue');
  if (c) c.disabled = !window.lomdaState.hangmanDone;
}

/* build the scroll sets + their embedded engine questions (the script runs at the end of <body>: the DOM is in) */
cmScrollBuild();
cmEmbedBuild();
/* an embedded dropdown starts on its placeholder like an engine-built one (quizBuildScreens does this for its own screens) */
document.querySelectorAll('.cm-embed .dd-select').forEach(sel => { sel.selectedIndex = -1; });

/* func-agebric-03: an embedded question that resolves also paints its host screen's stepper (after cmEmbedBuild made the hooks) */
(function () {
  if (typeof QUESTIONS === 'undefined') return;
  QUESTIONS.filter(q => q.embedIn !== undefined).forEach(q => {
    const base = window[`s${q.screen}Resolved`];
    if (typeof base !== 'function') return;
    window[`s${q.screen}Resolved`] = () => { base(); const sec = document.getElementById('s' + q.embedIn); if (sec) fa3StepperPaint(sec); };
  });
})();

/* ═══ S29 · deck 42 - "ליד הידעת? יופיע אייקון או חיווי ללחיצה": the glove-hand click gesture on the trigger (plays twice, then
   goes; gone once the popup was opened) ═══ */
function fa3KnowHint() {
  const btn = document.querySelector('#q29 .popup-trigger');
  if (!btn || btn.dataset.opened || document.getElementById('s29-hint-know')) return;
  btn.addEventListener('click', () => { btn.dataset.opened = '1'; const h = document.getElementById('s29-hint-know'); if (h) h.remove(); }, { once: true });
  const hint = makeClickHint('s29-hint-know');
  hint.addEventListener('animationend', e => { if (e.animationName === 'hintR1Op') hint.remove(); });
  btn.appendChild(hint);
}

/* ═══ S30 · deck 43 (Elad 22.11 "align the sentences to the table row center"): each note's centre = its row's measured
   centre (stage px), on entry and on resize ═══ */
function fa3TipAlign() {
  const sec = document.getElementById('s30');
  if (!sec || !sec.classList.contains('active')) return;
  const k = stageScale() || 1, sr = sec.getBoundingClientRect();
  const rows = sec.querySelectorAll('.fa3-orchard tr'), notes = sec.querySelectorAll('.fa3-tip-note');
  notes.forEach((n, i) => {
    const r = rows[i] && rows[i].getBoundingClientRect();
    if (!r) return;
    const mid = (r.top + r.height / 2 - sr.top) / k;
    n.style.top = (mid - n.offsetHeight / 2) + 'px';
  });
}
window.addEventListener('resize', () => requestAnimationFrame(fa3TipAlign));

/* ═══ S28 · deck 41 (Elad 22.11 "doesn't show the hanging man from the slide before"): the picture = the learner's own
   hangman from S27 - the game reports its error count on every guess; with no game played yet (a DEV jump) the
   drawing keeps 4 limbs ═══ */
window.addEventListener('message', e => {
  if (e.data && e.data.type === 'fa3-hangman-state') window.lomdaState.hangmanWrong = e.data.wrong;
});
function fa3HangmanPic() {
  const fig = document.querySelector('#q28 .fa3-hm-pic');
  if (!fig) return;
  const n = typeof window.lomdaState.hangmanWrong === 'number' ? window.lomdaState.hangmanWrong : 4;
  fig.querySelectorAll('[data-limb]').forEach(el => { el.style.display = Number(el.dataset.limb) < n ? '' : 'none'; });
  const cap = fig.querySelector('figcaption');
  if (cap) cap.textContent = `أخطاء: ${n} من 6`;
  const limbs = ['رأس', 'جسم', 'اليد اليمنى', 'اليد اليسرى', 'الرجل اليمنى', 'الرجل اليسرى'].slice(0, n);
  fig.setAttribute('aria-label', 'رسم الرجل المشنوق من اللعبة: منصّة الشنق' + (limbs.length ? '، وعليها ' + limbs.join(', ') : '، دون أعضاء') + `. أخطاء: ${n} من 6.`);
}

/* ═══ component 03: the live pieces of the static scroll screens come from questions.js (one source) - the f(x) = 80x graph
   (deck 51) and the h(x) = 11x table (deck 54) ═══ */
document.querySelectorAll('.fa3-cg-slot').forEach(el => { if (typeof fa3CarGraph === 'function') el.outerHTML = fa3CarGraph(); });
document.querySelectorAll('.fa3-h11-slot').forEach(el => { if (typeof H11_TABLE !== 'undefined') el.innerHTML = H11_TABLE; });

/* ═══ component 05 · popups 66 / 72 ("מה זה ריבית?", "הידעת?") - the reminder card's look, X 40x40, Escape closes, focus
   returns to the trigger ═══ */
let fa3PopFrom = null, fa3PopId = null;
function fa3PopOpen(id, btn) {
  const pop = document.getElementById(id);
  if (!pop) return;
  rvPaintCharacters(pop);
  pop.classList.remove('hidden');
  fa3PopFrom = btn; fa3PopId = id;
  const h = btn && btn.querySelector('.click-hint'); if (h) h.remove();
  pop.querySelector('.fa3-reminder-close').focus({ preventScroll: true });
}
function fa3PopClose() {
  if (!fa3PopId) return;
  document.getElementById(fa3PopId).classList.add('hidden');
  if (fa3PopFrom) fa3PopFrom.focus({ preventScroll: true });
  fa3PopId = null;
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && fa3PopId) fa3PopClose(); });

/* ═══ staged reveals (the deck's "בהדרגה": deck 69 bubbles, deck 76 lines) - first visit only, never gates המשך
   (staged reveals are back since 09.11; [[no-gradual-reveal]] REVERTED) ═══ */
const fa3StageSeen = {};
function fa3StageEnter(sec) {
  const items = [...sec.querySelectorAll('.fa3-stage')];
  if (!items.length) return;
  if (fa3StageSeen[sec.id] || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) { items.forEach(i => i.classList.add('is-in')); return; }
  fa3StageSeen[sec.id] = true;
  items.forEach(i => i.classList.remove('is-in'));
  items.forEach((it, k) => setTimeout(() => { it.classList.add('is-in'); if (typeof decorateBubbles === 'function') decorateBubbles(sec); }, 400 + k * 1100));
}


/* ═══ 25.11 QA (Elad) · S6 video gate + S11 back ═══
   S6: המשך opens only when the YouTube clip has ENDED (player state 0, read over the IFrame postMessage channel -
   no external script). Once seen it stays open. Safety: a player ERROR opens the button at once, and if the player never
   answers (offline, blocked) it opens after 8 s so no learner is ever stuck. Leaving the screen stops the clip.
   S11: חזרה after the VIDEO path returns to the selection screen (S5); after the reading path, to the last carousel page. */
let fa3Path = null, fa3VidDone = false, fa3S7From = 5;
try { fa3VidDone = sessionStorage.getItem('fa3-vid-done') === '1'; } catch (e) {}
function fa3S11Back() { goTo(fa3Path === 6 ? 5 : 10); }
function fa3YtPost(f, msg) { try { f.contentWindow.postMessage(JSON.stringify(msg), '*'); } catch (e) {} }
function fa3YtListen(f) {
  let tries = 0;
  clearInterval(f._fa3Listen);
  f._fa3Listen = setInterval(() => {
    if (f.dataset.ytHeard === '1' || ++tries > 40) { clearInterval(f._fa3Listen); return; }
    fa3YtPost(f, { event: 'listening', id: f.id, channel: 'widget' });
  }, 400);
}
function fa3VidOpen() {
  fa3VidDone = true;
  try { sessionStorage.setItem('fa3-vid-done', '1'); } catch (e) {}
  const b = document.getElementById('s6-continue');
  if (b) b.disabled = false;
}
window.addEventListener('message', e => {
  if (!/youtube(-nocookie)?\.com$/.test((e.origin || '').replace(/^https?:\/\/(www\.)?/, ''))) return;
  const f = document.getElementById('s6-yt');
  if (!f || f.contentWindow !== e.source) return;
  let d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (err) { return; }
  f.dataset.ytHeard = '1';
  if (d && d.event === 'onError') { fa3VidOpen(); return; }   /* the clip cannot play (embed refused, removed, file://): never lock */
  if (d && d.info && d.info.playerState === 0) fa3VidOpen();
});
function fa3VidEnter() {
  const f = document.getElementById('s6-yt'), b = document.getElementById('s6-continue');
  if (!f || !b) return;
  b.disabled = !fa3VidDone;
  if (fa3VidDone) return;
  if (!f._fa3Wired) { f._fa3Wired = true; f.addEventListener('load', () => { f.dataset.ytHeard = ''; fa3YtListen(f); }); }
  fa3YtListen(f);
  clearTimeout(f._fa3Safe);
  f._fa3Safe = setTimeout(() => { if (f.dataset.ytHeard !== '1' && currentScreen === 6) fa3VidOpen(); }, 8000);
}
function fa3YtStop(n) {
  const f = document.getElementById('s6-yt');
  if (!f) return;
  if (n === 6) { f.dataset.shown = '1'; return; }
  if (f.dataset.shown !== '1') return;
  f.dataset.shown = '';
  f.dataset.ytHeard = '';
  f.src = f.src;
}

/* ═══ QA 29.11 · producer voice-over (deck 63 / 65 / 83 -> ds 44 / 45 / 56): the Figma "Text Reading with Audio" mode
   button (האזנה / עצירה), lifted from materials-uses-01 muRead*. Standing rule 24.11: the text is on screen from the
   start, the narration plays on demand and never gates המשך. Leaving the screen stops it. ═══ */
const FA3_NARR = { 44: 'narration-s44.mp3', 45: 'narration-s45.mp3', 56: 'narration-s56.mp3' };
const FA3_READ_ICON = `<span class="tra-icon" aria-hidden="true">
  <img class="tra-ico-bg" src="../unit-assets/img/audio/circle.svg" alt="">
  <img class="tra-ico tra-ico-play" src="../unit-assets/img/audio/play.svg" alt="">
  <img class="tra-ico tra-ico-play-h" src="../unit-assets/img/audio/play-hover.svg" alt="">
  <img class="tra-ico tra-ico-bar1" src="../unit-assets/img/audio/pause-bar-1.svg" alt="">
  <img class="tra-ico tra-ico-bar2" src="../unit-assets/img/audio/pause-bar-2.svg" alt="">
  <img class="tra-ico tra-ico-pause-h" src="../unit-assets/img/audio/pause-hover.svg" alt=""></span>`;
function fa3ReadEls(n) { return { a: document.getElementById(`s${n}-narration`), b: document.getElementById(`s${n}-audio`) }; }
function fa3ReadPaint(n) {
  const { a, b } = fa3ReadEls(n);
  if (!a || !b) return;
  const on = !a.paused && !a.ended;
  b.classList.toggle('is-playing', on);
  b.setAttribute('aria-pressed', String(on));
  b.setAttribute('aria-label', on ? 'إيقاف القراءة الصوتية' : 'الاستماع إلى النص');
  const l = b.querySelector('.tra-label');
  if (l) l.textContent = on ? l.dataset.pause : l.dataset.play;
}
function fa3ReadEnsure(n) {
  if (!FA3_NARR[n] || document.getElementById(`s${n}-audio`)) return;
  const sec = document.querySelector(`.screen[data-screen="${n}"]`);
  const host = sec && (sec.querySelector('.cm-ss-text') || sec.querySelector('.quiz-stem'));
  if (!host) return;
  sec.insertAdjacentHTML('afterbegin', `<audio id="s${n}-narration" src="../unit-assets/audio/${FA3_NARR[n]}?v=2026121201ar" preload="auto"></audio>`);
  host.insertAdjacentHTML('afterbegin', `<button type="button" class="tra-btn" id="s${n}-audio" aria-label="الاستماع إلى النص" aria-pressed="false" onclick="fa3ReadToggle(${n})">` +
    `<span class="tra-label" data-play="استماع" data-pause="إيقاف">استماع</span>${FA3_READ_ICON}</button>`);
  const a = document.getElementById(`s${n}-narration`);
  ['play', 'pause', 'ended'].forEach(ev => a.addEventListener(ev, () => fa3ReadPaint(n)));
}
function fa3ReadToggle(n) {
  const { a } = fa3ReadEls(n);
  if (!a) return;
  if (a.paused || a.ended) { if (a.ended) a.currentTime = 0; const p = a.play(); if (p && p.catch) p.catch(() => {}); }
  else a.pause();
  fa3ReadPaint(n);
}
function fa3ReadLeave(n) {
  const { a } = fa3ReadEls(n);
  if (a && !a.paused) { a.pause(); fa3ReadPaint(n); }
}

/* Elad 02.12 (ds 25): a decorative clip marked data-plays="N" runs N times, then rests on its last frame; a revisit of the
   screen plays it N times again */
document.addEventListener('ended', e => {
  const v = e.target; if (!v.matches || !v.matches('video[data-plays]')) return;
  v._played = (v._played || 0) + 1;
  if (v._played < Number(v.dataset.plays)) { v.currentTime = 0; const p = v.play(); if (p && p.catch) p.catch(() => {}); }
}, true);
(function () {
  const reset = window.resetScreenState;
  if (typeof reset !== 'function') return;
  window.resetScreenState = function (n) {
    const r = reset.apply(this, arguments);
    document.querySelectorAll(`[data-screen="${n}"] video[data-plays]`).forEach(v => {
      v._played = 0; try { v.currentTime = 0; } catch (e) {} const p = v.play(); if (p && p.catch) p.catch(() => {});
    });
    return r;
  };
})();

/* ds 45 · the magnifier beside the two rate graphs opens BOTH, side by side, in the shared zoom overlay */
function fa3GraphsZoom(btn) {
  const host = btn.closest('.quiz-screen, .cm-embed') || document;
  const box = document.createElement('div'); box.className = 'fa3-rg-zoombox';
  host.querySelectorAll('.fa3-rg-opt').forEach(o => {
    const c = document.createElement('div'); c.className = 'fa3-rg-zoomcard';
    c.appendChild(o.querySelector('.fa3-rg-label').cloneNode(true)); c.appendChild(o.querySelector('.fa3-rg-fig').cloneNode(true));
    box.appendChild(c);
  });
  quizNodeZoomOpen(box);
}
