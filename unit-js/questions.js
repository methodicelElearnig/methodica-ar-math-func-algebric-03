'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-func-algebric-03 - question + guided configs (יעד 22.3, MATH engine = central-tendency-01's
   math engine: read-visual-rep-02 quiz-engine). ONE array; each component builds only its own range
   (window.PART_CONFIG). Copy, keys and feedback = docs/forensics/slides-*.md (deck XML + render); popup line
   breaks = docs/forensics/popup-lines-all.md (PowerPoint render of the off-canvas popups).
   House wording: a single choice's final wrong = the deck title + "התשובה הנכונה מוצגת."; every non-choice
   final wrong = FB_FINAL_NONCHOICE (producer 04.11); partly right = the engine's partial titles (26.10).
   The deck types long dashes - written as a single hyphen (standing rule).
   ═══════════════════════════════════════════════════════════════════ */

const FB_FINAL_NONCHOICE = 'الإجابة غير صحيحة. الإجابة الصحيحة معروضة.';
const FB_RETRY = 'هذا خطأ، حاولوا مرة أخرى!';
const FB_SHOWN = '<br>الإجابة الصحيحة معروضة.';
const eq = (s) => `<span class="eq-ltr">${s}</span>`;
const FX = eq('f(x) = 3 + 0.5x');

/* the carousel run (deck 14-21): the shared title + the page's place in the 7-dot strip (unit.js fa3CarDecorate) */
const FA3_CAR_TITLE = 'متغيّر تابع ومتغيّر مستقل';

/* deck 21: the graph of f(x) = 3 + 0.5x, drawn live (the producer picture printed its axis numbers at ~7px on the
   slide - standing 17.11: axis numbers >= 18px, so a live SVG with the same look: grid, navy axes, blue line,
   the formula chip on top). x 0..19, y 0..13, every unit numbered as drawn. */
/* QA 29.11 (ds 55): `bare` = no function chip on the graph (the function is in the stem; the chip was not essential) -
   the plot then starts at the top of the frame */
function fa3Graph(bare) {
  const W = 560, L = 40, R = 540, T = bare ? 22 : 54, B = T + 276, H = B + 40;
  const mx = x => L + x / 19.6 * (R - L), my = y => B - y / 13.6 * (B - T), f = n => n.toFixed(1);
  let grid = '', num = '';
  for (let x = 1; x <= 19; x++) grid += `<line x1="${f(mx(x))}" y1="${f(my(0))}" x2="${f(mx(x))}" y2="${f(my(13.4))}"/>`;
  for (let y = 1; y <= 13; y++) grid += `<line x1="${f(mx(0))}" y1="${f(my(y))}" x2="${f(mx(19.4))}" y2="${f(my(y))}"/>`;
  for (let x = 0; x <= 19; x++) num += `<text x="${f(mx(x))}" y="${f(my(0) + 22)}" text-anchor="middle">${x}</text>`;
  for (let y = 1; y <= 13; y++) num += `<text x="${f(mx(0) - 8)}" y="${f(my(y) + 6)}" text-anchor="end">${y}</text>`;
  return `<svg class="fa3-graph" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img"
    aria-label="الرسم البياني للدالة f(x) = 3 + 0.5x: مستقيم يبدأ عند النقطة (0, 3) على المحور y ويصعد حتى النقطة (19, 12.5). المحور x مرقّم من 0 إلى 19، والمحور y من 0 إلى 13.">
    <rect class="fa3-graph-bg" x="1" y="1" width="${W - 2}" height="${H - 2}" rx="12"/>
    <g class="fa3-graph-grid">${grid}</g>
    <g class="fa3-graph-axis"><line x1="${f(mx(0))}" y1="${f(my(0))}" x2="${f(mx(19.5))}" y2="${f(my(0))}"/><line x1="${f(mx(0))}" y1="${f(my(0))}" x2="${f(mx(0))}" y2="${f(my(13.5))}"/>
      <path d="M${f(mx(19.5) + 10)},${f(my(0))} l-10,-5 v10 z"/><path d="M${f(mx(0))},${f(my(13.5) - 10)} l-5,10 h10 z"/></g>
    <line class="fa3-graph-line" x1="${f(mx(0))}" y1="${f(my(3))}" x2="${f(mx(19.4))}" y2="${f(my(12.7))}"/>
    <g class="fa3-graph-num">${num}</g>
    ${bare ? '' : `<rect class="fa3-graph-chip" x="${W / 2 - 92}" y="10" width="184" height="34" rx="10"/>
    <text class="fa3-graph-fn" x="${W / 2}" y="35" text-anchor="middle" direction="ltr">f(x) = 3 + 0.5x</text>`}
  </svg>`;
}

/* deck 5 / 33 / 34 pictures */
const fa3Tri = `<figure class="fa3-tri" role="img" aria-label="مثلث قائم الزاوية. طول الضلع القائم العمودي 5 سم، وطول الضلع القائم الأفقي x.">
  <img loading="lazy" src="../unit-assets/img/triangle-warmup.jpg" alt="" data-no-zoom>
  <span class="fa3-tri-lbl fa3-tri-lbl--5">5 سم</span><span class="fa3-tri-lbl fa3-tri-lbl--x">x</span>
</figure>`;
const imgOpt = (file, label, alt) => `<span class="if3-imgopt"><img loading="lazy" src="../unit-assets/img/${file}" alt="${alt}" data-no-zoom><span class="if3-imgopt-label">${label}</span></span>`;

/* ═══ feedback bodies (breaks = the deck popups' own) ═══ */
const S2_FB_OK = `<p>سعر الرحلة <strong>يعتمد</strong> على زمن الرحلة: كل دقيقة سفر<br>تضيف 0.5 شاقل.</p>`;
const S2_FB_NO = `<p>رهف لا تعرف بعدُ ما سعر الرحلة، لأنه <strong>يعتمد</strong><br><strong>على زمن الرحلة</strong>: كل دقيقة سفر تضيف 0.5 شاقل.</p><p>كلما سافرت دقائق أكثر، دفعت أكثر.</p>`;
const S7_FB = `<p>إذا زدنا زمن الرحلة إلى 14 دقيقة، سنكتشف أن تكلفة<br>الرحلة ستكون 10 شواقل.</p>`;
const S9_FB = `<p><strong>زمن الرحلة ${eq('x')} هو المتغيّر المستقل</strong>، لأننا<br>نختار قيمته.</p><p><strong>تكلفة الرحلة ${eq('f(x)')} هي المتغيّر التابع</strong>، لأنها<br>تتحدّد تبعًا لزمن الرحلة.</p>`;
const S10_RULE = `<p>المتغيّر المستقل ${eq('x')} يُمثَّل دائمًا على المحور x.</p><p>المتغيّر التابع ${eq('f(x)')} يُمثَّل دائمًا على المحور y.</p>`;
const S22_FB = `<p>عدد الساعات هو ما <strong>نتحكّم فيه</strong>، ولذلك هو<br><strong>المتغيّر المستقل</strong>.</p><p>مستوى اليقظة <strong>يعتمد</strong> على عدد الساعات، ولذلك هو<br><strong>المتغيّر التابع</strong>.</p>`;
const S23_FB = `<p>المتغيّر التابع يُحسب بواسطة الدالة<br>ونحصل عليه كقيمة ${eq('f(x)')}.</p><p>مساحة المثلث ${eq('f(x)')} <strong>تعتمد</strong> على طول الضلع القائم الناقص (x)،<br>ولذلك هي المتغيّر التابع.</p>`;

/* deck 21: each axis pair = "ציר:" + select / "משתנה:" + select, the label to the RIGHT of its select */
const AX_POOL = ['x', 'y'], VAR_POOL = ['تابع', 'مستقل'];

const QUESTIONS = [
  /* ═══ screen 2 · deck slide 5 · SingleChoiceQuestion over the station photo ═══
     Key = option 2 (green radio + pill; correct popup). Only a correct and a final popup exist -> ONE attempt.
     "ללא רמז". Rachel's bubble on the photo; the question card where the deck draws it. */
  {
    screen: 2,
    type: 'single',
    stem: `<span class="fa3-photoq-mark" hidden></span><p><strong>لماذا لا تعرف رهف بعدُ تكلفة الرحلة؟</strong></p>`,
    content: `<img loading="lazy" class="fa3-photoq-bg" src="../unit-assets/img/rental-station.jpg" alt="امرأة تنظر إلى محطة لتأجير الدراجات الكهربائية. تُعرض على المحطة أسعار التأجير: 3 شواقل رسوم فتح و0.5 شاقل لكل دقيقة سفر." data-no-zoom>
      <div class="speech-bubble side-bubble fa3-photo-bubble fa3-s2-bubble">لم أفهم، كم ستكلّفني الرحلة؟</div>`,
    options: [
      { id: 'a', html: 'سعر الرحلة <strong>يعتمد</strong> على نوع الدراجة' },
      { id: 'b', html: 'سعر الرحلة <strong>يعتمد</strong> على المدة التي تستغرقها الرحلة' },
      { id: 'c', html: 'سعر الرحلة <strong>يعتمد</strong> على مسافة الرحلة' },
    ],
    correct: 'b',
    maxAttempts: 1,
    hintPolicy: 'none',
    fb: {
      correct: { title: 'بالضبط!', body: S2_FB_OK },
      wrong:   { title: 'هذا مربك قليلًا، إليكم الإجابة الصحيحة:', body: S2_FB_NO },
    },
  },

  /* ═══ screen 7 · deck slide 14 · Carousel page 1 + Dropdown Question ═══
     Pool 7 / 10 / 14 (notes order), key 10 (3 + 0.5 · 14). One wrong popup only -> ONE attempt; "ללא רמז" (the
     deck's "?" icon is not built - KICKOFF Q). The live rental-station applet in the left column (the notes'
     prompt; the png is only its illustration). */
  {
    screen: 7,
    car: 1,
    type: 'dropdown',
    stem: `<span class="fa3-car-mark" hidden></span>
      <p>تعلّمنا حتى الآن أنه توجد في الدالة <strong>علاقة بين المتغيّرين ${eq('x')} و${eq('f(x)')}.</strong></p>
      <p class="rv2-gap"><strong class="fa3-accent">لنرَ العلاقة أثناء العمل:</strong><br><strong>جرّوا وحرّكوا</strong> في محطة التأجير زمن رحلة رهف (x)، ولاحظوا كيف تتغيّر تكلفة الرحلة ${eq('f(x)')} تبعًا لذلك.</p>
      <p class="rv2-gap">إذا احتاجت رهف إلى 14 دقيقة ركوب كي تستلم طردًا، فكم ستكلّف رحلتها؟</p>`,
    sentence: ['', ' ₪.'],
    blanks: [{ pool: ['7', '10', '14'], correct: '10' }],
    content: `<div class="fa3-applet" data-persist>${appletEmbed('../unit-assets/applets/rental-station.html?v=2026123001ar', 'تطبيق: محطة تأجير دراجات كهربائية. جرّوا زمن الرحلة وشاهدوا التكلفة', { w: 340, h: 530, boxW: 330, boxH: 514 })}</div>`,
    maxAttempts: 1,
    hintPolicy: 'none',
    fb: {
      correct: { title: 'صحيح! بداية جيدة.', body: '' },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S7_FB },
    },
  },

  /* ═══ screen 9 · deck slide 20 · Carousel page 6 + Dropdown Question ═══
     Both selects from one pool (זמן הנסיעה / עלות הנסיעה); keys from the answered render + feedback. A pool of two
     = ONE attempt (maven §1i). "ללא רמז". The applet stays in its place ("בשילוב יישומון"). */
  {
    screen: 9,
    car: 6,
    reminder: true,
    type: 'dropdown',
    stem: `<span class="fa3-car-mark" hidden></span>
      <p>الدالة التي تحسب تكلفة رحلة رهف مقابل ${eq('x')} دقائق سفر:<br>${FX}</p>`,
    sentence: ['<span class="fa3-dd-line">ما هو المتغيّر <strong>المستقل</strong>? ', '</span><br><span class="fa3-dd-line">ما هو المتغيّر <strong>التابع</strong>? ', '</span>'],
    blanks: [{ pool: ['زمن الرحلة', 'تكلفة الرحلة'], correct: 'زمن الرحلة' }, { pool: ['زمن الرحلة', 'تكلفة الرحلة'], correct: 'تكلفة الرحلة' }],
    content: `<div class="fa3-applet" data-persist>${appletEmbed('../unit-assets/applets/rental-station.html?v=2026123001ar', 'تطبيق: محطة تأجير دراجات كهربائية. جرّوا زمن الرحلة وشاهدوا التكلفة', { w: 340, h: 530, boxW: 330, boxH: 514 })}</div>`,
    maxAttempts: 1,
    hintPolicy: 'none',
    fb: {
      correct: { title: 'صحيح! بداية جيدة.', body: S9_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S9_FB },
    },
  },

  /* ═══ screen 10 · deck slide 21 · Carousel page 7 · 4 dropdowns on the graph ═══
     Top pair (y-axis tip): ציר y / משתנה תלוי; pair by the x-axis end: ציר x / משתנה בלתי-תלוי. Correct + final
     popups only -> ONE attempt; "ללא רמז". The deck's "התשובה אינה נכונה במלואה" = the engine's partial title. */
  {
    screen: 10,
    car: 7,
    reminder: true,
    type: 'dropdown',
    title: 'كيف يبدو المتغيّر التابع والمتغيّر المستقل في الرسم البياني؟',
    stem: `<span class="fa3-car-mark" hidden></span><span class="fa3-axes-mark" hidden></span>
      <p>فيما يلي <strong>الرسم البياني</strong> للدالة التي تحسب تكلفة رحلة رهف مقابل ${eq('x')} دقائق سفر:<br>${FX}</p>
      <p class="rv2-gap"><strong>أكملوا</strong> تسمية المحورين ونوع المتغيّر.</p>`,
    sentence: [
      `<div class="fa3-axes"><div class="fa3-axes-graph">${fa3Graph()}</div><div class="fa3-axpair fa3-axpair--y"><span class="fa3-axrow"><span class="fa3-axlbl">المحور:</span>`,
      `</span><span class="fa3-axrow"><span class="fa3-axlbl">المتغيّر:</span>`,
      `</span></div><div class="fa3-axpair fa3-axpair--x"><span class="fa3-axrow"><span class="fa3-axlbl">المحور:</span>`,
      `</span><span class="fa3-axrow"><span class="fa3-axlbl">المتغيّر:</span>`,
      `</span></div></div>`,   /* Elad 22.11 (dslide 10 "not too full"): the deck's third f(x) caption under the graph is dropped - the stem and the graph's chip carry it */
    ],
    blanks: [{ pool: AX_POOL, correct: 'y' }, { pool: VAR_POOL, correct: 'تابع' }, { pool: AX_POOL, correct: 'x' }, { pool: VAR_POOL, correct: 'مستقل' }],
    maxAttempts: 1,
    hintPolicy: 'none',
    fb: {
      correct: { title: 'صحيح! إليكم قاعدة ثابتة:', body: S10_RULE },
      wrong:   { title: FB_FINAL_NONCHOICE, body: `<p><strong>إليكم قاعدة ثابتة:</strong></p>${S10_RULE}` },
    },
  },

  /* ═══ screen 22 · deck slide 33 · SingleChoiceQuestion - ImageOptions (warm-up 1 of 2) ═══
     Right card = מספר השעות שישנת (KEY, V badge on its corner), left = רמת הערנות. Two options = ONE attempt
     (maven §1i; the deck's wrong title reads like a retry but its body gives the answer). "ללא רמז". Reminder button. */
  {
    screen: 22,
    step: { group: 'c01w', index: 1, total: 2 },
    reminder: true,
    type: 'single',
    stem: `<span class="fa3-imgq-mark" hidden></span><p>«عدد الساعات التي نمتموها يؤثّر في مستوى يقظتكم في الصباح.»</p><p><strong>ما هو المتغيّر المستقل؟</strong></p>`,
    options: [
      { id: 'a', html: imgOpt('warmup-sleep.jpg', 'عدد ساعات نومك', 'فتى نائم في السرير، مغطّى ببطانية مخطّطة') },
      { id: 'b', html: imgOpt('warmup-alert.jpg', 'مستوى اليقظة', 'وجه فتى: نصفه متعب ونصفه يقظ') },
    ],
    correct: 'a',
    maxAttempts: 1,
    hintPolicy: 'none',
    fb: {
      correct: { title: 'أحسنتم!', body: S22_FB },
      wrong:   { title: 'هذا خطأ، من الممتاز أنكم حاولتم، والآن يمكن أن نكون أكثر دقة.', body: S22_FB },
    },
  },

  /* ═══ screen 23 · deck slide 34 · SingleChoiceQuestion (warm-up 2 of 2) ═══
     Key = שטח המשולש (green). "ניסיון מענה אחד", "ללא רמז". The notes say "שאלה 1 מתוך 2" on both warm-ups - built
     as 2 of 2. The drawing's labels are live text on the producer art. */
  {
    screen: 23,
    step: { group: 'c01w', index: 2, total: 2 },
    reminder: true,
    type: 'single',
    stem: `<p>مُعطى مثلث قائم الزاوية طول أحد ضلعَي القائمة فيه 5 سم (انظروا الرسم).</p>
      <p>الدالة ${eq('f(x) = <span class="fraction fr-inline"><span class="frac-top">5x</span><span class="frac-bottom">2</span></span>')} تصف مساحة المثلث الذي في الصورة.</p>
      <p class="rv2-gap"><strong>المتغيّر التابع في السؤال هو:</strong></p>`,
    content: fa3Tri,
    options: [
      { id: 'a', html: 'طول الضلع القائم x' },
      { id: 'b', html: 'مساحة المثلث' },
    ],
    correct: 'b',
    maxAttempts: 1,
    hintPolicy: 'none',
    fb: {
      correct: { title: 'أحسنتم!', body: S23_FB },
      wrong:   { title: 'ليس تمامًا.', body: S23_FB },
    },
  },
];

