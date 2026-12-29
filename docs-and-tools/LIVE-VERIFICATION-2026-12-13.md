# Live verification — 2026-12-13

The deployed unit (package `deployments/2026-12-13`, `?v=2026121304`, library `xapi-720-l.js`) played on **live Kata**
through fresh launch links, with the unit's live learner (`_test/live-drive.js`: the page's own controls only, every
real gate in the way) in headless Chrome (`_test/kata-probe.mjs`, materials-climate-02's runner). Guide §12, MOE
runbook §3–§4. The seven components were **drafts** in Kata throughout.

## Result

| Check | Result |
|---|---|
| Rounds | **14 of 17 pass**; the 3 rounds of 02 failed one check only (below) — all 322 statements accepted by Kata (HTTP 200) |
| Component results | **17 of 17 as expected** (the gates, hand-written in `make-rounds.js`) |
| Responses vs Kata's patterns (`check-responses.py --coverage`) | **80 of 80** correct answers equal `correctXapiResponsesPattern` character for character; 0 mismatch, 0 without a pattern, 0 unknown id |
| Coverage | every question answered in every full round; the 6 "not answered" are by design (below); component `completed` exactly once per round |
| Resume on live Kata | every round ends with a reload: nothing re-sent; reloads part-way in 01 (S9, a pending dropdown), 02 (inside the scroll screen S25), 05 (S45, a typed value) |
| Slow 4G, cache off | 2 of 2 pass: the restore lands behind the cover on the same screen with the same state, nothing re-sent |
| YouTube on live Kata | 01-VIDEO: the real player on S6, `played` then `paused` on item 01-004, the embed with `enablejsapi` + origin and no launch token |
| MOE's checker on Kata's copy (`Check-Unit720.ps1`) | critical 1, high 0, medium 0, low 1 (below) |

## The one defect found — fixed, not yet deployed

02-RIGHT / 02-K / 02-K1: after the component `completed` on S31, the ended המשך was open again. A scroll on the scroll
screen runs its gate (`unit.js cmSSGate` via `cmSSLatchEnd`), which set the button from the questions alone. Fixed in
PR #10 (`70-platform.js` re-applies `restoreEndedButton()` after every `cmSSGate`), with a jsdom check and a mutation.
Package `deployments/2026-12-13b` (8 changed files) is built and verified, **not uploaded**. The component results of
the three rounds were right (true 1 / true 0.8 / false 0.6); nothing was re-sent after the reload.

## Rounds (new learner per round, `VADIM-QA-FA03-HE<component>-<round>-1213`)

| Round | What it plays | Component `completed` |
|---|---|---|
| 01-RIGHT | read path; reload on S9 with one blank picked (flips, path, S7 answer and the pending blank back), then right | true, 1 |
| 01-WRONG | every question wrong (one attempt each) | true, 0 |
| 01-VIDEO | video path; the real YouTube player on S6 (play, pause), then the clip's end opens המשך | true, 0.5 (the reading questions are not on this path) |
| 02-RIGHT | reload inside S25 with 2501 resolved: 001 still the open item | true, 1 (button check failed: fixed) |
| 02-K / 02-K1 | one / two items wrong | true 0.8 / **false** 0.6 (button check failed: fixed) |
| 03-RIGHT / 03-K | all right / item 001 wrong twice | true 1 / true 0.833 |
| 03-STOP | two of the first four items wrong | **false**, 0.333, the component ends on **S36** |
| 04-RIGHT | the class task | true, no score; no `answered` |
| 05-RIGHT | reload on S45 with `0.3` typed (value back, צדקתי? open), then right | true, 1 |
| 05-K1 | two items wrong | **false**, 0.5 |
| 06-RIGHT / 06-K1 | 4 / 2 of 4 parts | true 1 / **false** 0.5 |
| 07-RIGHT / 07-K / 07-K1 | 4 / 3 / 2 of 4 parts | true 1 / true 0.75 / **false** 0.5 |

Not answered by design (coverage): 01-005 q1 q2 and 01-006 q1 in 01-VIDEO (the reading path's questions); 03-005 q1 q2 and
03-006 q1 in 03-STOP (behind the stop).

## Slow 4G (Chrome's preset, cache off)

| Round | First launch | Reload |
|---|---|---|
| 01 (read path to S10) | library at 4.6 s, cover dropped 9.2 s | cover dropped 10.5 s **on S10**, the screen identical (`__look`), nothing re-sent |
| 03 (to S34, a first wrong pick) | library at 4.5 s, cover dropped 7.8 s | cover dropped 8.8 s **on S34**, attempts 1, not done, nothing re-sent |

## MOE's checker (report `Tools/moe-qa/reports/20261213-160626`)

- **critical:** 05-002 q1 (numeric) — `correctAnswers` `["0.2", "0.20"]` differ from Kata's `correctXapiResponsesPattern`
  `["0.2", "0.2"]` (Kata normalises the number). The page sends `0.2` and grades `0.20` right. Fix = one Kata PATCH of the
  question (`correctAnswers` `["0.2"]`) and the same in `metadata/` — waits for Vadim's word.
- low: components 06 and 07 are both named "שאלת שיא" (as authored, two peak questions).

## Where the evidence is

Outside the repo, beside it: `kata-rounds/2026-12-13/` (`make-rounds.js`, `rounds/`, `results/` = one `.json` and `.log`
per round, `check/responses.md` + `.csv`) and `kata-rounds/2026-12-13-slow4g/`.

## Not covered

- Kata's own routing after a `completed` (`recommendedAfterFail` 03 → 02): a test launch link has no platform around it.
- A real learner's device and slow line; Slow 4G is Chrome's emulation.
- The S6 clip's real ENDED event (the round calls `fa3VidOpen`, what the end handler calls); play / pause are real.
- One real issue report from a live page (writes to the shared sheet): left for Vadim.

## Addendum — the fix is live (13.12.2026, on Vadim's word)

Package `deployments/2026-12-13b` (from `72a1d1e`, `?v=2026121305`): the 8 changed files uploaded (`70-platform.js`, then
the seven pages); MD5 102/102, bucket listing = the package, CDN sizes 102/102, the seven pages boot live. Rounds 02-RIGHT,
02-K, 02-K1 re-run with new learners (`VADIM-QA-FA03-HE02-<round>-1213b`, `kata-rounds/2026-12-13b`), now with a scroll on
S31 after the end: **3 of 3 pass** — true 1 / true 0.8 / false 0.6, the ended button stays shut after the scroll and after
the reload, nothing re-sent, 66 statements HTTP 200, 18 of 18 correct responses = Kata's patterns.

**All 17 rounds now pass.**

## Addendum — published, and the numeric answer 05-002 q1 (13.12.2026)

**Published** in Kata on Vadim's word after the rounds: 7 of 7 (HTTP 200), read back published=7, no drift
(`KATA-REGISTRATION.md`). Reversible: unpublish in Kata's UI or `POST /api/v1/components/{key}/unpublish`.

What the page does with 05-002 q1 (S45, value input, key `0.2`), measured in jsdom on the deployed code:

| Typed | Graded | `result.response` sent | `success` |
|---|---|---|---|
| `0.2`, `0.20`, `0.200`, `.2`, `00.2`, `0.2 ` | right | `0.2` | true |
| `0,2` (decimal comma) | **wrong** | `2` | false |

A right value is always reported as `0.2` (the grading's own normaliser), which equals Kata's pattern. A decimal comma is
read as a thousands separator: graded wrong and reported as `2` — left as is (Vadim, 13.12.2026).
