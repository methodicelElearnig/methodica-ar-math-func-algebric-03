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
| Status | `send-metadata.ps1 -Status` | draft=7, published=0 |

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

- **Publish**: on Vadim's word, after the live rounds (`send-metadata.ps1 -Publish`; reversible — unpublish exists).
- No Arab sectors; no Arabic title (no Arabic twin).
- The content is not on the CDN yet; Kata's launch links serve 0 bytes until the upload.
