# Unit: methodica-math-func-agebric-03 (יעד 22.3 פונקציה בייצוג אלגברי - משתנה תלוי / בלתי-תלוי)

MATH, Hebrew RTL, client `-main` shape: `methodica-math-func-agebric-03-0N/` (index.html + script.js = PART_CONFIG only),
shared `unit-js/`, `unit-css/math.css`, `unit-assets/`. Root `index.html` redirects to component 01; `index_dev.html` = DEV bar.
The deck id is spelled "agebric" - kept verbatim for every folder / component id.

- **Deck:** `spec/deck.pptx` (90 slides; 12-13 HIDDEN). `spec/deck.pdf`: page = slide for 1-11, page = slide - 2 from 14 on.
- **Screen map:** `KICKOFF.md` (60 screens, 0-59). Build cards: `docs/forensics/slides-*.md`; popup line breaks:
  `docs/forensics/popup-lines-all.md` (one PowerPoint batch, done - never re-render per component). Open questions:
  `docs/OPEN-QUESTIONS-comp0N.md`.
- **Engine (math-from-math):** central-tendency-01's math engine (rv2 quiz-engine / motion / report-modal + intro-func-03
  engine.js). `math.css` = central-tendency's math.css up to its own unit block, then lifted blocks (rv1 flip, if03 guided,
  if03 imgq, 17.11 chrome), then this unit's `fa3` block at the END. Function prefix for unit code: `fa3`.
- **Companion:** ONE purple monster (`unit-assets/img/purple-standing.png`, clips in `unit-assets/video/`). No selection screen.
- **Applet:** `unit-assets/applets/rental-station.html` - ours, built from the slide-14 prompt.
- **Serve:** `python3 -m http.server 8804` from this folder. Gates: deck_coverage (with `.deckignore`), verify_build,
  check_structure, check_feedback, check_persistence, check_wide (unit ROOT url). The 40x40 X is the 17.11 standing rule
  (check_structure still expects 44).
- Bump the `?v=` tag on every change.
