# Reporting and resume — methodica-math-func-algebric-03 (13.12.2026)

Guide: `Documentation/reporting-and-resume/ADDING-REPORTING-AND-RESUME.md` (§) and `BOOT-AND-RESUME-HARDENING-2026-11-03.md`.
Maps and gates: `CATALOGUE-MAP.md`. Kata: `KATA-REGISTRATION.md`.

## Layer

| File | Source |
|---|---|
| `unit-js/10-identity.js`, `40-resume.js`, `50-loader.js`, `90-boot.js`, `report-modal.js` | methodica-science-materials-climate-02, ids and keys retargeted |
| `unit-js/20-xapi.js` | climate-02 + the learning-path helpers (`xapiPathSwitch`, `xapiSelectedLearningType`) from methodica-math-proportion-03 (§6.3a) |
| `unit-js/70-platform.js` | written for this unit on climate-02's: this engine is the older rv2 quiz-engine (native dropdowns, value-input, no Retry signature) |
| `quiz-engine.js` | three guarded hooks: `onQuizAnswered` (before any marking), `onQuizCommitted` (tail), `onQuizHint` |
| `engine.js` | `partExit`, the 03 stop, repaint → `xapiOnScreen` → save seams, `DEV_NAV`, `partBoot`; the media swap of phase 1 |

Load order in every page: 10, 20, 40, 50, `script.js`, motion, quiz-engine, questions, unit, report-modal, engine, 70, 90.
Library `xapi-720-l.js` (`RESUME_ENABLED = true`), preloaded from the head; boot cover with the 800 ms / 6 s net.

## Reporting

- 40 questions, all engine questions (8 scroll screens carry embedded ones, pseudo screens `<host>01…`). Answer shapes
  in catalogue order: single → choice index; statement → matching (row = source, pill label = target); dropdown →
  matching / performance / choice by the catalogue type; dnd → matching (zone = source, token text = target);
  value-input → numeric (normalised like the grading).
- 01: S5 `selected` (response = the path item's `mediaFormat`: video / text) on המשך and on every S6 / S8 switch; a
  switch closes nothing. S6 YouTube `played` / `paused` on item 004; the embed gets only `enablejsapi` and the page
  origin, never the launch URL (§6.9.1). Guided item 007 reports nothing but its own initialized / completed.
- Gates (Vadim 13.12): 02 ≥ 4/5 items; 03 ≥ 3 of items 001–004, stop on S36 (S37–S39 not shown), score over 6;
  05 ≥ 3/4 items; 06, 07 ≥ 3/4 parts; 01 success with score; 04 success, no score.
- Issue report: unit / component from `METADATA`, item and page from `SCREEN_TO_SUBCONTENT`.

## Resume

One v6 document per component. Payload: screen, `qResults`, every engine question's state, and `mc`:

| Key | Screens | What |
|---|---|---|
| `flip` | 01 S3 | cards turned (gate) |
| `path` | 01 S5–S11 | card picked, the way S11 was reached, S7's back target |
| `vid` | 01 S6 | clip ended (gate, §6.9.3) |
| `car` | 01 S8 | carousel page, furthest page seen (gate) |
| `guided` | 01 S12–S20 | each guided pick (marks + gate; `_guidedPaint`) |
| `hang` | 02 S27–S28 | game ended (gate), error count (S28 picture) |

Flushed at once when a gate is earned (flip, clip end, guided pick, game end). Not saved on purpose: card faces,
the hangman board, narration / YouTube positions, gestures, first-visit reveals. Scroll screens follow their
questions. On a platform launch the S6 "clip ended" comes from the document only — unit.js also keeps it in
`sessionStorage`, which a new launch in the same tab would inherit.

## Checked (13.12, Chrome, stand-in library `?slxapi=1&registration=X&xapiLib=../_test/xapi-720-l.js`)

- Every component answered right: 40/40 responses = Kata's patterns. Gates pass / fail at their edges; 03 stops.
- Path choice text → video → text: three `selected`, no item closed by a switch. YouTube with the real player.
- Reloads: screen, pending and finished answers, every `mc` gate; an ended component reloads ended, nothing re-sent.
- The stand-in keys its document by component, not by registration (Kata scopes by registration): call `__reset()`
  between test registrations.