/* ═══ component 01 · Guided Instruction Flow, deck 23-31 (screens 12-20) ═══════════════
   intro-func-03's approved builder (unit.js buildGuidedScreens), one screen per deck slide. The exercise frame
   keeps ONE rect for the whole flow; only the "נתונים" lines grow, and the callout advances. A question step
   reveals on the click (✓ on the key, the learner's pick keeps its lavender wash) and opens המשך. The deck draws
   every step already answered and gives no feedback / attempts text - the template default. */
const G_TITLE = 'دعونا نحل التمرين الأول معًا';
const G_INTRO = '<strong>تأمّلوا التمرين التالي.</strong><br><strong>لا تحلّوه، فقط انظروا إلى المعطيات وفكّروا في اتجاه للحل.</strong>';
const gAcc = s => `<span class="fa3-g-accent">${s}</span>`;
/* st = how much of the "נתונים" block the slide shows (deck 25 adds x, 26 f(x), 28 / 29 the verdicts, 30 the function) */
const G_FRAME = (st) => `
  <p class="if3-g-line">ريما تشتري وجبات خفيفة من آلة الوجبات الخفيفة في المدرسة بواسطة اشتراك شهري.</p>
  <p class="if3-g-line">الاشتراك يكلّف 5 شواقل شهريًا، وبالإضافة إلى ذلك شاقلين عن كل وجبة خفيفة.</p>
  <p class="if3-g-line">تختار ريما كل شهر كم وجبة خفيفة تشتري،<br>وتدفع في نهاية الشهر ثمن الاشتراك والوجبات الخفيفة التي اشترتها.</p>
  <p class="if3-g-line fa3-g-gap"><strong>ما هو المتغيّر التابع وما هو المتغيّر المستقل؟</strong></p>
  ${st >= 1 ? `<p class="if3-g-line fa3-g-gap"><u>المعطيات:</u></p>
  <p class="if3-g-line">${eq('x')}: عدد الوجبات الخفيفة.${st >= 4 ? ` ${gAcc('متغيّر مستقل.')}` : ''}</p>` : ''}
  ${st >= 2 ? `<p class="if3-g-line">${eq('f(x)')}: السعر الإجمالي للشهر.${st >= 3 ? ` ${gAcc('متغيّر تابع.')}` : ''}</p>` : ''}
  ${st >= 5 ? `<p class="if3-g-line">الدالة التي تحسب السعر الشهري مقابل ${eq('x')} وجبات خفيفة: ${eq('f(x) = 2x + 5')}</p>` : ''}`;
const GUIDED = [
  /* deck 23 - the exercise alone + the two-line instruction above it, no callout; המשך open */
  { screen: 12, intro: true, frame: G_FRAME(0) },
  /* deck 24 - KEY מספר החטיפים */
  { screen: 13, frame: G_FRAME(0),
    card: `<p><strong>نعرّف المتغيّرات</strong></p><p>في قصة ريما، ماذا يمثّل ${eq('x')}؟ أي ما هو المتغيّر<br>الذي تختاره هي بنفسها؟</p>`,
    q: { opts: ['عدد الوجبات الخفيفة', 'السعر الشهري للوجبات الخفيفة'], correct: 0 } },
  /* deck 25 - KEY המחיר הכולל לחודש */
  { screen: 14, frame: G_FRAME(1),
    card: `<p><strong>نعرّف المتغيّرات</strong></p><p>في قصة ريما، ماذا يمثّل ${eq('f(x)')}؟<br>أي ما الذي يتغيّر تبعًا لقيمة<br>عدد الوجبات الخفيفة ${eq('x')}?</p>`,
    q: { opts: ['عدد الوجبات الخفيفة', 'السعر الإجمالي للشهر'], correct: 1 } },
  /* deck 26 - כן / לא, KEY לא */
  { screen: 15, frame: G_FRAME(2),
    card: `<p><strong>نعرّف المتغيّرات</strong></p><p>هل عدد الوجبات الخفيفة ${eq('x')} <strong>يعتمد</strong> على السعر الإجمالي للشهر؟</p>`,
    q: { opts: ['نعم', 'لا'], correct: 1 } },
  /* deck 27 - KEY משתנה תלוי */
  { screen: 16, frame: G_FRAME(2),
    card: `<p><strong>نعرّف المتغيّرات</strong></p><p>السعر الإجمالي للشهر <strong>يعتمد</strong> على كمية الوجبات الخفيفة،<br>ولذلك السعر الإجمالي للشهر هو:</p>`,
    q: { opts: ['متغيّر تابع', 'متغيّر مستقل'], correct: 0 } },
  /* deck 28 - KEY משתנה בלתי-תלוי (the deck drops the hyphen on this pill only - written as on 27) */
  { screen: 17, frame: G_FRAME(3),
    card: `<p><strong>نعرّف المتغيّرات</strong></p><p>نحن مَن نحدّد كمية الوجبات الخفيفة. أي أنها<br><strong>لا تعتمد</strong> على أي شيء، ولذلك كمية الوجبات الخفيفة هي:</p>`,
    q: { opts: ['متغيّر تابع', 'متغيّر مستقل'], correct: 1 } },
  /* deck 29 - the three functions, KEY f(x) = 2x + 5 */
  { screen: 18, frame: G_FRAME(4),
    card: `<p><strong>نجد الدالة</strong></p><p>الدالة التي تصف السعر الإجمالي الذي ستدفعه ريما<br>مقابل ${eq('x')} وجبات خفيفة في شهر معيّن هي:</p>`,
    q: { opts: [eq('f(x) = 2x - 5'), eq('f(x) = 2x + 5'), eq('f(x) = x<sup>2</sup> + 5')], correct: 1 } },
  /* deck 30 - the summary, no question */
  { screen: 19, frame: G_FRAME(5),
    card: `<p><strong>للتلخيص</strong></p><p>السعر الإجمالي في شهر معيّن ${eq('f(x)')} <strong>يعتمد</strong> على عدد<br>الوجبات الخفيفة ${eq('x')}.<br>عدد الوجبات الخفيفة ${eq('x')} هو <strong>مستقل</strong> عن السعر الإجمالي ${eq('f(x)')}.</p>` },
  /* deck 31 - KEY the third option */
  { screen: 20, frame: G_FRAME(5), wide: true,
    card: `<p><strong>نستخدم الدالة</strong></p><p>من أجل ${eq('x = 6')} نحصل على: ${eq('f(6) = 17')}.<br>ما معنى 17 في سياق القصة؟</p>`,
    q: { opts: ['سعر وجبة خفيفة واحدة في شهر معيّن', 'عدد الوجبات الخفيفة في شهر معيّن', 'التكلفة الإجمالية لـ 6 وجبات خفيفة في شهر معيّن'], correct: 2 } },
];


/* ═══ component 02 · תרגול סטנדרטי · deck 36-45 (screens 24-31) ════════════════════════════════════════════════
   Five questions (the notes count "מתוך 5" on every slide; deck 36 says 6 - built 5, OPEN-QUESTIONS comp 02 #1).
   Stepper group c02 (5 stations). Scroll runs 37+38 (S25) and 44+45 (S31) = ONE scroll screen each, the questions
   embedded in place (`embedIn`, pseudo screens outside every part range). Keys from the rendered marks + feedback.
   Attempts unstated on 37 / 38 / 41 / 45 with a hint after the first error -> 2 attempts; 39 / 42 / 44 "ניסיון מענה אחד". */
const C02 = i => ({ group: 'c02', index: i, total: 5 });
const TF_PILLS = [{ val: 'dep', label: 'تابع' }, { val: 'indep', label: 'مستقل' }];   /* deck 39 / 42: right = תלוי */
const XX = eq('f(x) = x<sup>2</sup>');
/* deck 42 notes: "ליד הידעת? יופיע אייקון או חיווי ללחיצה" - the project's info "i" (read-visual-rep-02 tooltip icon, Figma
   2045:20271) in the subject purple beside the word, plus the click gesture on it (unit.js fa3KnowHint) */
