# Unit: methodica-ar-math-func-algebric-03 (Arabic twin)

Arabic twin of `methodica-math-func-algebric-03` (720 math, goal 22.3). Same code, behaviour, 60 screens (0-59) and seven
components as Hebrew. Everything a learner sees is Arabic.
Ranges: 01 = 0-23, 02 = 24-31, 03 = 32-39, 04 = 40-42, 05 = 43-51, 06 = 52-56, 07 = 57-59.

## Source and ported commits

- Translated from the Hebrew of early December 2026 (`ba87815`). The Hebrew up to `b2f8943` was merged in by a three-way
  merge (29.12.2026): optimization, reporting, issue report, resume, tests, the ended-button and 03-score fixes.
- Metadata: `docs-and-tools/METADATA-REVIEW.md`.

## Identity

| What | Value |
|---|---|
| `XAPI_ID_PREFIX` | `https://lomdot.education.gov.il/metodica/720/ar/math/func-algebric/03/` |
| `XAPI_UNIT_ID`, slug | `methodica-ar-math-func-algebric-03` (+ `-0N` per component) |
| Storage keys | `methodica_ar_math_func_algebric_03_…`, `ar_funcalgebric03_selectedCharacter`, `ar-fa3-vid-done` |
| Server folder | `720/ar/math/func-algebric/03/` |
| Shared library | unchanged: `720active/common/xapi-720-l.js` |
| Kata | drafts **inside the Hebrew unit** `methodica-math-func-algebric-03`; never published from here |

## Pass lines (as Hebrew)

01 none. 02: 4 of 5. 03: 3 of the first 4, else the component ends at S36. 04: no score. 05: 3 of 4. 06, 07: 3 of 4 parts.

## Different from Hebrew on purpose

- Text font Calibri / Carlito / Arial.
- Typed Arabic-Indic and Persian digits become 0-9: `quizInputChange` (S45, S58) and the interest applet.
- `20-xapi.js` strips invisible direction marks from answers.
- The issue form shows Arabic and sends the shared form's Hebrew value, kept as `\u` escapes.
- `XAPI_METADATA_FILE` carries the pages' `?v=`. The hangman has an Arabic keyboard and phrase.

## Rules

- **Arabic text, Hebrew code.** Hebrew that code needs is a `\u` escape; `_test/verify-arabic.js` enforces it (not inside pictures).
- **Kata:** `send-metadata.ps1` creates drafts and never writes the unit; `-Publish` throws. Never add Arab sectors.
  Key only through `KATA_API_KEY`. Read back with `retrieve-metadata.ps1 -UnitKey methodica-math-func-algebric-03`.
- **Cache:** one `?v=` on every tag and on `XAPI_METADATA_FILE`; move all together. After the first upload a changed
  picture, clip or sound gets a new name.
- **Suites:** `COMPS=01` (verify-arabic, walk-media), `verify-report.js 01`, `SHARD=0/6` (mutations, one repo copy per shard).
- **Arabic records:** `KATA-REGISTRATION-AR.md`, `LIVE-VERIFICATION-2026-12-30.md`; live rounds: `_test/kata-rounds/`
  (a re-run needs a new day, see `make-rounds.js`).
- `KATA-REGISTRATION.md`, `LIVE-VERIFICATION-2026-12-13.md`, `REPORTING-RESUME.md`, `OPTIMIZATION-*.md`, `reencode-*` are the
  Hebrew unit's records, kept for the design notes.

## Producer notes (Elad)

- **Deck:** `spec/deck.pptx` (90 slides; 12-13 HIDDEN) — kept outside this repo. Screen map: `KICKOFF.md` (60 screens,
  0-59), build cards `docs/forensics/` — producer side, not in this repo.
- **Engine (math-from-math):** central-tendency-01's math engine (rv2 quiz-engine / motion / report-modal + intro-func-03
  engine.js). `math.css` = central-tendency's math.css up to its own unit block, then lifted blocks (rv1 flip, if03 guided,
  if03 imgq, 17.11 chrome), then this unit's `fa3` block at the END. Function prefix for unit code: `fa3`.
- **Companion:** ONE purple monster (`unit-assets/img/purple-standing.png`, clips in `unit-assets/video/`). No selection screen.
- **Applets (ours):** `unit-assets/applets/rental-station.html` (comp 01), `hangman.html` (02), `interest.html` (05).
- Components / screens: 01 = 0-23, 02 = 24-31, 03 = 32-39, 04 = 40-42, 05 = 43-51, 06 = 52-56, 07 = 57-59.
- `?screen=N` opens a component on screen N (QA convenience).
- Bump the `?v=` tag on every change — one value, identical in all 7 pages (§3.4).
