# Catalogue map — methodica-math-func-algebric-03

Screen ↔ item ↔ question, from `metadata/` (supplied 13.12.2026) and the code (`unit-js/questions.js`, the seven
pages). Ids: `https://lomdot.education.gov.il/metodica/720active/math/func-algebric/03/<component>/<item>/`.
27 items, 40 questions: 18 `choice`, 13 `matching`, 7 `performance`, 2 `numeric`. Every metadata question has exactly
one graded question in code; embedded questions (`embedIn`) carry pseudo screen numbers `<host>01…`.

Code types → metadata types: `single` → choice; `statement` (תלוי / בלתי תלוי rows) and `dnd` → matching;
`dropdown` → matching, choice or performance as the metadata says; `value-input` → numeric.

## 01 · בואו נלמד משהו חדש (S0–S23)

| Item | Screens | Question (code) | Metadata |
|---|---|---|---|
| 001 רחלי ועמדת האופניים | S0–S2 | S2 single | q1 choice |
| 002 מי תלוי במי? | S3 flip cards, S4 | — | — |
| 003 בחירת אופן הלימוד | S5 read / video | — (path choice: `selected`, §6.3a) | — |
| 004 סרטון | S6 YouTube (`played` / `paused`, §6.9) | — | — |
| 005 קריאה | S7–S9 | S7 dropdown; S9 dropdowns | q1 choice; q2 matching |
| 006 גרף | S10 | S10 four dropdowns on the graph | q1 performance |
| 007 נפתור יחד | S11–S20 (guided) | — report nothing | — |
| 008 שאלת חימום 1 | S21–S22 | S22 single (image options) | q1 choice |
| 009 שאלת חימום 2 | S23 | S23 single | q1 choice |

## 02 · זמן תרגול (S24–S31) — "נענה על 5 שאלות, צריך לענות נכון על 4 לפחות"

| Item | Screens | Questions (code) | Metadata |
|---|---|---|---|
| 001 הכלוב | S24, S25 (scroll) | 2501 dropdown, 2502 dropdown | q1 choice, q2 choice |
| 002 צפיות | S26 | statement | q1 matching |
| 003 איש תלוי | S27 (applet), S28 | S28 single | q1 choice |
| 004 פרדס | S29, S30 (tip) | S29 statement | q1 matching |
| 005 רכבת | S31 (scroll) | 3101 dnd, 3102 single | q1 matching, q2 choice |

## 03 · זמן תרגול 2 (S32–S39) — "4 שאלות … ענו נכון על 3 שאלות ומעלה כדי להתקדם"

| Item | Screens | Questions (code) | Metadata |
|---|---|---|---|
| 001 השכר של לאה | S32, S33 | single | q1 choice |
| 002 פיצות | S34 | single | q1 choice |
| 003 מכונית | S35 (scroll) | 3501 statement, 3502 dnd | q1 matching, q2 matching |
| 004 היקף המלבן | S36 | dropdown | q1 choice |
| 005 שטח מלבן | S37 ("יופי של עבודה! הנה עוד 2 תרגילים"), S38 (scroll) | 3801 single, 3802 statement | q1 choice, q2 matching |
| 006 ג'קוזי | S39 | two dropdowns | q1 performance |

## 04 · משימה מחוץ למחשב (S40–S42)

| Item | Screens | Questions | Metadata |
|---|---|---|---|
| 001 הליכה במסדרון | S40–S42 | — (class task) | — |

## 05 · בואו נאתגר את עצמנו (S43–S51) — "זמן ל-4 שאלות מתקדמות" (no bar on screen)

| Item | Screens | Questions (code) | Metadata |
|---|---|---|---|
| 001 מפת ישראל | S43, S44 (scroll) | 4401 statement, 4402 single | q1 matching, q2 choice |
| 002 פיקדון | S45 (applet fixed) | 4501 value-input, 4502 single, 4503 single | q1 numeric, q2 choice, q3 choice |
| 003 צלזיוס ופרנהייט | S46 (scroll) | 4602 single, 4603 dropdown | q1 choice, q2 performance |
| 004 משאית | S47, S48, S49, S50 (interim), S51 | dropdowns | q1–q3 matching, q4 performance |

## 06 · שאלת שיא (S52–S56) — "יש בה 4 סעיפים. עליכם להצליח ב-3 לפחות"

| Item | Screens | Questions (code) | Metadata |
|---|---|---|---|
| 001 רחלי חוזרת לעמדה | S52–S56 | S53 single, S54, S55, S56 dropdowns | q1 choice, q2 matching, q3 performance, q4 choice |

## 07 · שאלת שיא (S57–S59) — no bar on screen

| Item | Screens | Questions (code) | Metadata |
|---|---|---|---|
| 001 השייט של אוראל | S57–S59 (S58 scroll) | 5801 dropdown, 5802 value-input, 5803, 5804 dropdowns | q1 matching, q2 numeric, q3 performance, q4 performance |

06 and 07 are both `order: 6` (two peak questions), as supplied.

## Pass gates — APPROVED by Vadim 13.12.2026

Rule (guide §6.4): the number on screen, the gate in code and the denominator are written down together; below a
promised bar the component ends with `success:false` and navigates nowhere; with no bar on screen, the 60 % rule.
An item counts as right only when all its questions are right.

| Comp | Screen text | Gate | Score (scaled) | Below the gate |
|---|---|---|---|---|
| 01 | none (learning + two warm-ups) | none | right / 6 questions | — (always `success:true`) |
| 02 | "5 שאלות … 4 לפחות" | **≥ 4 of 5 items** | right items / 5 | completed `success:false` on leaving S31 |
| 03 | "4 שאלות … 3 ומעלה כדי להתקדם" | **≥ 3 of the first 4 items** (001–004) | right / these 4 (since 17.12.2026; was / 6) | ends on S36: S37–S39 not shown (`XAPI_STOP.at = 36`); 005–006 reported, not in the component result |
| 04 | class task | none | no score | — (`success:true`) |
| 05 | "4 שאלות מתקדמות", no bar | **≥ 3 of 4 items** (60 % rule) | right items / 4 | completed `success:false` on leaving S51 |
| 06 | "4 סעיפים … להצליח ב-3 לפחות" | **≥ 3 of 4 parts** | right parts / 4 | completed `success:false` on leaving S56 |
| 07 | no bar | **≥ 3 of 4 parts** (60 % rule; = 06's bar) | right parts / 4 | completed `success:false` on leaving S59 |

Open for the Kata registration (phase 2b): `correctXapiResponsesPattern` for all 40 questions, `uniqueKey`,
`hostedContentRef` (`…/720/math/func-algebric/03/<component>/index.html`), title `{he, ar}`. No Arab sectors.

## Kata state (read-only GET, 13.12.2026)

`content-units/methodica-math-func-algebric-03` and `…-agebric-03`: 404; components `-01` and `-07` in both
spellings: 404; control `methodica-math-intro-func-03`: 200. A clean registration — nothing to sync from Kata.