const FA3_INFO_ICON = `<svg class="fa3-know-icon" width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"><rect width="15" height="15" rx="7.5" fill="#7100B9"/><path d="M7.12219 12.327C6.89019 12.327 6.69419 12.293 6.53419 12.225C6.37819 12.157 6.26419 12.063 6.19219 11.943C6.12019 11.819 6.09419 11.673 6.11419 11.505C6.13419 11.325 6.16219 11.105 6.19819 10.845C6.23819 10.585 6.28019 10.293 6.32419 9.969C6.37219 9.645 6.42419 9.295 6.48019 8.919C6.53619 8.543 6.59019 8.151 6.64219 7.743C6.69819 7.335 6.75419 6.919 6.81019 6.495L6.11419 6.165L6.19819 5.691L8.28019 5.397L8.57419 5.535L7.78219 10.995C7.76219 11.139 7.77019 11.249 7.80619 11.325C7.84219 11.397 7.90019 11.433 7.98019 11.433C8.05219 11.433 8.13019 11.411 8.21419 11.367C8.30219 11.319 8.41419 11.239 8.55019 11.127L8.70619 11.493C8.66219 11.553 8.57219 11.649 8.43619 11.781C8.30419 11.913 8.12819 12.037 7.90819 12.153C7.68819 12.269 7.42619 12.327 7.12219 12.327ZM7.84219 4.593C7.60619 4.593 7.40419 4.505 7.23619 4.329C7.07219 4.153 6.99619 3.947 7.00819 3.711C7.02019 3.419 7.11619 3.173 7.29619 2.973C7.48019 2.773 7.72619 2.673 8.03419 2.673C8.29819 2.673 8.50819 2.759 8.66419 2.931C8.82019 3.099 8.89619 3.293 8.89219 3.513C8.88819 3.817 8.79819 4.073 8.62219 4.281C8.44619 4.489 8.18619 4.593 7.84219 4.593Z" fill="white"/></svg>`;

/* deck 39: the views graph redrawn live (the producer picture printed its axis numbers at ~10px on the slide) */
function fa3ViewsGraph() {
  const W = 700, L = 64, R = 670, T = 24, B = 230, H = B + 34,   /* 25.11: a lower plot + the x label right under the numbers - the label sat BELOW the bar line (cut) */
     pts = [7, 27, 57, 90, 121, 148, 170, 190, 195, 200, 201, 202];
  const mx = x => L + x / 14.4 * (R - L), my = y => B - y / 262 * (B - T), f = n => n.toFixed(1);
  let grid = '', num = '';
  for (let x = 2; x <= 14; x += 2) grid += `<line x1="${f(mx(x))}" y1="${f(my(0))}" x2="${f(mx(x))}" y2="${f(my(255))}"/>`;
  for (let y = 50; y <= 250; y += 50) grid += `<line x1="${f(mx(0))}" y1="${f(my(y))}" x2="${f(mx(14.2))}" y2="${f(my(y))}"/>`;
  for (let x = 0; x <= 14; x += 2) num += `<text x="${f(mx(x))}" y="${f(my(0) + 24)}" text-anchor="middle">${x}</text>`;
  for (let y = 0; y <= 250; y += 50) num += `<text x="${f(mx(0) - 10)}" y="${f(my(y) + 7)}" text-anchor="end">${y}</text>`;
  const line = pts.map((v, i) => `${f(mx(i + 1))},${f(my(v))}`).join(' ');
  const dots = pts.map((v, i) => `<circle cx="${f(mx(i + 1))}" cy="${f(my(v))}" r="6.5"/><text x="${f(mx(i + 1))}" y="${f(my(v) - 13)}" text-anchor="middle">${v}</text>`).join('');
  return `<svg class="fa3-vg" viewBox="0 0 ${W} ${H + 44}" role="img" aria-label="رسم بياني لعدد المشاهدات للفيديو حسب الأيام منذ نشره: 7، 27، 57، 90، 121، 148، 170، 190، 195، 200، 201 و202 مشاهدة في الأيام من 1 إلى 12: ارتفاع سريع يليه استقرار.">
    <g class="fa3-vg-grid">${grid}</g>
    <g class="fa3-vg-axis"><line x1="${f(mx(0))}" y1="${f(my(0))}" x2="${f(mx(14.4))}" y2="${f(my(0))}"/><line x1="${f(mx(0))}" y1="${f(my(0))}" x2="${f(mx(0))}" y2="${f(my(262))}"/>
      <path d="M${f(mx(14.4) + 10)},${f(my(0))} l-10,-5 v10 z"/><path d="M${f(mx(0))},${f(my(262) - 10)} l-5,10 h10 z"/></g>
    <g class="fa3-vg-num">${num}</g>
    <polyline class="fa3-vg-line" points="${line}"/><g class="fa3-vg-dots">${dots}</g>
    <rect class="fa3-vg-chip" x="${W / 2 - 110}" y="${H + 4}" width="220" height="38" rx="10"/><text class="fa3-vg-t" x="${W / 2}" y="${H + 31}" text-anchor="middle">أيام منذ نشر الفيديو</text>
  </svg>`;
}
const S26_FB = `<p>كلما مرّت أيام أكثر، يرتفع عدد المشاهدات<br>للفيديو، ولذلك:</p><p>المتغيّر <strong>المستقل</strong> هو: عدد الأيام التي مرّت،<br>ويظهر على المحور x.</p><p>المتغيّر <strong>التابع</strong> هو: عدد المشاهدات، ${eq('f(x)')}، ويظهر على<br>المحور y.</p>`;
const S28_FB = `<p>كل خطأ يضيف عضوًا إلى الرجل المشنوق.<br>لذلك عدد الأعضاء في رسم الرجل المشنوق يعتمد<br>على عدد الأخطاء.</p>`;
const S29_FB = `<p>كمية الماء التي تحصل عليها الشجرة <strong>تؤثّر</strong> في كمية المحصول.</p><p>المزارع <strong>يستطيع أن يغيّر</strong> كمية الماء كما يشاء، لكنه<br>لا يستطيع أن يغيّر كمية المحصول.</p><p>كمية الماء هي المتغيّر المستقل، أمّا كمية<br>المحصول فتتأثّر بكمية الماء، ولذلك هي المتغيّر التابع.</p>`;
/* deck 42 / 43: the orchard table (rtl, header column on the right, values right -> left) */
const ORCHARD = (row2) => `<table class="car-table fa3-orchard" dir="rtl">
  <tbody>
    <tr><th>كمية الماء التي حصلت عليها الشجرة (م³) خلال السنة</th>${[10, 15, 20, 25, 30, 35, 40].map(v => `<td>${v}</td>`).join('')}</tr>
    <tr><th>${row2} محصول البرتقال<br>(كغم) خلال السنة</th>${[50, 80, 150, 240, 210, 180, 70].map(v => `<td>${v}</td>`).join('')}</tr>
  </tbody>
</table>`;
const S2501_FB = `<p>مُعطى أن القفص على شكل مربّع، وأن طول ضلع القفص هو x.<br>مساحة القفص هي مساحة المربّع، ولذلك: ${XX}</p>`;
const S2502_FB = `<p><strong>المتغيّر التابع</strong> هو مساحة القفص. وهو يعتمد على طول<br>ضلع المربّع.</p><p>انتبهوا: المتغيّر التابع هو دائمًا <strong>القيمة<br>التي تحسبها الدالة،</strong> وفي هذه الحالة هو ${eq('f(x)')}.</p>`;
const S3101_FB = `<p>سعر الرحلة <strong>يعتمد</strong> على عدد الأولاد والبنات الذين سافروا.</p><p>عدد الأولاد (x) هو <strong>المتغيّر المؤثِّر</strong>.</p><p>أي أن عدد الأولاد والبنات هو المتغيّر<br>المستقل، بينما السعر هو المتغيّر التابع.</p>`;
const S3102_FB = `<p>لدينا x أولاد بسعر 7 شواقل للولد، ولذلك التكلفة<br>للأولاد والبنات فقط هي ${eq('7x')}.</p><p>نضيف البالغ المرافق الذي سعر تذكرته 14 شاقلًا<br>ونحصل على الدالة:</p><p>${eq('g(x) = 7x + 14')}</p>`;

QUESTIONS.push(
  /* ═══ S25 section 1 · deck 37 · Dropdown Question · Q1 א ═══ pool (notes order) √x / x² / 4x / x, key x².
     Hint after the first error -> 2 attempts. */
  {
    screen: 2501, embedIn: 25, step: C02(1), type: 'dropdown',
    sentence: ['', ''],
    blanks: [{ pool: ['f(x) = √x', 'f(x) = x²', 'f(x) = 4x', 'f(x) = x'], correct: 'f(x) = x²' }],   /* a select holds plain text */
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: '<p>انتبهوا إلى شكل القفص.</p>' },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S2501_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S2501_FB } },
  },
  /* ═══ S25 section 2 · deck 38 · Dropdown Question · Q1 ב ═══ key שטח הכלוב */
  {
    screen: 2502, embedIn: 25, step: C02(1), type: 'dropdown',
    sentence: ['المتغيّر التابع في الدالة هو: ', ''],
    blanks: [{ pool: ['طول ضلع القفص', 'مساحة القفص', 'محيط القفص', 'لون فرو الكلب'], correct: 'مساحة القفص' }],
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: '<p>المتغيّر التابع هو دائمًا المتغيّر الذي يتأثّر بتغيير المتغيّر الذي نختاره.</p>' },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S2502_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S2502_FB } },
  },

  /* ═══ screen 26 · deck 39 · TrueFalseQuestion-Image-ShortSentences (תלוי / בלתי תלוי) · Q2 ═══
     Keys: row 1 בלתי תלוי, row 2 תלוי. Hint from the start, ONE attempt. */
  {
    screen: 26, noAnswerToggle: true, step: C02(2), type: 'statement', listClass: 'rv2-stmt-noletter rv2-tf fa3-tf', pills: TF_PILLS,
    stem: `<span class="fa3-vg-mark" hidden></span><p>الرسم البياني الذي أمامكم يصف عدد المشاهدات لفيديو معيّن نُشر في شبكة التواصل الاجتماعي.</p>`,
    statements: [
      { text: 'عدد الأيام التي مرّت هو المتغيّر:', correct: 'indep' },
      { text: 'عدد المشاهدات هو المتغيّر:', correct: 'dep' },
    ],
    content: `<figure class="fa3-vg-fig"><span class="fa3-vg-ylab">عدد المشاهدات</span>${fa3ViewsGraph()}</figure>`,
    maxAttempts: 1, hintPolicy: 'immediate',
    hint: { body: '<p>ما هو المتغيّر المؤثِّر، وما هو المتغيّر المتأثِّر؟</p>' },
    fb: { correct: { title: 'صحيح جدًا!', body: S26_FB }, wrong: { title: 'الإجابة غير صحيحة.', body: S26_FB } },
  },

  /* ═══ screen 28 · deck 41 · SingleChoiceQuestion · Q3 ═══ key option 1. Hint after the first error -> 2 attempts.
     The picture = our hangman's own drawing (the notes: "תמונה של האיש התלוי מהמשחק"), four limbs drawn. */
  {
    screen: 28, step: C02(3), type: 'single', reminder: true,
    stem: `<p><strong>في لعبة «الرجل المشنوق»، أيّ الجمل التالية صحيحة؟</strong></p>`,
    content: `<figure class="fa3-hm-pic" role="img" aria-label="رسم الرجل المشنوق من اللعبة: منصّة الشنق، وعليها رأس وجسم ويدان">
      <svg viewBox="0 0 250 300" aria-hidden="true"><g class="g"><line x1="30" y1="285" x2="150" y2="285"/><line x1="60" y1="285" x2="60" y2="20"/><line x1="60" y1="20" x2="180" y2="20"/><line x1="180" y1="20" x2="180" y2="55"/><line x1="60" y1="60" x2="100" y2="20"/></g>
      <g class="p"><circle data-limb="0" cx="180" cy="82" r="27"/><line data-limb="1" x1="180" y1="109" x2="180" y2="190"/><line data-limb="2" x1="180" y1="128" x2="214" y2="162"/><line data-limb="3" x1="180" y1="128" x2="146" y2="162"/><line data-limb="4" x1="180" y1="190" x2="210" y2="245"/><line data-limb="5" x1="180" y1="190" x2="150" y2="245"/></g></svg>
      <figcaption>أخطاء: 4 من 6</figcaption></figure>`,   /* Elad 22.11: the learner's OWN hangman from S27 (unit.js fa3HangmanPic) */
    options: [
      { id: 'a', html: 'عدد الأعضاء في رسم الرجل المشنوق يعتمد على عدد الأخطاء' },
      { id: 'b', html: 'عدد الحروف في الكلمة الناقصة يعتمد على عدد الأخطاء' },
      { id: 'c', html: 'عدد الأعضاء في رسم الرجل المشنوق يعتمد على عدد الحروف في الكلمة' },
    ],
    correct: 'a', maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: '<p>ماذا يسبّب خطأ اللاعب؟</p>' },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S28_FB }, wrong: { title: 'هذا خطأ، نتعلّم ونتحسّن ونواصل.' + FB_SHOWN, body: S28_FB } },
  },

  /* ═══ screen 29 · deck 42 · TrueFalseQuestion-Image-ShortSentences · Q4 ═══ keys: row 1 בלתי תלוי, row 2 תלוי.
     Hint from the start, ONE attempt. "הידעת?" opens a popup (its text is not in the deck - the producer's water-cube
     picture alone; OPEN-QUESTIONS #2). */
  {
    screen: 29, step: C02(4), type: 'statement', listClass: 'rv2-stmt-noletter rv2-tf fa3-tf', pills: TF_PILLS, reminder: true,
    stem: `<span class="fa3-orch-mark" hidden></span><p>جمع مزارع معطيات من البستان طوال سنة كاملة، ولخّصها في الجدول التالي:</p>
      <div class="fa3-orch-tbl" data-persist>${ORCHARD('كمية')}</div>`,
    popup: { trigger: `<span class="fa3-know-label">هل تعلمون؟</span>${FA3_INFO_ICON}`, title: 'هل تعلمون؟', body: `<p class="fa3-know-cap">المتر المكعّب (م³) هو وحدة قياس للحجم تساوي حجم مكعّب طول كل ضلع فيه متر واحد، وتساوي أيضًا 1,000 لتر.</p>
      <img loading="lazy" class="fa3-know-img" src="../unit-assets/img/water-cube.jpg" alt="مكعّب ماء طوله وعرضه وارتفاعه متر واحد: متر مكعّب واحد من الماء" data-no-zoom>` },
    statements: [
      { text: 'كمية الماء التي حصلت عليها الشجرة خلال السنة هي المتغيّر:', correct: 'indep' },
      { text: 'كمية المحصول هي المتغيّر:', correct: 'dep' },
    ],
    content: `<img loading="lazy" class="fa3-qphoto" src="../unit-assets/img/orange-grove.jpg" alt="شجرة برتقال مثقلة بالثمار في البستان، وسلة مليئة بالبرتقال بجانبها" data-no-zoom>`,
    maxAttempts: 1, hintPolicy: 'immediate',
    hint: { body: '<p>برأيكم، ما هو المتغيّر الذي يؤثّر في الآخر؟</p>' },
    fb: { correct: { title: 'صحيح جدًا!', body: S29_FB }, wrong: { title: 'الإجابة غير صحيحة.', body: S29_FB } },
  },

  /* ═══ S31 section 1 · deck 44 · TextOnlyDragAndDropQuestion · Q5 א ═══ bank right -> left תלוי, בלתי-תלוי;
     keys: row 1 בלתי-תלוי, row 2 תלוי. Hint from the start, ONE attempt (drag standard). */
  {
    screen: 3101, embedIn: 31, step: C02(5), type: 'dnd', wrapClass: 'fa3-dnd',
    tokens: ['<span>تابع</span>', '<span>مستقل</span>'],
    layout: `<div class="fa3-dnd-rows"><p class="fa3-dnd-row"><span>عدد الأولاد والبنات هو المتغيّر:</span>{{0}}</p><p class="fa3-dnd-row"><span>السعر هو المتغيّر:</span>{{1}}</p></div>`,
    zones: [{ correct: 1 }, { correct: 0 }],
    maxAttempts: 1, hintPolicy: 'immediate',
    hint: { body: '<p>ما هو المتغيّر المؤثِّر؟ ما هو المتغيّر المتأثِّر؟</p>' },
    fb: { correct: { title: 'صحيح جدًا!', body: S3101_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S3101_FB } },
  },
  /* ═══ S31 section 2 · deck 45 · SingleChoiceQuestion · Q5 ב ═══ key g(x) = 7x + 14 (3rd). "ללא רמז"; attempts unstated,
     no hint -> 2 attempts. */
  {
    screen: 3102, embedIn: 31, step: C02(5), type: 'single',
    stem: `<p class="q-part"><strong>ب. الدالة الملائمة لحساب التكلفة الإجمالية للرحلة هي:</strong></p>`,
    options: [
      { id: 'a', html: eq('g(x) = 14x + 7') }, { id: 'b', html: eq('g(x) = x + 14') },
      { id: 'c', html: eq('g(x) = 7x + 14') }, { id: 'd', html: eq('g(x) = 14x') },
    ],
    correct: 'c', maxAttempts: 2, hintPolicy: 'none',
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S3102_FB }, wrong: { title: 'هذا خطأ.' + FB_SHOWN, body: S3102_FB } },
  },
);


