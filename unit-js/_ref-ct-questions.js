'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-math-central-tendency-01 - question configs for COMPONENTS 02-07 (יעד 17.1, MATH engine =
   read-visual-rep-02's quiz-engine). Component 01's questions live in ../questions.js on its own engine.
   ONE array; each component builds only its own range (window.PART_CONFIG). Copy, keys and feedback =
   docs/forensics/slides-*.md (deck XML + render); popup line breaks = docs/forensics/popup-lines-all.md
   (PowerPoint render of the off-canvas popups).
   House wording (rv2): retry "זו טעות. נסו שוב!"; a single choice's final wrong = the deck title + "התשובה
   הנכונה מוצגת."; every non-choice final wrong = FB_FINAL_NONCHOICE; partly right = the engine's partial titles.
   ═══════════════════════════════════════════════════════════════════ */

const FB_FINAL_NONCHOICE = 'התשובה לא נכונה. התשובה הנכונה מוצגת.';
const FB_RETRY = 'זו טעות. נסו שוב!';
const FB_SHOWN = '<br>התשובה הנכונה מוצגת.';
const ltr = s => `<span dir="ltr">${s}</span>`;

/* ═══ component 02 · סטנדרטי · deck slides 25-32 (screens 18-25) ═══════════════ */

const S19_FB = `<p>כמות המשקעים המקסימלית היא בחיפה (620) וכמות<br>המשקעים המינימלית היא באילת (25).<br>ההפרש ביניהן יוצר טווח של 595 מ"מ.</p>`;
const S19_TABLE = `<table class="car-table rv2-table">
  <thead><tr><th>עיר</th><th>כמות משקעים (מ"מ)</th></tr></thead>
  <tbody>${[['חיפה', 620], ['תל אביב', 540], ['ירושלים', 580], ['באר שבע', 200], ['אילת', 25]]
    .map(([c, v]) => `<tr><td>${c}</td><td>${v}</td></tr>`).join('')}</tbody>
</table>`;

/* deck 27-29: one data block on all three parts (same place across slides). 27 breaks after "במתמטיקה.", 28/29 run
   the two sentences on one line - built as 27 on all three (OPEN-QUESTIONS comp 02). */
const S20_DATA = `<p>תלמידי שתי כיתות נבחנו במתמטיקה.<br>לפניכם הציונים שהתקבלו בכל אחת מהכיתות:<br>כיתה א׳: 60, 70, 80, 90, 100<br>כיתה ב׳: 60, 61, 62, 98, 100</p>`;
const S20_FB = `<p>בשתי הכיתות הציון הגבוה ביותר הוא 100 והציון הנמוך<br>ביותר הוא 60.<br>לכן הטווח בשתיהן הוא ${ltr('100 - 60 = 40')}</p>`;
const S21_FB = `<p>אף שהטווח בשתי הכיתות שווה, שאר הציונים שונים.<br>בכיתה א׳ הציונים עולים בהדרגה, ואילו בכיתה ב׳ רוב<br>הציונים קרובים לאחד משני הקצוות.</p>`;
const S22_FB = `<p>הטווח מחושב באמצעות חיסור הערך הקטן ביותר מהערך<br>הגדול ביותר. לכן, הוא אינו מתאר כיצד שאר הערכים<br>מתחלקים בין שני הקצוות.</p>`;
const S23_FB = `<p>שינוי בערכי הביניים לא ישנה את הטווח, כל עוד הם לא<br>הופכים להיות הערך הגדול ביותר או הקטן ביותר.</p>`;
const S24_FB = `<p>הערך הגבוה הוא 205 ס"מ והערך הנמוך הוא 185 ס"מ.<br>נחסר את הערך הנמוך מהגבוה ונקבל שהטווח הוא 20 ס"מ.</p><p class="rv2-gap">${ltr('205 - 185 = 20')}</p>`;
const S25_FB = `<p>191 נמצא בין 185 ל-205, ולכן ערכי הקצה לא השתנו<br>והטווח נשאר 20 ס"מ.</p>`;

/* deck 31 / 32: the heights are baked into the photo at ~10px; the notes ask for them larger ("לוודא שהגבהים רשומים
   בגופן גדול מספיק לקריאה"), so each label is live text laid over its baked copy - the NUMBER alone at 22px (with ס"מ the six labels
   collided at the column's width; the stem gives the unit) (x/y = the label centre as a share
   of the 1536x1024 picture, measured off the producer file). */
const ct2Players = (file, alt, heights) => `<figure class="rv2-photo ct2-players" data-fit="489" role="img" aria-label="${alt}">
  <img src="../unit-assets/img/${file}" alt="" data-no-zoom>
  <button type="button" class="applet-zoom-btn img-zoom-btn" aria-label="הגדלת התמונה" onclick="quizNodeZoomOpen(this.parentElement)">${ZOOM_GLYPH}</button>
  ${heights.map(([h, x, y]) => `<span class="ct2-height" style="--x:${x}%;--y:${y}%">${h}</span>`).join('')}
</figure>`;

/* Elad 17.11 (dslide 24): the photo BIG as the deck draws it (702 wide), whole, no zoom; each label = the height
   WITH its unit, written as live text over the baked one (the RTL "185 ס"מ" order, the number on the right) */
const ct2PlayersBig = (file, alt, heights) => `<figure class="ct2-players ct2-players--big" role="img" aria-label="${alt}">
  <img src="../unit-assets/img/${file}" alt="" data-no-zoom>
  ${heights.map(([h, x, y]) => `<span class="ct2-height" style="--x:${x}%;--y:${y}%">${h} ס"מ</span>`).join('')}
