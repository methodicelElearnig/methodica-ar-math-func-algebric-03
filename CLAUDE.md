# Unit: methodica-math-func-algebric-03 (יעד 22.3 פונקציה בייצוג אלגברי - משתנה תלוי / בלתי-תלוי)

MATH, Hebrew RTL, client `-main` shape: `methodica-math-func-algebric-03-0N/` (index.html + script.js = PART_CONFIG only),
shared `unit-js/`, `unit-css/math.css`, `unit-assets/`. Root `index.html` redirects to component 01 (repo only, never deployed).
Spelling: **algebric** everywhere (folders, slugs, ids, Kata keys, CDN path). The producer build said "agebric";
renamed 13.12.26 (`git grep -i agebric` must stay 0).

## Platform rollout (reporting, issue report, resume) — from 13.12.26

- **Plan:** `C:\Users\Vadim\.claude\plans\i-added-metadata-files-reactive-peacock.md` (phases 0-8), approved 13.12.26.
- **Method:** `../../../Documentation/reporting-and-resume/ADDING-REPORTING-AND-RESUME.md` ("§") +
  `BOOT-AND-RESUME-HARDENING-2026-11-03.md` ("H"). Library `xapi-720-l.js`.
- **Donors (read-only, copy FROM, never change):** `methodica-science-materials-climate-02` (main: shared layer,
  `docs-and-tools/*`, `_test/*`), `methodica-math-intro-func-03` (math question types).
- **Metadata:** `metadata/` (8 files, supplied 13.12.26). Ids `https://lomdot.education.gov.il/metodica/720active/math/func-algebric/03/<slug>/`,
  unit id = bare slug `methodica-math-func-algebric-03`. After Kata registration Kata is the source of truth: read Kata
  back and diff before every package; never push metadata from files as a side effect of a code change.
- **CDN:** `gs://dgt-gcp-moe-metodica/720/math/func-algebric/03/`. The old path `…/func-agebric/03/` held a foreign
  "אחוזים 01" build (295 objects), deleted 13.12 on Vadim's word by the func-algebric-02 session
  (record: `../methodica-math-func-algebric-02/deployments/2026-12-13/DEPLOY.md`); only an empty `func-agebric/` marker remains.
- **Waits for Vadim's word:** Kata writes (drafts, PATCH, publish), CDN upload/delete, pass gates, other repos.
  Phase branches `vadimr/<phase>` → PR into `main`; merged by us when conflict-free, branch deleted after.
- **State (13.12.2026):** rename, optimization, catalogue map + approved gates, reporting, issue report and resume
  merged to `main`; registered in Kata as **drafts** (no drift; `docs-and-tools/KATA-REGISTRATION.md`); test suites
  green (`_test/README.md`, mutations 34/34). **Package** `../../deployments/2026-12-13` (102 files, 9,714,064 bytes,
  from `96abc70`, verify-package PASS, `DEPLOY.md`) — **LIVE on the CDN since 13.12.2026** (MD5 102/102, CDN sizes
  102/102, all 7 pages boot). After this deployment a changed image or clip needs a NEW FILE NAME. Live Kata rounds 13.12
  (`docs-and-tools/LIVE-VERIFICATION-2026-12-13.md`): 17/17 component results right, 80/80 responses = Kata; one defect
  (scroll re-opened S31's ended button) fixed in PR #10 and **live since 13.12** (package `../../deployments/2026-12-13b`,
  `?v=2026121305`, MD5 102/102; the 02 rounds re-run: 3/3). The live package is now `2026-12-13b`.
  **Published in Kata 13.12.2026** (7 of 7, no drift; reversible — unpublish in Kata's UI or `POST …/components/{key}/unpublish`).
  05-002 q1 key PATCHed to `["0.2"]` in Kata 13.12 (MOE checker critical 0; `metadata/` synced). The decimal comma there
  (`0,2` graded wrong, sent as `2`) is left as is (Vadim, 13.12.2026). The CDN `metadata/…-05.json`
  was uploaded 13.12: CDN = Kata = repo. Open: one real issue report from a live page (Vadim).
  Build with `docs-and-tools/build-package.ps1 -RepoRoot <fresh clone>`; check with `verify-package.ps1 -PackageDir`. Records: `docs-and-tools/REPORTING-RESUME.md`, `CATALOGUE-MAP.md`,
  `OPTIMIZATION-REPORT.md`. Local pass: `?slxapi=1&registration=X&xapiLib=../_test/xapi-720-l.js` + `_test/smoke.js`.
- **No Arab sectors** — `targetSectors` stays as supplied.
- **Preview:** launch entry `func-algebric-03` (port 8807) serves `git-repo/`, so the unit sits on a subpath:
  `http://localhost:8807/methodica-math-func-algebric-03/`.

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

## Current release

- **Live package since 17.12.2026 (PR #20): `../../deployments/2026-12-17`** (`?v=2026121701`, MD5 102/102; live 03 rounds 4/4, right
  answers 22/22 = Kata). 03's score counts only its four required questions (the harder pair is reported, not scored).
  It replaced `2026-12-13b`; older "live package" notes in this file are history.