/* ═══ component 03 · תרגול בסיסי · deck 47-56 (screens 32-39) ═══════════════════════════════════════════════════
   Two sets as the notes count them: "מתוך 4" (48-52 -> stepper c03a) and, after deck 53's "עוד 2 תרגילים", "מתוך 2"
   (54-56 -> c03b). Scroll runs 50+51 (S35) and 54+55 (S38) = the comp 02 scroll set; the repeated stem / table once.
   Attempts: stated 1 on 50 / 51 / 52 / 55 / 56; unstated with a hint (48, 49, 54) -> 2. */
const C03A = i => ({ group: 'c03a', index: i, total: 4 });
const C03B = i => ({ group: 'c03b', index: i, total: 2 });
const S33_FB = `<p>وفقًا لكلام لمى: سأعمل ساعات أكثر &gt;<br>سيكون الأجر أعلى.</p><p>عدد ساعات العمل هو <strong>المتغيّر المؤثِّر</strong> في<br>مقدار الأجر، ولذلك نقول إن مقدار الأجر يعتمد على عدد<br>ساعات العمل.</p>`;
const S34_FB = `<p>لنمرّ على جميع الإجابات:</p><ul class="fa3-fb-list"><li><strong>سعر التوصيل</strong> لا يتغيّر إطلاقًا، فهو ثابت.</li><li><strong>عدد الأصدقاء والصديقات</strong> غير مذكور في القصة.</li><li><strong>السعر الإجمالي</strong> يتأثّر بعدد البيتزات<br>التي تُطلب، ولذلك هو المتغيّر التابع.</li><li><strong>عدد البيتزات</strong> تحت سيطرتهم، وهو المتغيّر<br>المستقل الذي يؤثّر في السعر النهائي.</li></ul>`;
const S3501_FB = `<p>سرعة السفر ثابتة (80 كم/س)، والسائق <strong>يقرّر</strong><br>كم من الوقت يسافر، أمّا المسافة فـ<strong>تعتمد</strong> على الزمن الذي مرّ.</p>`;
const S3502_FB = `<p>يظهر دائمًا على المحور x المتغيّر المستقل.<br>يظهر دائمًا على المحور y المتغيّر التابع.</p>`;
const S36_FB = `<p>المتغيّر a يؤثّر في المحيط، ولذلك فهو المتغيّر<br>المستقل.</p>`;
const S3801_FB = `<p>ضلع واحد مُعطى وهو 11 م: هذا مقدار <strong>ثابت</strong> ولذلك هو<br>لا يتغيّر إطلاقًا.</p><p>الضلع الثاني طوله x م، وتغيير قيمة x <strong>يؤدي<br>إلى تغيير</strong> في مساحة المستطيل.</p><p>أي أننا إذا كنّا <strong>نختار</strong> قيمة x، فهذا<br>متغيّر <strong>مستقل</strong> عن المتغيّرات الأخرى.</p>`;
/* deck 55: the bulleted tail "המשתנה התלוי." is the end of the 2nd sentence (a deck slip, OPEN-QUESTIONS #8) - joined */
const S3802_FB = `<p><strong>عند عرض دالة باستخدام جدول قيم:</strong></p><ul class="fa3-fb-list"><li>تظهر في الصف الأول من الجدول قيم x،<br>وهي المتغيّر المستقل.</li><li>تظهر في الصف الثاني من الجدول القيم<br>المحسوبة بواسطة الدالة ${eq('h(x)')}، وهي المتغيّر التابع.</li></ul>`;
const S39_FB = `<p>مستخدم الجاكوزي يتحكّم في الزمن الذي يمرّ، ولذلك الزمن هو<br>متغيّر مستقل.</p><p>كمية الماء تعتمد على مدة فتح الصنبور، ولذلك<br>هي المتغيّر التابع.</p>`;

/* deck 51: the f(x) = 80x graph drawn live (the producer picture's axis numbers were ~7px on the slide); the deck's axis
   titles "מרחק בק"מ" / "זמן הנסיעה בשעות" as live text */
function fa3CarGraph() {
  const W = 470, H = 400, L = 52, R = 440, T = 22, B = 368;
  const mx = x => L + x / 6.5 * (R - L), my = y => B - y / 320 * (B - T), f = n => n.toFixed(1);
  let grid = '', num = '';
  for (let x = 1; x <= 6; x++) grid += `<line x1="${f(mx(x))}" y1="${f(my(0))}" x2="${f(mx(x))}" y2="${f(my(310))}"/>`;
  for (let y = 20; y <= 300; y += 20) grid += `<line x1="${f(mx(0))}" y1="${f(my(y))}" x2="${f(mx(6.3))}" y2="${f(my(y))}"/>`;
  for (let x = 0; x <= 6; x++) num += `<text x="${f(mx(x))}" y="${f(my(0) + 24)}" text-anchor="middle">${x}</text>`;
  for (let y = 40; y <= 300; y += 40) num += `<text x="${f(mx(0) - 8)}" y="${f(my(y) + 6)}" text-anchor="end">${y}</text>`;
  return `<svg class="fa3-cg" viewBox="0 0 ${W} ${H}" role="img" aria-label="الرسم البياني للدالة f(x) = 80x: مستقيم يصعد من نقطة الأصل، ويمرّ بالنقاط (1, 80) و(2, 160) و(3, 240). المحور x: زمن السفر بالساعات، من 0 إلى 6. المحور y: المسافة بالكيلومترات، من 0 إلى 300.">
    <g class="fa3-cg-grid">${grid}</g>
    <g class="fa3-cg-axis"><line x1="${f(mx(0))}" y1="${f(my(0))}" x2="${f(mx(6.4))}" y2="${f(my(0))}"/><line x1="${f(mx(0))}" y1="${f(my(0))}" x2="${f(mx(0))}" y2="${f(my(316))}"/>
      <path d="M${f(mx(6.4) + 10)},${f(my(0))} l-10,-5 v10 z"/><path d="M${f(mx(0))},${f(my(316) - 10)} l-5,10 h10 z"/></g>
    <g class="fa3-cg-num">${num}</g>
    <line class="fa3-cg-line" x1="${f(mx(0))}" y1="${f(my(0))}" x2="${f(mx(3.9))}" y2="${f(my(312))}"/>
    <text class="fa3-cg-ax" x="${f(mx(6.4) + 14)}" y="${f(my(0) + 6)}">x</text><text class="fa3-cg-ax" x="${f(mx(0) + 8)}" y="${f(my(316) - 2)}">y</text>
  </svg>`;
}
const fa3Rect = (file, cls, labels, alt, zoom) => `<figure class="fa3-rect ${cls}" role="img" aria-label="${alt}">
  <img loading="lazy" src="../unit-assets/img/${file}" alt="" data-no-zoom>${labels.map(([t, c]) => `<span class="fa3-rect-lbl ${c}">${t}</span>`).join('')}${zoom
    ? `<button type="button" class="applet-zoom-btn img-zoom-btn fa3-rect-zoom" aria-label="تكبير الرسم" onclick="quizNodeZoomOpen(this.parentElement)">${ZOOM_GLYPH}</button>` : ''}</figure>`;   /* Elad 22.11 (dslide 36): zoom - the engine's node zoom, the labels ride along */
const H11_TABLE = `<table class="car-table fa3-h11" dir="rtl"><tbody>
  <tr><th>x: طول ضلع المستطيل بالمتر</th><td>2</td><td>4</td><td>5</td><td>10</td></tr>
  <tr><th>${eq('h(x)')}: مساحة المستطيل بالمتر المربّع</th><td>22</td><td>44</td><td>55</td><td>110</td></tr>
</tbody></table>`;

