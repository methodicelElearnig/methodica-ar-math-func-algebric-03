# Kata registration — 2026-12-13

The unit was new to Kata (neither `algebric` nor `agebric` existed); `metadata/` (supplied by the unit owner,
committed as supplied) was the source, unchanged. **From this send on, Kata is the source of truth**: before any
change that ends in a package, run `retrieve-metadata.ps1` and diff `metadata/` against `metadata-from/`.

| Step | Command | Result |
|---|---|---|
| Read-only check | GET content-units / components, both spellings; `send-metadata.ps1 -Preflight` | unit and 7 components 404 (absent=8, exists=0) |
| Dry run | `send-metadata.ps1 -DryRun` | created=35, updated=1, failed=0 |
| **Live send** (Vadim's OK, 13.12.2026) | `send-metadata.ps1` | **created=35** (1 unit, 7 components, 27 items, all HTTP 201), **updated=1** (03 `recommendedAfterFail` → 02, HTTP 200), failed=0 |
| Read back | `retrieve-metadata.ps1 -KeepRaw -FailOnDrift` | unit=1, components=7, items=27, warnings=0, no drift |
| Status | `send-metadata.ps1 -Status` | draft=7, published=0 at registration; **published=7 since 13.12.2026** (below) |
| **Publish** (Vadim's word, 13.12.2026, after the live rounds) | read back first (`-FailOnDrift`: no drift), `send-metadata.ps1 -Publish` | **published=7** (HTTP 200 each), read-back-not-published=0; `-Status`: draft=0, published=7; read back again: no drift |

The API key came from `$env:KATA_API_KEY` (set from `2026/Tools/full-kata-link/kata-api-key.txt`), never written
to the repo or a log.

## Kata vs `metadata/`

Same values everywhere, except fields Kata owns: `correctXapiResponsesPattern` / `xapiInteractionComponents` for
all **40** questions (in `_test/kata-patterns.json`, retrieved 13.12.2026 from the drafts — refresh after any
re-send), `createdAt` / `updatedAt`. Sent by the script, not in the files: unit `title` as `{ he }` (no Arabic
twin), component `hostedContentRef` = `https://lomdot.education.gov.il/metodica/720/math/func-algebric/03/<component>/index.html`.

## The page against Kata's patterns

The 40 patterns equal, character for character, the right-answer responses the page sent in the stand-in
library run of 13.12 (`_test/smoke.js` `__run` + `__compareMeta`, every component answered right).

| Type | Questions | Pattern form |
|---|---|---|
| choice (18) | e.g. 01-001, 02-001 q1 q2, 03-004 | the right option's text |
| matching (13) | e.g. 01-005 q2, 02-002, 05-004 q1–q3 | `source[.]target[,]…` in `correctAnswers` order |
| performance (7) | 01-006, 03-006, 05-003 q2, 05-004 q4, 06-001 q3, 07-001 q3 q4 | `stepId[.]response[,]…` in step order |
| numeric (2) | 05-002 q1 (`0.2`: Kata stores the metadata's `0.20` as `0.2` too), 07-001 q2 (`30`) | the value |

## Not done

- **Published 13.12.2026** on Vadim's word, after the live rounds (all 17 pass). **Reversible:** a component can be
  unpublished in Kata's UI or with `POST /api/v1/components/{key}/unpublish`; publishing is not one-way.
- No Arab sectors; no Arabic title (no Arabic twin).
- The content is not on the CDN yet; Kata's launch links serve 0 bytes until the upload.

## Change — 05-002 q1 key (13.12.2026, Vadim's word)

MOE's checker reported a critical: 05-002 q1 (numeric) `correctAnswers` `["0.2", "0.20"]` against Kata's
`correctXapiResponsesPattern` `["0.2", "0.2"]` (Kata normalises the number). One item PATCH
(`docs-and-tools/kata-patch-question.py`: a fresh GET of the item, only q1 changed, `{"questions": [...]}`):
`correctAnswers` = `["0.2"]`, HTTP 200. Read back: pattern `["0.2"]`, q2 / q3 unchanged, component status published →
published. `Check-Unit720.ps1` afterwards: **critical 0**, high 0, medium 0, low 1 (06 / 07 share a name). A full
read-back against `metadata/`: that key was the only difference; `metadata/` synced Kata → repo, `_test/kata-patterns.json`
updated. Log: `deployments/kata-patch-05-002-q1-20261213.log`.

The page is unchanged: `0.2`, `0.20`, `0.200`, `.2` are graded right and reported as `0.2` (= the pattern). The CDN's
`metadata/methodica-math-func-algebric-03-05.json` was uploaded the same day on Vadim's word (CDN = Kata = repo; record in
`deployments/2026-12-13b/DEPLOY.md`).