</figure>`;


/* ═══ component 03 · בסיסי וסטנדרטי ב · deck slides 34-40 (screens 26-32) ═══════════════ */

/* Elad 17.11 (dslides 20/24/25): a question photo sits on the LEFT at the deck's size, whole, no zoom */
const ct2Photo = (file, w, alt, zoom) => `<img class="rv2-photo ct2-photo-left" style="width:${w}px"${zoom ? '' : ' data-no-zoom'} src="../unit-assets/img/${file}" alt="${alt}">`;   /* zoom: Elad 17.11 dslide 37 - the engine's zoom chip */

const S27_FB = `<p>הטמפרטורה <strong>הגבוהה</strong> ביותר היא ${ltr('5°C')}<br><strong>והנמוכה</strong> ביותר היא ${ltr('-2°C')}.<br>לכן הטווח הוא ${ltr('7°C')}.<br>${ltr('5 - (-2) = 7')}</p>`;
const S28_FB = `<p>כאשר כל הנתונים זהים, גם ערכי הקצה זהים ולכן הטווח<br>הוא 0.<br>${ltr('90 - 90 = 0')}</p>`;
/* deck 37: the wrong popup repeats "סימנתם את..." although the learner did not mark them (OPEN-QUESTIONS comp 03) */
const S29_FB = `<p>סימנתם את המינימום 1 ואת המקסימום 9.<br>טווח הנתונים הוא:<br>${ltr('9 - 1 = 8')}</p>`;
const S31_FB = `<p>בלי המשכורת של המנכ״ל, רוב המשכורות קרובות זו לזו.<br>כשהמשכורת של המנכ״ל נכללת בו, הטווח גדל מאוד ולכן<br>הוא לא מייצג היטב את רוב העובדים.</p>`;
const S32_FB = `<p>כדי למצוא את הערך הגדול ביותר אפשר<br>להשתמש בקשר:<br>מינימום + טווח = מקסימום.<br>לכן: ${ltr('15 + 35 = 50')}</p>`;

/* deck 37: the dot plot (producer art, cropped as the deck crops it - the baked stem stays hidden) with the seven
   dots as the multi-select hit areas (rv1's graph-hotspot pattern: .scq-opt shapes in an SVG over the picture).
   Centres measured off the file (1660x843 after the crop). Key = the dot over 1 and the dot over 9. */
const S29_DOTS = [['d1', 369, 526, 1], ['d3a', 648, 349, 3], ['d3b', 647, 436, 3], ['d3c', 648, 522, 3],
  ['d4a', 791, 435, 4], ['d4b', 790, 522, 4], ['d9', 1458, 522, 9]];
const S29_PLOT = `<div class="ct3-dotplot">
  <img src="../unit-assets/img/books-dot-plot.png" alt="דיאגרמת נקודות: כמות הספרים שקראו תלמידים בחודש האחרון. נקודה אחת מעל 1, שלוש מעל 3, שתיים מעל 4 ואחת מעל 9" data-no-zoom>
  <svg class="ct3-dot-svg" viewBox="0 0 1660 843" role="group" aria-label="הנקודות בדיאגרמה - לחצו לסימון">
    ${S29_DOTS.map(([id, x, y, v]) => `<circle class="scq-opt is-multi ct3-dot" data-id="${id}" cx="${x}" cy="${y}" r="44" role="checkbox" aria-checked="false" tabindex="0"
      aria-label="נקודה מעל ${v}" onclick="quizSelect(29, this)"
      onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();quizSelect(29, this);}"/>`).join('')}
  </svg>
</div>`;


/* ═══ component 05 · תרגול מתקדם · deck slides 46-48 (screens 36-38) ═══════════════ */
const S37_FB = `<p>הטווח נקבע לפי הערך הגדול ביותר והערך הקטן ביותר<br>בקבוצה, ולא לפי מספר הנתונים.<br>מכיוון שערכי הקצה לא השתנו, גם הטווח נשאר ללא שינוי.</p>`;
/* deck 48: the wrong popup splits "הטווח" as "ה / טווח" (a hard break) - built whole, as the correct popup has it */
const S38_FB = `<p>כאשר המספר החדש נמצא בין ערכי הקצה,<br>הטווח אינו משתנה.</p>`;


/* ═══ component 06 · הערכה א (peak question, NO stepper - maven §8ac) · deck slides 50-57 (screens 39-46) ═══ */
/* the coach's results table (deck 51-55): מספר | שם | מהירות (שניות), header bold. `lior` = Lior's time (15.1 before his
   personal best, 14.9 after - deck 53); `extra` = an added row (deck 55: יואל, time unknown). Marked .ct6-table: it
   floats from the previous screen's place (notes "טבלה צפה מהמסך הקודם", unit.js ct6TableFloat). */
const CT6_RUNNERS = [[1, 'יאיר', '14.2'], [2, 'אדם', '16.3'], [3, 'ליאור', '15.1'], [4, 'רוני', '15.6'], [5, 'דניאל', '14.8']];
const ct6Table = (lior, extra) => `<table class="car-table ct6-table">
  <thead><tr><th>מספר</th><th>שם</th><th>מהירות (שניות)</th></tr></thead>
  <tbody>${CT6_RUNNERS.map(([n, name, t]) => `<tr><td>${n}</td><td>${name}</td><td>${n === 3 ? lior : t}</td></tr>`).join('')}${
    extra ? `<tr><td>${extra[0]}</td><td>${extra[1]}</td><td>${extra[2]}</td></tr>` : ''}</tbody>