QUESTIONS.push(
  /* ═══ screen 33 · deck 48 · SingleChoiceQuestion · set 1, Q1 of 4 ═══ key option 1. Hint from the start. */
  {
    screen: 33, step: C03A(1), type: 'single', reminder: true,
    stem: `<p>لمى تقول: «إذا عملتُ ساعات أكثر فسيكون أجري أعلى».</p><p>لدينا في هذا السؤال متغيّران:</p>
      <ul class="fa3-stem-list"><li>عدد ساعات عمل لمى.</li><li>الأجر الذي تكسبه لمى.</li></ul>
      <p class="rv2-gap"><strong>ما الصحيح أن نقول؟</strong></p>`,
    options: [
      { id: 'a', html: 'مقدار أجر لمى يعتمد على عدد ساعات عملها' },
      { id: 'b', html: 'الأجر الذي تكسبه لمى يؤثّر في عدد الساعات التي تعملها' },
      { id: 'c', html: 'عدد ساعات عمل لمى لا يرتبط بمقدار أجرها' },
    ],
    correct: 'a', maxAttempts: 2, hintPolicy: 'immediate',
    hint: { body: '<p>من بين المتغيّرين في السؤال، ما هو المتغيّر المؤثِّر؟</p>' },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S33_FB }, wrong: { title: 'هذا خطأ، من الممتاز أنكم حاولتم، والآن يمكن أن نكون أكثر دقة.' + FB_SHOWN, body: S33_FB } },
  },
  /* ═══ screen 34 · deck 49 · SingleChoiceQuestion + photo · Q2 of 4 ═══ key option 3. Hint from the start. The notes'
     pizza animation (hands pulling slices) is owed - the still. */
  {
    screen: 34, step: C03A(2), type: 'single', reminder: true,
    stem: `<p>سعر بيتزا واحدة دون إضافات هو 25 شاقلًا.<br>سعر التوصيل هو 15 شاقلًا.<br>مجموعة من الأصدقاء والصديقات تطلب عدة بيتزات مع توصيل وتدفع ثمنها دفعة واحدة.</p>
      <p class="rv2-gap"><strong>ما هو المتغيّر المستقل في القصة؟</strong></p>`,
    content: `<img loading="lazy" class="fa3-qphoto fa3-qphoto--396" src="../unit-assets/img/pizza.jpg" alt="أيدٍ تسحب قطع بيتزا من صينية بيتزا" data-no-zoom>`,
    options: [
      { id: 'a', html: 'سعر التوصيل' }, { id: 'b', html: 'السعر شاملًا التوصيل' },
      { id: 'c', html: 'عدد البيتزات' }, { id: 'd', html: 'عدد الأصدقاء والصديقات' },
    ],
    correct: 'c', maxAttempts: 2, hintPolicy: 'immediate',
    hint: { body: '<p>ما المتغيّر الذي يستطيع الأصدقاء تحديده ولا يعتمد على المتغيّرات الأخرى؟</p>' },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S34_FB }, wrong: { title: 'هذا خطأ.' + FB_SHOWN, body: S34_FB } },
  },
  /* ═══ S35 section 1 · deck 50 · תלוי / בלתי תלוי rows · Q3 א ═══ keys זמן = בלתי תלוי, מרחק = תלוי. Hint from the start, 1 attempt. */
  {
    screen: 3501, embedIn: 35, step: C03A(3), type: 'statement', listClass: 'rv2-stmt-noletter rv2-tf fa3-tf', pills: TF_PILLS,
    statements: [
      { text: '<strong>زمن الرحلة</strong> هو المتغيّر:', correct: 'indep' },
      { text: '<strong>مسافة الرحلة</strong> هي المتغيّر:', correct: 'dep' },
    ],
    maxAttempts: 1, hintPolicy: 'immediate',
    hint: { body: '<p>ما المتغيّر الذي يتحكّم فيه السائق؟</p>' },
    fb: { correct: { title: 'صحيح جدًا!', body: S3501_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S3501_FB } },
  },
  /* ═══ S35 section 2 · deck 51 · TextOnlyDragAndDropQuestion · Q3 ב ═══ x = בלתי-תלוי, y = תלוי. No hint, 1 attempt. */
  {
    screen: 3502, embedIn: 35, step: C03A(3), type: 'dnd', wrapClass: 'fa3-dnd',
    tokens: ['<span>تابع</span>', '<span>مستقل</span>'],
    layout: `<div class="fa3-dnd-rows"><p class="fa3-dnd-row"><span>يظهر على المحور x المتغيّر:</span>{{0}}</p><p class="fa3-dnd-row"><span>يظهر على المحور y المتغيّر:</span>{{1}}</p></div>`,
    zones: [{ correct: 1 }, { correct: 0 }],
    maxAttempts: 1, hintPolicy: 'none',
    fb: { correct: { title: 'صحيح جدًا!', body: S3502_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S3502_FB } },
  },
  /* ═══ screen 36 · deck 52 · Dropdown Question · Q4 of 4 ═══ pool תלוי / בלתי תלוי, key בלתי תלוי. Hint from the start, 1 attempt. */
  {
    screen: 36, step: C03A(4), type: 'dropdown', reminder: true,
    stem: `<p>أمامكم رسم لمستطيل.<br>نريد حساب محيط المستطيل (P).</p><p class="rv2-gap"><strong>أكملوا:</strong></p>`,
    sentence: ['<strong>المتغيّر a</strong> هو المتغيّر: ', ' في حساب محيط المستطيل.'],
    blanks: [{ pool: ['تابع', 'مستقل'], correct: 'مستقل' }],
    content: fa3Rect('rect-a.jpg', 'fa3-rect--a', [['a+10', 'fa3-rl-top'], ['a', 'fa3-rl-side']], 'مستطيل: طول الضلع العلوي a+10، وطول الضلع الجانبي a', true),
    maxAttempts: 1, hintPolicy: 'immediate',
    hint: { body: '<p>هل a يؤثّر في المحيط أم يتأثّر بالمحيط؟</p>' },
    fb: { correct: { title: 'صحيح جدًا!', body: S36_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S36_FB } },
  },
  /* ═══ S38 section 1 · deck 54 · SingleChoiceQuestion · set 2, Q1 א ═══ key option 1. Hint after the first error -> 2 attempts. */
  {
    screen: 3801, embedIn: 38, step: C03B(1), type: 'single',
    stem: `<p class="rv2-gap"><strong>ما هو المتغيّر المستقل في السؤال؟</strong></p>`,
    options: [
      { id: 'a', html: "طول ضلع المستطيل: x م" }, { id: 'b', html: "طول ضلع المستطيل: 11 م" }, { id: 'c', html: 'مساحة المستطيل' },
    ],
    correct: 'a', maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: '<p>ما هو المتغيّر الذي لا يعتمد على المتغيّرات الأخرى؟</p>' },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S3801_FB }, wrong: { title: 'هذا خطأ، وهو جزء طبيعي من عملية التعلّم.' + FB_SHOWN, body: S3801_FB } },
  },
  /* ═══ S38 section 2 · deck 55 · תלוי / בלתי תלוי rows · Q1 ב ═══ row 1 = בלתי תלוי, row 2 = תלוי. No hint, 1 attempt. */
  {
    screen: 3802, embedIn: 38, step: C03B(1), type: 'statement', listClass: 'rv2-stmt-noletter rv2-tf fa3-tf', pills: TF_PILLS,
    stem: `<p><strong>أكملوا:</strong></p>`,
    statements: [
      { text: 'يوجد في الصف الأول من الجدول المتغيّر:', correct: 'indep' },
      { text: 'يوجد في الصف الثاني من الجدول المتغيّر:', correct: 'dep' },
    ],
    maxAttempts: 1, hintPolicy: 'none',
    fb: { correct: { title: 'صحيح جدًا!', body: S3802_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S3802_FB } },
  },
  /* ═══ screen 39 · deck 56 · two inline dropdowns (the notes' pools; the Figma name says TrueFalse) · Q2 of 2 ═══
     keys תלויה / תלוי. Hint from the start, 1 attempt. No reminder on the slide. */
  {
    screen: 39, step: C03B(2), type: 'dropdown',
    stem: `<p>صنبور يملأ جاكوزي بوتيرة ثابتة.<br>يمتلئ الجاكوزي تمامًا بعد 20 دقيقة، وبعد ذلك يُغلق الصنبور.<br>x: الزمن الذي مرّ بالدقائق منذ لحظة فتح الصنبور.<br>${eq('f(x)')}: دالة تحسب كمية الماء في الجاكوزي بعد x دقائق.</p>
      <p class="rv2-gap"><strong>أكملوا:</strong></p>`,
    sentence: ['<span class="fa3-dd-line">كمية الماء المتدفّقة إلى الجاكوزي ', ' تعتمد على الزمن الذي مرّ،</span><br><span class="fa3-dd-line">ولذلك يمكن القول إن كمية الماء في الجاكوزي هي المتغيّر ', '.</span>'],
    blanks: [{ pool: ['تابعة', 'مستقلة'], correct: 'تابعة' }, { pool: ['تابع', 'مستقل'], correct: 'تابع' }],
    content: `<img loading="lazy" class="fa3-qphoto fa3-qphoto--jacuzzi" src="../unit-assets/img/jacuzzi.jpg" alt="جاكوزي مملوء بالماء في شرفة خشبية" data-no-zoom>`,
    maxAttempts: 1, hintPolicy: 'immediate',
    hint: { body: '<p>ما هو المتغيّر المؤثِّر وما هو المتأثِّر؟</p>' },
    fb: { correct: { title: 'صحيح جدًا!', body: S39_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S39_FB } },
  },
);


/* ═══ component 05 · תרגול מתקדם · deck 62-77 (screens 43-51) ═══════════════════════════════════════════════════
   4 questions ("מתוך 4", stepper c05). Scroll runs: 63+64 (S44), 65+67+68 (S45 - the deposit app FIXED on the left, the
   three parts scroll on the right), 69+70+71 (S46). Q4 = 73-75 (S47-S49) + the interim 76 (S50) + 77 (S51).
   Popups 66 ("מה זה ריבית?") and 72 ("הידעת?") = unit.js fa3PopOpen. Deck slips built to the consistent reading and
   listed in docs/OPEN-QUESTIONS-comp05.md. Attempts: stated 1 on 63, 67, 68, 71; two-option questions 1 (maven §1i);
   the rest unstated -> 2. */
const C05 = i => ({ group: 'c05', index: i, total: 4 });
const frac = (t, b) => `<span class="fraction fr-inline"><span class="frac-top">${t}</span><span class="frac-bottom">${b}</span></span>`;
const deg = s => `<span class="eq-ltr">${s}</span>`;   /* "100°" digits-first (maven §8ah) */

const S4401_FB = `<p><strong>المسافة على الخريطة (x)</strong> هي المُعطى الذي يؤثّر في<br>نتيجة الحساب، ولذلك هي المتغيّر <strong>المستقل</strong>.</p><p><strong>المسافة في الواقع ${eq('g(x)')}</strong> تتأثّر بالمسافة على الخريطة،<br>ولذلك هي <strong>المتغيّر التابع.</strong></p>`;
const S4402_FB = `<p>لإجراء الحساب، يجب الحرص على العمل بوحدات قياس<br>موحّدة:</p><p>1 كم = 1,000 م<br>1 م = 100 سم<br><strong>أي أن 1 كم = 100,000 سم.</strong></p><p>مقياس الرسم المُعطى هو: ${eq('1:250,000')}.<br><strong>كل 1 سم على الخريطة = 250,000 سم في الواقع =<br>2.5 كم في الواقع.</strong></p>`;
const S4501_FB = `<p>وفقًا للتطبيق، كلما كان مبلغ الإيداع أكبر، ترتفع<br>نسبة الفائدة أيضًا. مقابل إيداع 20,000 شاقل،<br>الفائدة هي ${eq('0.2%')}.</p>`;
const S4502_FB = `<p>مبلغ الإيداع هو المتغيّر الذي تختارونه، ولذلك<br>هو <strong>مستقل.</strong></p><p>نسبة الفائدة تتحدّد تبعًا لمبلغ الإيداع، ولذلك<br>هي المتغيّر <strong>التابع.</strong></p>`;
const S4503_FB = `<p>رأينا من التجربة أن:</p><p><strong>الرسم البياني أ</strong> يُظهر ارتفاعًا في الفائدة تبعًا للارتفاع في مبلغ<br>الإيداع، ولذلك هو صحيح.</p><p><strong>الرسم البياني ب</strong> يُظهر انخفاضًا في الفائدة كلما كان الإيداع أكبر<br>ولذلك هو خاطئ.</p>`;
const S4602_FB = `<p>إذا عوّضنا في الصيغة ${eq('F = 212')} نحصل على: ${eq('C = 100')}.<br>وبالفعل، ${eq('100C° = 212F°')}</p>`;
const S4603_FB = `<p>عندما تحسب الصيغة C،<br>يكون C هو المتغيّر التابع.</p><p>عندما تحسب الصيغة F،<br>يكون F هو المتغيّر التابع.</p>`;
const S47_FB = `<p><strong>تأمّلوا الصيغة ولاحظوا أن المسافة</strong> ثابتة. السائق<br>يحدّد <strong>سرعة السفر</strong>، وتبعًا لها يتحدّد <strong>الزمن</strong><br>الذي يستغرقه السفر.</p><p>ولذلك، سرعة السفر هي المتغيّر المستقل،<br>أمّا زمن السفر فهو المتغيّر التابع.</p>`;
const S48_FB = `<p><strong>تأمّلوا الصيغة ولاحظوا أن سرعة السفر</strong> هي x<br>وهي المتغيّر المستقل (x مستقل دائمًا).<br><strong>زمن السفر</strong> ثابت (3 ساعات)، <strong>والمسافة</strong> هي<br>المتغيّر التابع.</p>`;
const S49_FB = `<p><strong>السرعة</strong> ثابتة (80 كم/س). <strong>الزمن</strong> هو x وهو<br>متغيّر مستقل، <strong>والمسافة</strong> هي المتغيّر التابع.</p>`;
const S51_FB = `<p>x: يمثّل السرعة، ولذلك المحور x هو السرعة بـ كم/س.<br>${eq('f(x)')}: يمثّل الزمن، ولذلك المحور y هو الزمن بالساعات.</p>`;

/* deck 68: the two graphs redrawn live (the producer pictures print their axis titles ~11px on the slide); the deck's
   words as written, incl. "סכום ההלוואה" (OPEN-QUESTIONS #4) */
function fa3RateGraph(up) {
  const W = 300, H = 210, L = 70, R = 290, T = 14, B = 160;
  const path = up ? `M${L} ${B} L${R - 8} ${B - 70}` : `M${L + 8} ${T + 6} C ${L + 22} ${B - 40}, ${L + 60} ${B - 18}, ${R - 8} ${B - 10}`;
  let grid = '';
  for (let i = 1; i <= 5; i++) grid += `<line x1="${L + i * 40}" y1="${T}" x2="${L + i * 40}" y2="${B}"/>`;
  for (let i = 1; i <= 4; i++) grid += `<line x1="${L}" y1="${B - i * 34}" x2="${R}" y2="${B - i * 34}"/>`;
  return `<svg class="fa3-rg" viewBox="0 0 ${W} ${H}" aria-hidden="true"><g class="fa3-rg-grid">${grid}</g>
    <line class="fa3-rg-ax" x1="${L}" y1="${B}" x2="${R}" y2="${B}"/><line class="fa3-rg-ax" x1="${L}" y1="${B}" x2="${L}" y2="${T - 4}"/>
    <path d="M${R + 6} ${B} l-9 -4.5 v9 z" class="fa3-rg-hd"/><path d="M${L} ${T - 10} l-4.5 9 h9 z" class="fa3-rg-hd"/>
    <path class="fa3-rg-line" d="${path}"/>
    <text class="fa3-rg-t" x="${(L + R) / 2}" y="${B + 34}" text-anchor="middle">مبلغ الإيداع (₪)</text>
    <text class="fa3-rg-t" x="${L - 8}" y="${T + 40}" text-anchor="end">نسبة</text><text class="fa3-rg-t" x="${L - 8}" y="${T + 64}" text-anchor="end">الفائدة</text><text class="fa3-rg-t" x="${L - 8}" y="${T + 88}" text-anchor="end">(%)</text>
  </svg>`;
}
/* Elad 22.11 (ds 45): the producer's graph pictures (Graph1 / Graph2_advanced_Q2) instead of the live redraw */
/* Elad 02.12 (ds 45): the producer graphs' baked axis words were ~9px and read "סכום ההלוואה" - the plots are cropped clean and the
   axis titles are LIVE text (as large as the card allows), the x title fixed to "סכום ההפקדה"; one magnifier enlarges both */
const graphOpt = (up, label, alt) => `<span class="if3-imgopt fa3-rg-opt" role="img" aria-label="${alt}"><span class="fa3-rg-label">${label}</span><span class="fa3-rg-fig"><span class="fa3-rg-y">نسبة الفائدة (%)</span><img loading="lazy" class="fa3-rg-img fa3-rg-plot" src="../unit-assets/img/graph-rate-${up ? 'up' : 'down'}-plot.jpg?v=3" alt="" data-no-zoom><span class="fa3-rg-x">مبلغ الإيداع (₪)</span></span></span>`;

/* deck 73-75: the truck table - rows זמן / מהירות / דרך, the deck's header (rtl: ערך | תלוי / בלתי תלוי / נתון קבוע) */
const TRUCK_POOL = ['ثابت', 'متغيّر تابع', 'متغيّر مستقل'];
const truckSentence = () => [
  `<table class="car-table fa3-truck" dir="rtl"><thead><tr><th>قيمة</th><th>تابع / مستقل / ثابت (مُعطى)</th></tr></thead><tbody><tr><th>الزمن</th><td>`,
  `</td></tr><tr><th>السرعة</th><td>`, `</td></tr><tr><th>المسافة</th><td>`, `</td></tr></tbody></table>`];
const TRUCK_LEAD = `<p>شاحنة توصيل تنطلق كل يوم من بئر السبع إلى وجهات مختلفة في أنحاء البلاد.<br><strong>يمكن حساب معطيات السفر بواسطة الصيغة:</strong> حاصل ضرب الزمن في السرعة يساوي المسافة (الزمن · السرعة = المسافة).</p>`;

/* deck 77: f(x) = 50/x drawn live (the deck's GeoGebra screenshot is not supplied); x 0..85, y 0..55 */
function fa3TruckGraph() {
  const W = 470, H = 330, L = 44, R = 450, T = 16, B = 296;
  const mx = x => L + x / 88 * (R - L), my = y => B - y / 58 * (B - T), f = n => n.toFixed(1);
  let grid = '', num = '', d = '';
  for (let x = 10; x <= 80; x += 10) { grid += `<line x1="${f(mx(x))}" y1="${f(my(0))}" x2="${f(mx(x))}" y2="${f(my(56))}"/>`; num += `<text x="${f(mx(x))}" y="${f(my(0) + 24)}" text-anchor="middle">${x}</text>`; }
  for (let y = 10; y <= 50; y += 10) { grid += `<line x1="${f(mx(0))}" y1="${f(my(y))}" x2="${f(mx(86))}" y2="${f(my(y))}"/>`; num += `<text x="${f(mx(0) - 8)}" y="${f(my(y) + 6)}" text-anchor="end">${y}</text>`; }
  for (let x = 0.92; x <= 85; x += 0.5) d += (d ? ' L' : 'M') + f(mx(x)) + ' ' + f(my(Math.min(55, 50 / x)));
  return `<svg class="fa3-graph fa3-tg" viewBox="0 0 ${W} ${H}" role="img" aria-label="الرسم البياني للدالة f(x) = 50 مقسومًا على x: منحنى هابط؛ كلما ازدادت السرعة x، يقلّ زمن السفر. المحور x من 0 إلى 85، والمحور y من 0 إلى 55.">
    <rect class="fa3-graph-bg" x="1" y="1" width="${W - 2}" height="${H - 2}" rx="12"/><g class="fa3-graph-grid">${grid}</g>
    <g class="fa3-graph-axis"><line x1="${f(mx(0))}" y1="${f(my(0))}" x2="${f(mx(87))}" y2="${f(my(0))}"/><line x1="${f(mx(0))}" y1="${f(my(0))}" x2="${f(mx(0))}" y2="${f(my(57))}"/>
      <path d="M${f(mx(87) + 10)},${f(my(0))} l-10,-5 v10 z"/><path d="M${f(mx(0))},${f(my(57) - 10)} l-5,10 h10 z"/></g>
    <path class="fa3-graph-line" d="${d}" fill="none"/><g class="fa3-graph-num">${num}<text x="${f(mx(0) - 8)}" y="${f(my(0) + 24)}" text-anchor="end">0</text></g>
  </svg>`;
}