</table>`;
const S41_FB = `<p>נחסר את הערך הקטן מהערך הגדול<br>ונקבל שטווח הנתונים הוא 2.1 שניות.<br>${ltr('16.3 - 14.2 = 2.1')}</p>`;
const S43_FB = `<p>טווח הנתונים לא ישתנה, מכיוון שהתוצאה החדשה של<br>ליאור (14.9) עדיין נמצאת בין התוצאה המהירה ביותר<br>(14.2) לתוצאה האיטית ביותר (16.3).</p>`;
const S44_FB = `<p>לפני שיואל הצטרף, הערך הקטן ביותר היה 14.2 והגדול<br>ביותר 16.3.<br>כדי שהטווח יגדל, התוצאה של יואל חייבת להפוך לאחד<br>מערכי הקצה החדשים -<br>כלומר להיות קטנה מ-14.2 או גדולה מ-16.3.</p>`;
const S45_FB = `<p>הטווח מחושב באמצעות ההפרש בין הערך הגדול ביותר<br>לערך הקטן ביותר בקבוצת הנתונים.<br>לכן, שינוי של הערך הגדול ביותר עשוי לשנות את הטווח,<br>אך שינוי של ערך שאינו בקצה הקבוצה לא ישנה אותו.</p>`;


/* ═══ component 07 · הערכה ב (peak question, NO stepper) · deck slides 59-66 (screens 47-53) ═══ */
/* the deck's yellow marker on a changed value (notes "המספר שהשתנה מודגש במרקר") */
const mark = v => `<span class="ct7-mark">${v}</span>`;
const S49_FB = `<p>הערך המקסימלי הוא 70 והערך המינימלי הוא 25.<br>ההפרש הוא ${ltr('70 - 25 = 45')}</p>`;
/* deck 62 / 63 type the equation visual-RTL ("30 דקות = 25 - 55"); built in reading order, LTR isolate */
const S50_FB = `<p>תיקון המספר 70 ל-55, הופך את הערך<br>המקסימלי ל-<strong>55</strong>. הערך המינימלי נשאר <strong>25</strong>.</p><p class="rv2-gap">נחשב את הטווח החדש:<br>${ltr('55 - 25 = 30')} דקות</p>`;
const S51_FB = `<p>הטווח תלוי אך ורק בערך המקסימלי ובערך<br>המינימלי בקבוצה. מכיוון שערכים אלו לא<br>השתנו הטווח נשאר 30 דקות:<br>${ltr('55 - 25 = 30')}</p>`;
const S52_FB = `<p>הטווח מחושב מתוך שני ערכים בלבד (המינימום<br>והמקסימום).<br>לכן, טווח גדול מראה שהפער בין הקצוות גדול, אך<br>אינו מראה היכן נמצאים שאר הנתונים בקבוצה.<br>לכן לא ניתן להסיק ממנו על מיקום רוב הנתונים.</p>`;
/* deck 64: the two stations, each a charger photo (deck stand-in, Adobe Stock comp) over its range - as drawn: 10 min
   LEFT, 60 min RIGHT, no א' / ב' labels (OPEN-QUESTIONS comp 07) */
/* Elad 17.11 (dslide 52): each station's text ABOVE its picture */
const ct7Station = (line1, line2) => `<figure class="ct7-station"><figcaption>${line1}<br>${line2}</figcaption><img src="../unit-assets/img/ev-charger.jpg" alt="עמדת טעינה לרכב חשמלי" data-no-zoom></figure>`;

const QUESTIONS = [
  /* ═══ screen 19 · deck slide 26 · ValueInputQuestion · q 1 of 4 ═══
     Keys 620 / 25 / 595 (notes). Hint after the first error; attempts not stated -> 2. */
  {
    screen: 19,
    step: { group: 'c02', index: 1, total: 4 },
    type: 'value-input',
    stem: `<div class="rv2-stem-wide rv2-stem-side ct2-stem-table"><p>הטבלה מציגה את כמות המשקעים השנתית שנמדדה בחמש ערים שונות במהלך שנת 2025.</p><p class="rv2-gap"><strong>השלימו:</strong></p></div>`,
    sentence: ['הערך המקסימלי הוא ', ' מ"מ.<br>הערך המינימלי הוא ', ' מ"מ.<br>וטווח המשקעים הוא ', ' מ"מ.'],
    inputLabels: ['הערך המקסימלי', 'הערך המינימלי', 'טווח המשקעים'],
    content: S19_TABLE,
    correctInputs: ['620', '25', '595'],
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>אילו ערכים יש לקחת בחשבון בחישוב טווח נתונים?</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S19_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S19_FB },
    },
  },

  /* ═══ screen 20 · deck slide 27 · SingleChoiceQuestion · q 2 of 4, part א ═══
     Key = option 3 (green radio + pill, feedback 100 - 60 = 40). Hint after the first error -> 2 attempts. */
  {
    screen: 20,
    step: { group: 'c02', index: 2, total: 4 },
    type: 'single',
    stem: `${S20_DATA}<p class="rv2-gap"><strong>א. חשבו את טווח הציונים בכל כיתה וקבעו:</strong></p>`,
    /* Elad 17.11 (dslide 20): the photo LEFT, bigger, no zoom - the column's full width (480), its bottom above the
       final feedback panel */
    content: `<img class="rv2-photo ct2-photo-left" data-no-zoom src="../unit-assets/img/class-exam-prep.jpg" alt="תלמידים יושבים ליד שולחנות בכיתה ומתכוננים למבחן">`,
    options: [
      { id: 'a', html: 'הטווח בכיתה א׳ גדול מהטווח בכיתה ב׳' },
      { id: 'b', html: 'הטווח בכיתה ב׳ גדול מהטווח בכיתה א׳' },
      { id: 'c', html: 'הטווח בשתי הכיתות שווה ל-40' },
      { id: 'd', html: 'הטווח בשתי הכיתות שווה ל-20' },
    ],
    correct: 'c',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>האם הטווח מתחשב במה שקורה במרכז הקבוצה או רק בקצוות?</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S20_FB },
      wrong:   { title: 'זו טעות, ממנה אפשר ללמוד ולהשתפר.' + FB_SHOWN, body: S20_FB },
    },
  },

  /* ═══ screen 21 · deck slide 28 · TextOnlyDragAndDropQuestion · q 2 of 4, part ב ═══
     One zone, three cards (bank order as drawn: right זהים, left שונים, below the two-line card). Key שונים.
     "ללא רמז"; attempts not stated -> 2. */
  {
    screen: 21,
    step: { group: 'c02', index: 2, total: 4 },
    type: 'dnd',
    stem: `${S20_DATA}<p class="rv2-gap"><strong>ב. השלימו את המשפט:</strong></p>`,
    tokens: [
      '<span>הציונים בשתי הכיתות זהים</span>',
      '<span>הציונים בשתי הכיתות שונים</span>',
      '<span>הציון הגבוה ביותר בכיתה א׳<br>גדול מהציון הגבוה ביותר בכיתה ב׳</span>',
    ],
    layout: `<div class="ct2-dnd-line"><span class="ct2-dnd-text">לשתי הכיתות טווח שווה, אך:</span>{{0}}</div>`,
    zones: [{ correct: 1 }],
    wrapClass: 'ct2-dnd',
    maxAttempts: 2,
    hintPolicy: 'none',
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S21_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S21_FB },
    },
  },

  /* ═══ screen 22 · deck slide 29 · TrueFalseQuestion-ShortSentences · q 2 of 4, part ג ═══
     Keys (the 00FF00 pill per row) לא נכון / לא נכון / נכון. Hint from the start; ONE attempt.
     Rows = read-visual-rep-02 dslide 33 (rv2-stmt-noletter rv2-tf), as on screen 17. */
  {
    screen: 22,
    step: { group: 'c02', index: 2, total: 4 },
    type: 'statement',
    listClass: 'rv2-stmt-noletter rv2-tf',
    stem: `${S20_DATA}<p class="rv2-gap"><strong>ג. סמנו נכון או לא נכון.</strong></p>`,
    statements: [
      { text: 'אם לשתי קבוצות נתונים יש טווח שווה,<br>כל הערכים בהן חייבים להיות שווים.', correct: 'false' },
      { text: 'הטווח נקבע לפי כל הערכים בקבוצה.', correct: 'false' },
      { text: 'הטווח נקבע רק לפי הערך הגדול ביותר והערך הקטן<br>ביותר בקבוצה.', correct: 'true' },
    ],
    maxAttempts: 1,
    hintPolicy: 'immediate',
    hint: { body: `<p>חשבו אילו שני ערכים דרושים כדי לחשב את הטווח.</p>` },
    fb: {
      correct: { title: 'נכון!', body: S22_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S22_FB },
    },
  },

  /* ═══ screen 23 · deck slide 30 · free screen: number-line applet beside a SingleChoiceQuestion · q 3 of 4 ═══
     Applet = unit-assets/applets/range-number-line.html (built live from the notes; the png is only a mock).
     Key = option 2 (green radio + pill). Hint after the first error -> 2 attempts. Not gated on dragging
     (the notes do not ask; OPEN-QUESTIONS). */
  {
    screen: 23,
    step: { group: 'c02', index: 3, total: 4 },
    type: 'single',
    stem: `<p>ביישומון מוצגות נקודות על ציר המספרים.<br>טווח הנקודות הוא 15, בין 5 ל-20.<br>גררו את הנקודה שבאמצע ובדקו מה קורה לטווח הנתונים.</p><p class="rv2-gap"><strong>מה גיליתם על טווח הנתונים?</strong></p>`,
    content: appletEmbed('../unit-assets/applets/range-number-line.html', 'יישומון: נקודות על ציר המספרים וטווח הנתונים',
      { w: 560, h: 280, boxW: 489, boxH: 300 }),
    options: [
      { id: 'a', html: 'הטווח משתנה בכל פעם שמזיזים את הנקודה' },
      { id: 'b', html: 'רק שינוי בערכי הקצה משנה את הטווח' },
      { id: 'c', html: 'הטווח משתנה רק כאשר מזיזים נקודה אמצעית' },
      { id: 'd', html: 'מספר הנקודות הוא שקובע את הטווח' },
    ],
    correct: 'b',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>בדקו אם הערך הגדול ביותר או הקטן ביותר השתנו.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S23_FB },
      wrong:   { title: 'זו טעות, אל דאגה, הבנה נבנית בהדרגה.' + FB_SHOWN, body: S23_FB },
    },
  },

  /* ═══ screen 24 · deck slide 31 · ValueInputQuestion · q 4 of 4, part א ═══ Key 20 (205 - 185). */
  {
    screen: 24,
    step: { group: 'c02', index: 4, total: 4 },
    type: 'value-input',
    stem: `<p>לפניכם הגבהים של החמישייה הפותחת בנבחרת כדורסל.</p><p class="rv2-gap"><strong>א. מהו טווח הגבהים?</strong></p>`,
    sentence: ['', ' ס"מ'],
    inputLabels: ['טווח הגבהים בס"מ'],
    content: ct2PlayersBig('players-five.jpg', 'חמישה שחקני כדורסל בגופיות נבחרת ישראל, ומעל כל אחד גובהו: 185, 190, 192, 195 ו-205 ס"מ',
      [[185, 13.7, 15.1], [190, 29.2, 12.0], [192, 45.8, 11.2], [195, 62.5, 10.6], [205, 81.1, 4.7]]),
    correctInputs: ['20'],
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>אילו ערכים משפיעים על חישוב הטווח?</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S24_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S24_FB },
    },
  },

  /* ═══ screen 25 · deck slide 32 · SingleChoiceQuestion · q 4 of 4, part ב ═══ Key = option 3 (range stays 20). */
  {
    screen: 25,
    step: { group: 'c02', index: 4, total: 4 },
    type: 'single',
    stem: `<p>מצאנו שטווח הגבהים הוא 20 ס"מ.<br>לנבחרת הצטרף שחקן שגובהו 191 ס"מ.</p><p class="rv2-gap"><strong>ב. מה יקרה לטווח החדש?</strong></p>`,
    content: ct2PlayersBig('players-six.jpg', 'שישה שחקני כדורסל בגופיות נבחרת ישראל, ומעל כל אחד גובהו: 185, 190, 192, 195, 191 ו-205 ס"מ',
      [[185, 12.3, 18.3], [190, 25.3, 16.1], [192, 39.3, 15.2], [195, 54.7, 15.6], [191, 69.8, 16.4], [205, 84.2, 11.3]]),
    options: [
      { id: 'a', html: 'הטווח יגדל' },
      { id: 'b', html: 'הטווח יקטן' },
      { id: 'c', html: 'הטווח יישאר 20 ס"מ' },
      { id: 'd', html: 'לא ניתן לדעת בלי ממוצע' },
    ],
    correct: 'c',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>בדקו אם השתנה הערך הגדול ביותר או הערך הקטן ביותר.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S25_FB },
      wrong:   { title: 'זו טעות, כל טעות היא צעד קדימה בדרך.' + FB_SHOWN, body: S25_FB },
    },
  },
  /* ═══ screen 27 · deck slide 35 · ValueInputQuestion · q 1 of 3 ═══ Key 7 (5 - (-2)). Hint from the start. The ° sits
     to the RIGHT of the box (the "20°" degree rule). */
  {
    screen: 27,
    step: { group: 'c03', index: 1, total: 3 },
    type: 'value-input',
    stem: `<p>במהלך שבוע נמדדו בחרמון הטמפרטורות: ${ltr('-2')}, 0, 1, 4, 5 (במעלות צלזיוס):</p><p class="rv2-gap"><strong>מהו טווח הטמפרטורות שנמדדו?</strong></p>`,
    sentence: ['<span class="ct3-deg">°</span>', ''],
    inputLabels: ['טווח הטמפרטורות במעלות'],
    content: ct2Photo('hermon-snow.jpg', 543, 'הר החרמון מכוסה שלג תחת שמיים כחולים'),
    correctInputs: ['7'],
    maxAttempts: 2,
    hintPolicy: 'immediate',
    hint: { body: `<p>זכרו: טווח הוא המרחק בין ערכי הקצה.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S27_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S27_FB },
    },
  },

  /* ═══ screen 28 · deck slide 36 · SingleChoiceQuestion · q 2 of 3 ═══ Key "0". Hint from the start; no picture. */
  {
    screen: 28,
    step: { group: 'c03', index: 2, total: 3 },
    type: 'single',
    stem: `<p>במועד ב' נבחנו חמישה תלמידים וכולם קיבלו בדיוק את אותו הציון: 90.</p><p class="rv2-gap"><strong>מהו טווח הנתונים?</strong></p>`,
    options: [
      { id: 'a', html: '10' },
      { id: 'b', html: '0' },
      { id: 'c', html: '5' },
      { id: 'd', html: 'לא ניתן לחשב' },
    ],
    correct: 'b',
    maxAttempts: 2,
    hintPolicy: 'immediate',
    hint: { body: `<p>מה קורה כשמחסירים מספר מעצמו?</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S28_FB },
      wrong:   { title: 'זו טעות, לא נורא, כל ניסיון מקרב אתכם להבנה.' + FB_SHOWN, body: S28_FB },
    },
  },

  /* ═══ screen 29 · deck slide 37 · PointSelectionHotspot · q 3 of 3 ═══ Two picks (maxPicks 2): the dots over 1 and 9.
     Hint from the start. */
  {
    screen: 29,
    step: { group: 'c03', index: 3, total: 3 },
    type: 'multi',
    stem: `<div class="rv2-stem-wide rv2-stem-stack"><p>לפניכם דיאגרמת נקודות המציגה את כמות הספרים שקראו תלמידים בחודש האחרון.</p><p class="rv2-gap"><strong>לחצו על שתי הנקודות</strong> על גבי הגרף, שקובעות ומכריעות את ערכו של הטווח בקבוצה זו.</p></div>`,
    content: S29_PLOT,
    options: [],
    correctSet: ['d1', 'd9'],
    maxPicks: 2,
    maxAttempts: 2,
    hintPolicy: 'immediate',
    hint: { body: `<p>חשבו אילו נקודות בגרף משפיעות על ערך הטווח,<br>ובדקו מה אפשר ללמוד מהן על הקבוצה.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S29_FB },
      wrong:   { title: 'זו טעות, אל דאגה, הבנה נבנית בהדרגה.' + FB_SHOWN, body: S29_FB },
    },
  },

  /* ═══ screen 31 · deck slide 39 · SingleChoiceQuestion · q 1 of 2 ═══ Key = option 2. Hint after the first error. */
  {
    screen: 31,
    step: { group: 'c03b', index: 1, total: 2 },
    type: 'single',
    stem: `<p>במפעל יש 9 עובדים המשתכרים ${ltr('10,000-14,000')} ₪. המנכ"ל משתכר 25,000 ₪.</p><p class="rv2-gap"><strong>האם הטווח משקף היטב את הפער בין המשכורות<br>של רוב העובדים?</strong></p>`,
    content: ct2Photo('factory-workers.jpg', 484, 'עובדים במפעל ליד קו ייצור'),
    options: [
      { id: 'a', html: 'כן, הטווח משקף את הפערים בשכר בין העובדים' },
      { id: 'b', html: 'לא, ערך הקצה של המנכ"ל מטה את הטווח' },
      { id: 'c', html: 'כן, אם הממוצע שווה לשכר המנכ"ל' },
      { id: 'd', html: 'לא ניתן לדעת' },
    ],
    correct: 'b',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>השוו את טווח תשעת העובדים לטווח הכולל את המנכ"ל.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S31_FB },
      wrong:   { title: 'זו טעות, לא נורא, כל ניסיון מקרב אתכם להבנה.' + FB_SHOWN, body: S31_FB },
    },
  },

  /* ═══ screen 32 · deck slide 40 · ValueInputQuestion · q 2 of 2 ═══ Key 50 (x - 15 = 35). Hint after the first error. */
  {
    screen: 32,
    step: { group: 'c03b', index: 2, total: 2 },
    type: 'value-input',
    stem: `<p>נתונה קבוצת המספרים: ${ltr('{15, 23, 42, 19}')}.<br>מוסיפים לקבוצה מספר נוסף (<i>x</i>), שהוא המספר הגדול ביותר בקבוצה.<br>לאחר הוספתו, טווח הנתונים הוא 35.</p><p class="rv2-gap"><strong>מהו <i>x</i>?</strong></p>`,
    sentence: ['', ''],
    inputLabels: ['הערך של x'],
    correctInputs: ['50'],
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>מהו הערך הקטן ביותר בקבוצה?<br>זכרו: טווח = הערך הגדול ביותר פחות הערך הקטן ביותר.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S32_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S32_FB },
    },
  },
  /* ═══ screen 37 · deck slide 47 · SingleChoiceQuestion · q 1 of 2 ═══ Key = option 3 (green line + filled radio = the
     feedback). Hint after the first error -> 2 attempts. The cards photo at the deck's size on the left. */
  {
    screen: 37,
    step: { group: 'c05', index: 1, total: 2 },
    type: 'single',
    stem: `<p>נתונה קבוצת הנתונים ${ltr('{2, 5, 9}')}.<br>מוסיפים לקבוצה עותק נוסף של כל אחד מהנתונים,<br>כך שמתקבלת הקבוצה ${ltr('{2, 2, 5, 5, 9, 9}')}.</p><p class="rv2-gap"><strong>מה יקרה לטווח?</strong></p>`,
    content: ct2Photo('cards-sets.jpg', 560, 'שתי ידיים מחזיקות קלפים: ביד אחת הקלפים 2, 5, 9 וביד השנייה 2, 2, 5, 5, 9, 9', true),   /* Elad 17.11: bigger + zoom */
    options: [
      { id: 'a', html: 'הטווח יוכפל' },
      { id: 'b', html: 'הטווח יקטן' },
      { id: 'c', html: 'הטווח יישאר אותו הדבר' },
      { id: 'd', html: 'לא ניתן לקבוע' },
    ],
    correct: 'c',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>האם ערכי הקצה השתנו?</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S37_FB },
      wrong:   { title: 'זו טעות, לא נורא, כל ניסיון מקרב אתכם להבנה.' + FB_SHOWN, body: S37_FB },
    },
  },

  /* ═══ screen 38 · deck slide 48 · SingleChoiceQuestion · q 2 of 2 ═══ Key = option 3 (green). NOTE: option 4 is also
     certainly right (min + 18 = the current max) - OPEN-QUESTIONS comp 05. Hint after the first error. */
  {
    screen: 38,
    step: { group: 'c05', index: 2, total: 2 },
    type: 'single',
    stem: `<p>בתחרות קפיצה לרוחק טווח התוצאות של המתחרים הוא 18 ס"מ.<br>מתחרה נוסף מצטרף לתחרות.</p><p class="rv2-gap"><strong>באיזה מקרה טווח התוצאות בוודאות לא ישתנה?</strong></p>`,
    options: [
      { id: 'a', html: 'התוצאה של המתחרה החדש גבוהה מהתוצאה הגבוהה ביותר' },
      { id: 'b', html: 'התוצאה של המתחרה החדש נמוכה מהתוצאה הנמוכה ביותר' },
      { id: 'c', html: 'התוצאה של המתחרה החדש נמצאת בין התוצאה הנמוכה ביותר לגבוהה ביותר' },
      { id: 'd', html: 'התוצאה של המתחרה החדש גבוהה ב-18 ס"מ מהתוצאה הנמוכה ביותר' },
    ],
    correct: 'c',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>מתי ערכי הקצה אינם משתנים?</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S38_FB },
      wrong:   { title: 'זו טעות, מצוין שניסיתם, עכשיו אפשר לדייק.' + FB_SHOWN, body: S38_FB },
    },
  },
  /* ═══ screen 41 · deck slide 52 · ValueInputQuestion · peak א ═══ Keys 16.3 / 14.2 / 2.1 (notes). "ללא רמז" - no hint
     button although the deck draws one (notes beat drawn chrome). No stepper (peak). Attempts not stated -> 2. */
  {
    screen: 41,
    type: 'value-input',
    stem: `<p>המאמן רוצה להבין עד כמה זמני הריצה של התלמידים שונים זה מזה.<br>לשם כך הוא נעזר בטווח הנתונים.</p><p class="rv2-gap"><strong>א. עזרו למאמן לחשב את טווח הנתונים:</strong></p>`,
    sentence: ['<strong>התוצאה הגבוהה ביותר</strong> ', ' <strong>שניות.</strong><br><strong>הנמוכה ביותר</strong> ', ' <strong>שניות.</strong><br><strong>וטווח הנתונים הוא</strong> ', ' <strong>שניות.</strong>'],
    inputLabels: ['התוצאה הגבוהה ביותר בשניות', 'התוצאה הנמוכה ביותר בשניות', 'טווח הנתונים בשניות'],
    content: ct6Table('15.1'),
    correctInputs: ['16.3', '14.2', '2.1'],
    maxAttempts: 2,
    hintPolicy: 'none',
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S41_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S41_FB },
    },
  },

  /* ═══ screen 43 · deck slide 54 · SingleChoiceQuestion · peak ב ═══ Key "לא ישתנה". Hint after the first error. */
  {
    screen: 43,
    type: 'single',
    stem: `<p>ליאור שיפר את תוצאתו ל-14.9 שניות.</p><p class="rv2-gap"><strong>ב. מה יקרה לטווח בעקבות התוצאה החדשה?</strong></p>`,
    content: ct6Table('14.9'),
    options: [
      { id: 'a', html: 'יגדל' },
      { id: 'b', html: 'יקטן' },
      { id: 'c', html: 'לא ישתנה' },
      { id: 'd', html: 'אי אפשר לדעת' },
    ],
    correct: 'c',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>הטווח נקבע לפי התוצאה הגבוהה והנמוכה ביותר.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S43_FB },
      wrong:   { title: 'זו טעות, אל דאגה, הבנה נבנית בהדרגה.' + FB_SHOWN, body: S43_FB },
    },
  },

  /* ═══ screen 44 · deck slide 55 · SingleChoiceQuestion · peak ג ═══ Key "רץ מעל 16.3 או מתחת ל-14.2". Table + יואל. */
  {
    screen: 44,
    type: 'single',
    stem: `<p>לנבחרת הצטרף תלמיד שישי - יואל, אך שכחתם לרשום את זמן הריצה שלו.<br>אתם רק זוכרים שהמאמן אמר שלאחר שהצטרף, טווח הזמנים גדל משמעותית.</p><p class="rv2-gap"><strong>ג. מה אפשר להסיק על זמן הריצה של התלמיד החדש?</strong></p>`,
    content: ct6Table('14.9', [6, 'יואל', '???']),
    options: [
      { id: 'a', html: 'רץ פחות מ-14.2' },
      { id: 'b', html: 'רץ בין 14.2 ל-16.3' },
      { id: 'c', html: 'רץ מעל 16.3 או מתחת ל-14.2' },
      { id: 'd', html: 'רץ בדיוק 14.2' },
    ],
    correct: 'c',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>כדי להגדיל את הטווח צריך לקבוע ערך קצה חדש.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S44_FB },
      wrong:   { title: 'טעית, וזה בסדר גמור, כך בדיוק לומדים.' + FB_SHOWN, body: S44_FB },
    },
  },

  /* ═══ screen 45 · deck slide 56 · TrueFalseQuestion-ShortSentences · peak ד ═══ Keys לא נכון / נכון / לא נכון (the
     00FF00 pills). Hint from the start; ONE attempt. Rows = rv2 dslide 33 (as screens 17 / 22). */
  {
    screen: 45,
    type: 'statement',
    listClass: 'rv2-stmt-noletter rv2-tf',
    stem: `<p><strong>ד. קבעו אם כל היגד נכון או לא נכון.</strong></p>`,
    statements: [
      { text: 'הטווח מחושב באמצעות כל הערכים בקבוצת הנתונים.', correct: 'false' },
      { text: 'שינוי הערך הגדול משנה את הטווח.', correct: 'true' },
      { text: 'שינוי ערך שאינו בקצה, תמיד משנה את הטווח.', correct: 'false' },
    ],
    maxAttempts: 1,
    hintPolicy: 'immediate',
    hint: { body: `<p>אילו ערכים משפיעים על חישוב טווח הנתונים?</p>` },
    fb: {
      correct: { title: 'נכון!', body: S45_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S45_FB },
    },
  },
  /* ═══ screen 49 · deck slide 61 · SingleChoiceQuestion · peak א ═══ Key 45 דקות (70 - 25). Hint after the first error.
     The chargers photo = the deck's Adobe Stock comp (2183290655, licence owed). */
  {
    screen: 49,
    type: 'single',
    stem: `<p>בשלב הראשון, 7 תלמידות ותלמידים בדקו את זמני<br>הטעינה בעמדות שונות בחניון.<br>להלן זמני הטעינה (בדקות) שרשמו:</p><p class="rv2-gap"><strong>25, 30, 35, 40, 45, 50, 70</strong></p><p class="rv2-gap"><strong>א. מהו <u>טווח</u> זמני הטעינה בקבוצת נתונים זו?</strong></p>`,
    content: ct2Photo('ev-chargers.jpg', 600,   /* Elad 17.11: bigger */
      'עמדות טעינה לרכבים חשמליים בחניון מקורה'),
    options: [
      { id: 'a', html: '70 דקות' },
      { id: 'b', html: '45 דקות' },
      { id: 'c', html: '25 דקות' },
      { id: 'd', html: '54 דקות' },
    ],
    correct: 'b',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>טווח הוא ההפרש בין הערך הגדול ביותר (מקסימום)<br>לערך הקטן ביותר (מינימום) ברשימה.<br>החסירו את הערך הקטן מהערך הגדול.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S49_FB },
      wrong:   { title: 'זו טעות, בואו נסביר:' + FB_SHOWN, body: S49_FB },
    },
  },

  /* ═══ screen 50 · deck slide 62 · SingleChoiceQuestion · peak ב ═══ Key "יקטן ל-30 דקות". 55 marked (yellow). */
  {
    screen: 50,
    type: 'single',
    stem: `<p>בבדיקה נוספת של הרישומים התברר שנפלה טעות:<br>זמן הטעינה של אחד הרכבים שנרשם כ-<strong>70 דקות</strong>, היה למעשה <strong>55 דקות</strong>:</p><p class="rv2-gap"><strong>25, 30, 35, 40, 45, 50, ${mark('55')}</strong></p><p class="rv2-gap"><strong>ב. כיצד תיקון הטעות משפיע על טווח זמני הטעינה שנרשמו?</strong></p>`,
    options: [
      { id: 'a', html: 'הטווח לא ישתנה כלל, כי שאר הרכבים לא השתנו' },
      { id: 'b', html: 'הטווח החדש יקטן ל-25 דקות' },
      { id: 'c', html: 'הטווח החדש יקטן ל-30 דקות' },
    ],
    correct: 'c',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>מצאו מהו הערך הגדול ביותר ברשימה החדשה, מהו הערך הקטן ביותר,<br>וחשבו את ההפרש ביניהם.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S50_FB },
      wrong:   { title: 'טעית. לא נורא. הנה ההסבר:' + FB_SHOWN, body: S50_FB },
    },
  },

  /* ═══ screen 51 · deck slide 63 · SingleChoiceQuestion · peak ג ═══ Key = option 3. The two changed 40s marked; the
     deck's "35 ,40" typo fixed. */
  {
    screen: 51,
    type: 'single',
    stem: `<p>בהמשך לבדיקת הרישומים (מסעיף ב'), התברר שנפלו טעויות נוספות:<br>זמן הטעינה שנרשם כ-30 דקות וזמן הטעינה שנרשם כ-50 דקות היו למעשה 40 דקות שניהם:</p><p class="rv2-gap"><strong>25, 35, ${mark('40')}, 40, ${mark('40')}, 45, 55</strong></p><p class="rv2-gap"><strong>ג. האם בעקבות תיקון טעויות אלו טווח זמני הטעינה השתנה<br>(בהשוואה לטווח המתוקן מסעיף ב')?</strong></p>`,
    options: [
      { id: 'a', html: 'כן, הטווח יגדל מכיוון שיש כעת יותר רכבים שטוענים במשך 40 דקות' },
      { id: 'b', html: 'כן, הטווח יקטן מכיוון שהנתונים הפכו לצפופים יותר סביב 40' },
      { id: 'c', html: 'לא, מכיוון שערך המינימום וערך המקסימום נשארו ללא שינוי' },
      { id: 'd', html: 'לא, הטווח לא השתנה מכיוון שמספר הרכבים שנבדקו נשאר 7' },
    ],
    correct: 'c',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>בדקו את ערכי הקצוות בלבד - אין צורך לחשב מחדש את הנתונים הפנימיים.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S51_FB },
      wrong:   { title: 'זו טעות.' + FB_SHOWN, body: S51_FB },
    },
  },

  /* ═══ screen 52 · deck slides 64 + 65 · ONE scroll screen (both notes "גלילה") · peak ד ═══ 64 = the stem and the two
     stations, 65 = Dvir's claim, the question and the options. Key = option 1. Hint after the first error. */
  {
    screen: 52,
    type: 'single',
    scrollMain: true,
    stem: `<p>דביר ורעות, שלומדים גם הם בכיתה, השוו בין זמני הטעינה (בדקות) בעמדה א' ועמדה ב':<br>בשתי העמדות <strong>ממוצע</strong> זמן הטעינה היה זהה (40 דקות), אך התקבלו הטווחים הבאים:</p>
      <div class="ct7-stations">${ct7Station('טווח שווה ל-60 דקות', '(זמני הטעינה היו בין 10 ל-70 דקות)')}${ct7Station('טווח שווה ל-10 דקות', '(זמני הטעינה בין 35 ל-45 דקות)')}</div>
      <p class="rv2-gap">דביר טען:<br>"בעמדה ב' רוב זמני הטעינה רחוקים מהממוצע, מכיוון שהטווח בעמדה זו גדול יותר".</p><p class="rv2-gap"><strong>ד. האם הנתונים מספיקים כדי לקבוע שטענתו נכונה?</strong></p>`,
    options: [
      { id: 'a', html: 'לא, מכיוון שהטווח מבוסס רק על ערכי הקצה ואינו מעיד היכן נמצאים שאר הנתונים' },
      { id: 'b', html: 'לא, מכיוון שלא ניתן להשוות בין טווחים כאשר ממוצע שתי הקבוצות שווה' },
      { id: 'c', html: 'כן, טענתו נכונה כי טווח גדול מוכיח שרוב הנתונים רחוקים מהממוצע' },
      { id: 'd', html: "כן, טענתו נכונה כי בעמדה א' הטווח קטן ולכן הנתונים קרובים לממוצע" },
    ],
    correct: 'a',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>התמקדו בהגדרת המדד:<br>הטווח מחושב רק לפי שני הערכים הקיצוניים ביותר<br>(המינימום והמקסימום).</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'נכון!', body: S52_FB },
      wrong:   { title: 'זו טעות.' + FB_SHOWN, body: S52_FB },
    },
  },
];