QUESTIONS.push(
  /* ═══ S44 section 1 · deck 63 · תלוי / בלתי תלוי rows · Q1 א ═══ keys: reality = תלוי, map = בלתי תלוי. Hint from the start, 1 attempt. */
  {
    screen: 4401, embedIn: 44, step: C05(1), type: 'statement', listClass: 'rv2-stmt-noletter rv2-tf fa3-tf', pills: TF_PILLS,
    statements: [
      { text: 'المسافة في الواقع بالكيلومترات هي المتغيّر:', correct: 'dep' },
      { text: 'المسافة على الخريطة بالسنتيمترات هي المتغيّر:', correct: 'indep' },
    ],
    maxAttempts: 1, hintPolicy: 'immediate',
    hint: { body: '<p>أيّ متغيّر ينتمي إلى مجال الدالة؟<br>أيّ متغيّر ينتمي إلى المجال المقابل؟</p>' },
    fb: { correct: { title: 'صحيح جدًا!', body: S4401_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S4401_FB } },
  },
  /* ═══ S44 section 2 · deck 64 · SingleChoiceQuestion · Q1 ב ═══ key g(x) = 2.5x. Hint after the first error -> 2 attempts. */
  {
    screen: 4402, embedIn: 44, step: C05(1), type: 'single',
    stem: `<p class="q-part"><strong>ب. أيّ الدوال التالية ملائمة لتكون ${eq('g(x)')}?</strong></p>`,
    options: [
      { id: 'a', html: eq(`g(x) = ${frac('250,000', 'x')}`) }, { id: 'b', html: eq('g(x) = 2.5x') },
      { id: 'c', html: eq('g(x) = 250,000x') }, { id: 'd', html: eq(`g(x) = ${frac('x', '2.5')}`) },
    ],
    correct: 'b', maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: '<p>الأعداد في المثال يمكن أن تساعدكم على الاختيار.</p>' },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S4402_FB }, wrong: { title: 'هذا خطأ.' + FB_SHOWN, body: S4402_FB } },
  },
  /* ═══ S45 section 1 · deck 65 · ValueInputQuestion · Q2 א ═══ 0.2 / 0.20 (numeric compare). "%" RIGHT of the box. No hint. */
  {
    screen: 4501, embedIn: 45, step: C05(2), type: 'value-input',
    sentence: ['<span class="fa3-pct">%</span>', ''],
    inputLabels: ['نسبة الفائدة بالنسبة المئوية'],
    correctInputs: ['0.2'],
    maxAttempts: 2, hintPolicy: 'none',
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S4501_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S4501_FB } },
  },
  /* ═══ S45 section 2 · deck 67 · SingleChoiceQuestion · Q2 ב ═══ key option 2. Two options -> 1 attempt. */
  {
    screen: 4502, embedIn: 45, step: C05(2), type: 'single',
    options: [{ id: 'a', html: 'مبلغ الإيداع يعتمد على نسبة الفائدة' }, { id: 'b', html: 'نسبة الفائدة تعتمد على مبلغ الإيداع' }],
    correct: 'b', maxAttempts: 1, hintPolicy: 'none',
    fb: { correct: { title: 'صحيح جدًا!', body: S4502_FB }, wrong: { title: 'هذا خطأ.' + FB_SHOWN, body: S4502_FB } },
  },
  /* ═══ S45 section 3 · deck 68 · SingleChoiceQuestion - ImageOptions · Q2 ג ═══ right = גרף א' (rising, KEY). 1 attempt. */
  {
    screen: 4503, embedIn: 45, step: C05(2), type: 'single',
    stem: `<span class="fa3-imgq-mark" hidden></span><button type="button" class="applet-zoom-btn img-zoom-btn fa3-rg-zoom" aria-label="تكبير الرسمين البيانيين" onclick="fa3GraphsZoom(this)">${ZOOM_GLYPH}</button>`,
    options: [
      { id: 'a', html: graphOpt(true, "الرسم البياني أ", "الرسم البياني أ: خط مستقيم صاعد؛ كلما ازداد مبلغ الإيداع، ارتفعت نسبة الفائدة") },
      { id: 'b', html: graphOpt(false, "الرسم البياني ب", "الرسم البياني ب: منحنى هابط؛ كلما ازداد مبلغ الإيداع، انخفضت نسبة الفائدة") },
    ],
    correct: 'a', maxAttempts: 1, hintPolicy: 'none',
    fb: { correct: { title: 'صحيح جدًا!', body: S4503_FB }, wrong: { title: 'هذا خطأ، نتعلّم ونتحسّن ونواصل.' + FB_SHOWN, body: S4503_FB } },
  },
  /* ═══ S46 section 2 · deck 70 · SingleChoiceQuestion · Q3 א ═══ key שניהם צודקים. Hint after the first error -> 2. */
  {
    screen: 4602, embedIn: 46, step: C05(3), type: 'single',
    stem: `<p class="q-part"><strong>أ. أيّهما محقّ بالنسبة إلى درجة حرارة غليان الماء؟</strong></p>`,
    options: [{ id: 'a', html: 'حنين' }, { id: 'b', html: "جميل" }, { id: 'c', html: 'كلاهما محقّ' }],
    correct: 'c', maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: '<p>استخدموا الصيغ.</p>' },
    fb: { retry: FB_RETRY, correct: { title: 'أحسنتم!', body: S4602_FB }, wrong: { title: 'هذا خطأ، نتعلّم ونتحسّن ونواصل.' + FB_SHOWN, body: S4602_FB } },
  },
  /* ═══ S46 section 3 · deck 71 · the C / F table of 6 dropdowns · Q3 ב ═══ pools: conversion = C ← F / F ← C; variables C / F
     (the deck's "D" = C). 1 attempt, no hint. */
  {
    screen: 4603, embedIn: 46, step: C05(3), type: 'dropdown',
    stem: `<p class="q-part"><strong>ب. أكملوا الجدول الخاص بالصيغ:</strong></p>`,
    sentence: [
      `<table class="car-table fa3-cf" dir="rtl"><thead><tr><th></th><th>${eq(`C = ${frac('F − 32', '1.8')}`)}</th><th>${eq('F = 1.8C + 32')}</th></tr></thead><tbody><tr><th>نوع التحويل</th><td>`,
      `</td><td>`, `</td></tr><tr><th>المتغيّر التابع</th><td>`, `</td><td>`, `</td></tr><tr><th>المتغيّر المستقل</th><td>`, `</td><td>`, `</td></tr></tbody></table>`],
    blanks: [
      { pool: ['C ← F (من فهرنهايت إلى سلسيوس)', 'F ← C (من سلسيوس إلى فهرنهايت)'], correct: 'C ← F (من فهرنهايت إلى سلسيوس)' },
      { pool: ['C ← F (من فهرنهايت إلى سلسيوس)', 'F ← C (من سلسيوس إلى فهرنهايت)'], correct: 'F ← C (من سلسيوس إلى فهرنهايت)' },
      { pool: ['C', 'F'], correct: 'C' }, { pool: ['C', 'F'], correct: 'F' },
      { pool: ['C', 'F'], correct: 'F' }, { pool: ['C', 'F'], correct: 'C' },
    ],
    maxAttempts: 1, hintPolicy: 'none',
    fb: { correct: { title: 'أحسنتم!', body: S4603_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S4603_FB } },
  },
  /* ═══ screen 47 · deck 73 · day א ═══ זמן תלוי / מהירות בלתי-תלוי / דרך קבוע. No hint; attempts unstated -> 2. */
  {
    screen: 47, step: C05(4), type: 'dropdown',
    stem: `${TRUCK_LEAD}<p class="rv2-gap"><strong class="fa3-accent">اليوم الأول</strong><br><strong>في اليوم الأول</strong> تسافر الشاحنة من بئر السبع إلى عراد، مسافة 50 كم، بسرعة ثابتة.<br>الدالة ${eq('f(x)')} تصف زمن سفر الشاحنة عندما تكون سرعتها x كم/س: ${eq(`f(x) = ${frac('50', 'x')}`)}</p><p class="rv2-gap"><strong>أ. أكملوا الجدول:</strong></p>`,
    sentence: truckSentence(),
    blanks: [{ pool: TRUCK_POOL, correct: 'متغيّر تابع' }, { pool: TRUCK_POOL, correct: 'متغيّر مستقل' }, { pool: TRUCK_POOL, correct: 'ثابت' }],
    maxAttempts: 2, hintPolicy: 'none',
    fb: { retry: FB_RETRY, correct: { title: 'أحسنتم!', body: S47_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S47_FB } },
  },
  /* ═══ screen 48 · deck 74 · day ב ═══ זמן קבוע / מהירות בלתי-תלוי / דרך תלוי. The deck writes "הפונקציה f(x)" beside g(x) = 3x
     - built as g(x) (OPEN-QUESTIONS #5). */
  {
    screen: 48, step: C05(4), type: 'dropdown',
    stem: `${TRUCK_LEAD}<p class="rv2-gap"><strong class="fa3-accent">اليوم الثاني</strong><br><strong>في اليوم الثاني</strong> تسافر الشاحنة من بئر السبع بسرعة ثابتة x.<br>الدالة ${eq('g(x)')} تصف بُعد الشاحنة عن بئر السبع بعد 3 ساعات: ${eq('g(x) = 3x')}</p><p class="rv2-gap"><strong>ب. أكملوا الجدول:</strong></p>`,
    sentence: truckSentence(),
    blanks: [{ pool: TRUCK_POOL, correct: 'ثابت' }, { pool: TRUCK_POOL, correct: 'متغيّر مستقل' }, { pool: TRUCK_POOL, correct: 'متغيّر تابع' }],
    maxAttempts: 2, hintPolicy: 'none',
    fb: { retry: FB_RETRY, correct: { title: 'أحسنتم!', body: S48_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S48_FB } },
  },
  /* ═══ screen 49 · deck 75 · day ג ═══ זמן בלתי-תלוי / מהירות קבוע / דרך תלוי. "f(x)" beside h(x) = 80x - built as h(x). */
  {
    screen: 49, step: C05(4), type: 'dropdown',
    stem: `${TRUCK_LEAD}<p class="rv2-gap"><strong class="fa3-accent">اليوم الثالث</strong><br><strong>في اليوم الثالث</strong> تنطلق الشاحنة من بئر السبع بسرعة ثابتة مقدارها 80 كم/س.<br>الدالة ${eq('h(x)')} تصف المسافة التي قطعتها الشاحنة خلال x ساعات: ${eq('h(x) = 80x')}</p><p class="rv2-gap"><strong>ج. أكملوا الجدول:</strong></p>`,
    sentence: truckSentence(),
    blanks: [{ pool: TRUCK_POOL, correct: 'متغيّر مستقل' }, { pool: TRUCK_POOL, correct: 'ثابت' }, { pool: TRUCK_POOL, correct: 'متغيّر تابع' }],
    maxAttempts: 2, hintPolicy: 'none',
    fb: { retry: FB_RETRY, correct: { title: 'أحسنتم!', body: S49_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S49_FB } },
  },
  /* ═══ screen 51 · deck 77 · 4 dropdowns around the graph · Q4 ד ═══ y: זמן / תלוי; x: מהירות / בלתי-תלוי. The dslide 10 layout. */
  {
    screen: 51, step: C05(4), type: 'dropdown',
    stem: `<span class="fa3-axes-mark" hidden></span><p><strong>لنعد إلى اليوم الأول،</strong> الذي سافرت فيه الشاحنة من بئر السبع إلى عراد مسافة 50 كم، بسرعة ثابتة.<br>الدالة ${eq('f(x)')} تصف زمن سفر الشاحنة عندما تكون سرعتها x كم/س: ${eq(`f(x) = ${frac('50', 'x')}`)}</p><p class="rv2-gap"><strong>د. أكملوا القيم في الرسم البياني الذي يصف الدالة:</strong></p>`,
    sentence: [
      `<div class="fa3-axes fa3-axes--truck"><div class="fa3-axes-graph">${fa3TruckGraph()}</div><div class="fa3-axpair fa3-axpair--y"><span class="fa3-axrow"><span class="fa3-axlbl">المحور y:</span>`,
      `</span><span class="fa3-axrow"><span class="fa3-axlbl">المتغيّر:</span>`,
      `</span></div><div class="fa3-axpair fa3-axpair--x"><span class="fa3-axrow"><span class="fa3-axlbl">المحور x:</span>`,
      `</span><span class="fa3-axrow"><span class="fa3-axlbl">المتغيّر:</span>`, `</span></div></div>`],
    blanks: [{ pool: ['الزمن', 'السرعة', 'المسافة'], correct: 'الزمن' }, { pool: ['تابع', 'مستقل'], correct: 'تابع' },
      { pool: ['الزمن', 'السرعة', 'المسافة'], correct: 'السرعة' }, { pool: ['تابع', 'مستقل'], correct: 'مستقل' }],
    maxAttempts: 2, hintPolicy: 'none',
    fb: { retry: FB_RETRY, correct: { title: 'أحسنتم!', body: S51_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S51_FB } },
  },
);


/* ═══ component 06 · הערכה א (peak question, NO stepper - maven §8ac) · deck 79-83 (screens 52-56) ══════════════════
   S52 = the launch (static). Four parts, each its own screen, every one "ניסיון מענה אחד" (80 unstated - its only wrong
   popup is final). Hints: 80 "ללא רמז", 81 none stated / none drawn, 82 + 83 "כפתור רמז פעיל מהתחלה". The bike photo =
   Bike_assessment (deck 395x395 on the LEFT). Deck 82's producer graph plots a slope of 1/6, not f(x) = 0.5x + 3 ->
   the unit's own live graph of f(x) = 3 + 0.5x (deck 21, dslide 10). Deck slips: docs/OPEN-QUESTIONS-comp06.md. */
const BIKE_PHOTO = `<img loading="lazy" class="fa3-qphoto fa3-qphoto--396" src="../unit-assets/img/bike-assessment.jpg" alt="امرأة تقف أمام محطة لتأجير الدراجات الكهربائية. مكتوب على المحطة: 3 شواقل رسوم فتح و0.5 شاقل لكل دقيقة سفر." data-no-zoom>`;
const BIKE_LEAD = `لنتذكّر رهف التي أرادت في بداية الدرس أن تخرج في جولة على دراجة كهربائية.<br>مكتوب في محطة تأجير الدراجات: 3 شواقل رسوم فتح + 0.5 شاقل للدقيقة.`;
const PK_FX = eq('f(x) = 0.5x + 3');
const S53_FB = `<p>سعر الرحلة يتكوّن من رسوم الاستخدام بمبلغ 3 شواقل<br>بالإضافة إلى 0.5 شاقل للدقيقة، أي ${eq('0.5x')} شاقل.<br>السعر النهائي يُحسب بواسطة الدالة ${PK_FX}.</p>`;
const S54_FB = `<p>سعر الرحلة ${eq('f(x)')} هو المتغيّر <strong>التابع</strong>، وزمن الرحلة ${eq('x')}<br>هو المتغيّر <strong>المستقل</strong>.</p>`;
const S55_FB = `<p><strong>المحور x</strong> يمثّل زمن الرحلة بالدقائق، وهو المتغيّر<br>المستقل.</p><p><strong>المحور y</strong> يمثّل سعر الرحلة بالشواقل، وهو المتغيّر<br>التابع.</p>`;
const S56_FB = `<p>في الدالة ${eq('g(x)')}، المتغيّر المستقل (${eq('x')}) يمثّل<br><strong>سعر الرحلة</strong>، والمتغيّر التابع ${eq('g(x)')} هو<br><strong>زمن الركوب.</strong></p>`;

QUESTIONS.push(
  /* ═══ screen 53 · deck 80 · SingleChoiceQuestion · peak א ═══ key f(x) = 0.5x + 3 (green ring + the correct popup). */
  {
    screen: 53, type: 'single',
    stem: `<p>${BIKE_LEAD}</p><p class="rv2-gap"><strong>أ. ما هي الدالة الملائمة لحساب سعر رحلة مدّتها ${eq('x')} دقائق؟</strong></p>`,
    content: BIKE_PHOTO,
    options: [{ id: 'b', html: eq('f(x) = 3x + 0.5') }, { id: 'c', html: eq('f(x) = 3 + 0.5') }, { id: 'a', html: eq('f(x) = 0.5x + 3') }],   /* QA 29.11: the key shown THIRD (too many keys in first place) */
    correct: 'a', maxAttempts: 1, hintPolicy: 'none',
    fb: { correct: { title: 'صحيح جدًا!', body: S53_FB }, wrong: { title: 'هذا خطأ.' + FB_SHOWN, body: S53_FB } },
  },
  /* ═══ screen 54 · deck 81 · two inline dropdowns · peak ב ═══ keys תלוי / בלתי תלוי (the notes' pool, no hyphen). */
  {
    screen: 54, type: 'dropdown',
    stem: `<p>${BIKE_LEAD}<br>الدالة لحساب سعر رحلة مدّتها ${eq('x')} دقائق: ${PK_FX}</p><p class="rv2-gap"><strong>ب. أكملوا:</strong></p>`,
    sentence: ['<span class="fa3-dd-line">سعر الرحلة هو المتغيّر ', '.</span><br><span class="fa3-dd-line">زمن الرحلة هو المتغيّر ', '.</span>'],
    blanks: [{ pool: ['تابع', 'مستقل'], correct: 'تابع' }, { pool: ['تابع', 'مستقل'], correct: 'مستقل' }],
    content: BIKE_PHOTO,
    maxAttempts: 1, hintPolicy: 'none',
    fb: { correct: { title: 'صحيح جدًا!', body: S54_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S54_FB } },
  },
  /* ═══ screen 55 · deck 82 · 4 dropdowns on the graph · peak ג ═══ y: עלות הנסיעה בשקלים + תלוי; x: זמן הנסיעה בדקות +
     בלתי-תלוי. The dslide 10 axes layout. Hint from the start. */
  {
    screen: 55, type: 'dropdown',
    stem: `<span class="fa3-axes-mark" hidden></span><p>الرسم البياني التالي يصف الدالة لحساب سعر رحلة مدّتها ${eq('x')} دقائق:<br>${PK_FX}</p><p class="rv2-gap"><strong>ج. أكملوا المفاهيم التالية في المكان الملائم لها على الرسم البياني:</strong></p>`,
    sentence: [
      `<div class="fa3-axes fa3-axes--pk"><div class="fa3-axes-graph">${fa3Graph(true)}</div><div class="fa3-axpair fa3-axpair--y"><span class="fa3-axrow"><span class="fa3-axlbl">اسم المحور:</span>`,
      `</span><span class="fa3-axrow"><span class="fa3-axlbl">نوع المتغيّر:</span>`,
      `</span></div><div class="fa3-axpair fa3-axpair--x"><span class="fa3-axrow"><span class="fa3-axlbl">اسم المحور:</span>`,
      `</span><span class="fa3-axrow"><span class="fa3-axlbl">نوع المتغيّر:</span>`, `</span></div></div>`],
    blanks: [{ pool: ['تكلفة الرحلة بالشواقل', 'زمن الرحلة بالدقائق'], correct: 'تكلفة الرحلة بالشواقل' }, { pool: ['تابع', 'مستقل'], correct: 'تابع' },
      { pool: ['تكلفة الرحلة بالشواقل', 'زمن الرحلة بالدقائق'], correct: 'زمن الرحلة بالدقائق' }, { pool: ['تابع', 'مستقل'], correct: 'مستقل' }],
    maxAttempts: 1, hintPolicy: 'immediate',
    hint: { body: '<p>جرّبوا تعويض قيم مختلفة واحسبوا وفقًا لمعطيات السؤال.</p>' },
    fb: { correct: { title: 'صحيح جدًا!', body: S55_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S55_FB } },
  },
  /* ═══ screen 56 · deck 83 · one dropdown · peak ד ═══ key זמן הנסיעה. Hint from the start. Narration = unit-assets/audio/narration-s56.mp3 (deck 83, QA 29.11). */
  {
    screen: 56, type: 'dropdown',
    stem: `<p>مرّ أسبوعان وعادت رهف إلى محطة الدراجات الكهربائية.<br>ولشدة دهشتها اكتشفت أن شركة التأجير قرّرت أن تسمح للزبائن باستخدام <strong>بطاقة قابلة للشحن</strong>:<br>يشحن الزبائن البطاقة بالمبلغ الذي يريدونه، وتسير الدراجات طالما بقي مال في البطاقة.</p>
      <p class="rv2-gap">فحصت رهف ووجدت أنه عندما تكون البطاقة مشحونة بمبلغ ${eq('x')} شيكلًا، يمكنها حساب زمن الركوب الممكن بواسطة الدالة: ${eq(`g(x) = ${frac('x − 3', '0.5')}`)}</p>
      <p class="rv2-gap"><strong>د. المتغيّر التابع في الدالة ${eq('g(x)')} هو:</strong></p>`,
    sentence: ['<span class="fa3-dd-line">', '</span>'],
    blanks: [{ pool: ['تكلفة الرحلة', 'زمن الركوب'], correct: 'زمن الركوب' }],
    content: BIKE_PHOTO,
    maxAttempts: 1, hintPolicy: 'immediate', nextLabel: 'انتهيت',   /* QA 29.11: the last part of the peak question - the answered button reads סיימתי */
    hint: { body: `<p>انتبهوا إلى ما يمثّله ${eq('x')}.</p>` },
    fb: { correct: { title: 'صحيح جدًا!', body: S56_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S56_FB } },
  },
);


/* ═══ component 07 · הערכה ב (peak question, NO stepper) · deck 85-90 (screens 57-59) ═══════════════════════════════════
   S57 Orel intro, S58 = ONE scroll screen (86-89, every note "עם גלילה"), S59 the end photo + סיימתי. Attempts: 86 + 88
   "ניסיון מענה אחד"; 87 + 89 "רמז אחרי טעות ראשונה" -> 2 attempts with the standard retry. Deck 88's graph = live
   (fa3BoatGraph: f(x) = 20x, x 0-9, y 0-150 as the producer picture, whose numbers print ~7px). Slips: OPEN-QUESTIONS-comp07. */
function fa3BoatGraph() {
  const W = 400, H = 470, L = 52, R = 382, T = 20, B = 430;
  const mx = x => L + x / 9.6 * (R - L), my = y => B - y / 158 * (B - T), f = n => n.toFixed(1);
  let grid = '', num = '';
  for (let x = 1; x <= 9; x++) { grid += `<line x1="${f(mx(x))}" y1="${f(my(0))}" x2="${f(mx(x))}" y2="${f(my(154))}"/>`; num += `<text x="${f(mx(x))}" y="${f(my(0) + 24)}" text-anchor="middle">${x}</text>`; }
  for (let y = 10; y <= 150; y += 10) grid += `<line x1="${f(mx(0))}" y1="${f(my(y))}" x2="${f(mx(9.3))}" y2="${f(my(y))}"/>`;
  for (let y = 20; y <= 150; y += 20) num += `<text x="${f(mx(0) - 8)}" y="${f(my(y) + 6)}" text-anchor="end">${y}</text>`;
  return `<svg class="fa3-graph" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="الرسم البياني للدالة f(x) = 20x: مستقيم يصعد من نقطة الأصل حتى النقطة (7.5, 150). المحور x مرقّم من 0 إلى 9، والمحور y من 0 إلى 150.">
    <rect class="fa3-graph-bg" x="1" y="1" width="${W - 2}" height="${H - 2}" rx="12"/><g class="fa3-graph-grid">${grid}</g>
    <g class="fa3-graph-axis"><line x1="${f(mx(0))}" y1="${f(my(0))}" x2="${f(mx(9.4))}" y2="${f(my(0))}"/><line x1="${f(mx(0))}" y1="${f(my(0))}" x2="${f(mx(0))}" y2="${f(my(156))}"/>
      <path d="M${f(mx(9.4) + 10)},${f(my(0))} l-10,-5 v10 z"/><path d="M${f(mx(0))},${f(my(156) - 10)} l-5,10 h10 z"/></g>
    <line class="fa3-graph-line" x1="${f(mx(0))}" y1="${f(my(0))}" x2="${f(mx(7.5))}" y2="${f(my(150))}"/>
    <g class="fa3-graph-num">${num}<text x="${f(mx(0) - 8)}" y="${f(my(0) + 24)}" text-anchor="end">0</text></g>
  </svg>`;
}
const S5801_FB = `<p>${eq('x')}: يمثّل عدد الساعات وهو المتغيّر<br>المستقل.</p><p>${eq('f(x)')}: القيمة التي تحسبها الدالة، مسافة الإبحار، هي<br>المتغيّر التابع.</p>`;
const S5802_FB = `<p>1.5 ساعة هي الزمن، ويُمثَّل بواسطة ${eq('x')}، المتغيّر<br>المستقل.</p><p><strong>نعوّض في الدالة:</strong><br>${eq('x = 1.5')}</p><p><strong>نحصل على:</strong><br>${eq('f(1.5) = 20 · 1.5 = 30')}</p><p>أي أن المسافة التي قطعها أيمن هي <strong>30 كم.</strong></p>`;
const S5803_FB = `<p><strong>المحور x</strong>: يمثّل دائمًا المتغيّر المستقل (${eq('x')})،<br>وفي حالتنا هو عدد ساعات الإبحار.</p><p><strong>المحور y</strong>: يمثّل دائمًا المتغيّر التابع (${eq('f(x)')})، وفي<br>حالتنا هو المسافة بالكيلومترات.</p>`;
const S5804_FB = `<p><strong>الصف الأول</strong> في الجدول يمثّل المتغيّر<br>المستقل، الذي يُرمز إليه دائمًا بـ ${eq('x')}. وفقًا لتعريف<br>الدالة هو زمن الإبحار بالساعات.</p><p><strong>الصف الثاني</strong> في الجدول يحتوي على المتغيّر التابع،<br>الذي يُرمز إليه دائمًا بـ ${eq('f(x)')}. وفقًا لتعريف الدالة هو<br>المسافة المقطوعة بالكيلومترات.</p><p class="rv2-gap"><strong>نحسب القيم الناقصة بواسطة الدالة:</strong></p><p>• مُعطى ${eq('x = 2')}، ولذلك: ${eq('f(2) = 20 · 2 = 40')}<br>• مُعطى ${eq('f(x) = 100')}، نعوّض في الدالة ونحصل على:<br><span class="fa3-ghost" aria-hidden="true">• </span>${eq('100 = 20x')}<br>الزمن الذي مرّ هو ${eq('x = 5')} ساعات.</p>`;
const BOAT_NAME = ['المسافة بالكيلومترات', 'زمن الإبحار بالساعات'];

QUESTIONS.push(
  /* ═══ S58 section 1 · deck 86 · two inline dropdowns · peak א ═══ keys המרחק בק"מ / זמן השייט בשעות. Hint from the start, 1 attempt. */
  {
    screen: 5801, embedIn: 58, type: 'dropdown',
    sentence: ['<span class="fa3-dd-line">المتغيّر التابع في الدالة f(x) هو ', ',</span><br><span class="fa3-dd-line">والمتغيّر المستقل هو ', '.</span>'],
    blanks: [{ pool: BOAT_NAME, correct: 'المسافة بالكيلومترات' }, { pool: BOAT_NAME, correct: 'زمن الإبحار بالساعات' }],
    maxAttempts: 1, hintPolicy: 'immediate',
    hint: { body: `<p>${eq('x')} هو دائمًا متغيّر مستقل.</p>` },
    fb: { correct: { title: 'صحيح جدًا!', body: S5801_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S5801_FB } },
  },
  /* ═══ S58 section 2 · deck 87 · ValueInputQuestion · peak ב ═══ 30; "ק"מ" LEFT of the box. Hint after the first error -> 2. */
  {
    screen: 5802, embedIn: 58, type: 'value-input',
    stem: `<p class="q-part">بعد 1.5 ساعة عاد أيمن من الإبحار.</p><p class="rv2-gap fa3-q-gap"><strong>ب. ما المسافة التي قطعها أيمن بالقارب؟</strong></p>`,   /* QA 30.11.26 (ds 58): lead-in line regular, empty line, then the lettered bold question */
    sentence: ['', '<span class="fa3-km">كم.</span>'],
    inputLabels: ['المسافة بالكيلومترات'],
    correctInputs: ['30'],
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: `<p>هل العدد 1.5 هو المتغيّر المستقل ${eq('x')}، أم هو المتغيّر التابع ${eq('f(x)')}?</p>` },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S5802_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S5802_FB } },
  },
  /* ═══ S58 section 3 · deck 88 · 4 dropdowns on the graph · peak ג ═══ y: מרחק בק"מ + תלוי; x: זמן השייט בשעות + בלתי-תלוי. */
  {
    screen: 5803, embedIn: 58, type: 'dropdown',
    stem: `<p class="q-part"><strong>ج. أمامكم الرسم البياني لدالة الإبحار، أكملوا أسماء المحورين ونوع المتغيّرين:</strong></p>`,
    sentence: [
      `<div class="fa3-axes fa3-axes--boat"><div class="fa3-axes-graph">${fa3BoatGraph()}</div><div class="fa3-axpair fa3-axpair--y"><span class="fa3-axrow"><span class="fa3-axlbl">اسم المحور:</span>`,
      `</span><span class="fa3-axrow"><span class="fa3-axlbl">نوع المتغيّر:</span>`,
      `</span></div><div class="fa3-axpair fa3-axpair--x"><span class="fa3-axrow"><span class="fa3-axlbl">اسم المحور:</span>`,
      `</span><span class="fa3-axrow"><span class="fa3-axlbl">نوع المتغيّر:</span>`, `</span></div></div>`],
    blanks: [{ pool: ['المسافة بالكيلومترات', 'زمن الإبحار بالساعات'], correct: 'المسافة بالكيلومترات' }, { pool: ['تابع', 'مستقل'], correct: 'تابع' },
      { pool: ['المسافة بالكيلومترات', 'زمن الإبحار بالساعات'], correct: 'زمن الإبحار بالساعات' }, { pool: ['تابع', 'مستقل'], correct: 'مستقل' }],
    maxAttempts: 1, hintPolicy: 'immediate',
    hint: { body: `<p>ما هو المتغيّر الموجود دائمًا على المحور ${eq('x')}?</p>` },
    fb: { correct: { title: 'صحيح جدًا!', body: S5803_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S5803_FB } },
  },
  /* ═══ S58 section 4 · deck 89 · the value table, 6 dropdowns · peak ד ═══ rows בלתי תלוי / תלוי; given 2 and 100. Hint after
     the first error -> 2 attempts. */
  {
    screen: 5804, embedIn: 58, type: 'dropdown',
    stem: `<p class="q-part"><strong>د. أمامكم جدول قيم الدالة ${eq('f(x) = 20x')}، أكملوا الخانات الناقصة:</strong></p>`,
    sentence: [
      `<table class="car-table fa3-boat-t" dir="rtl"><thead><tr><th>نوع المتغيّر</th><th>القيمة الممثّلة</th><th>الرمز</th><th>احسبوا القيمة الناقصة (1)</th><th>احسبوا القيمة الناقصة (2)</th></tr></thead><tbody><tr><th>متغيّر مستقل</th><td>`,
      `</td><td>`, `</td><td>`, `</td><td>2</td></tr><tr><th>متغيّر تابع</th><td>`, `</td><td>`, `</td><td>100</td><td>`, `</td></tr></tbody></table>`],
    blanks: [
      { pool: ['زمن الإبحار بالساعات', 'المسافة بالكيلومترات'], correct: 'زمن الإبحار بالساعات' }, { pool: ['x', 'f(x)'], correct: 'x' }, { pool: ['5', '20', '100'], correct: '5' },
      { pool: ['زمن الإبحار بالساعات', 'المسافة بالكيلومترات'], correct: 'المسافة بالكيلومترات' }, { pool: ['x', 'f(x)'], correct: 'f(x)' }, { pool: ['0.1', '5', '40'], correct: '40' },
    ],
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: '<p>الصف الأول في الجدول يحتوي دائمًا على المتغيّر المستقل.</p>' },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S5804_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S5804_FB } },
  },
);
