# Optimization report — 2026-12-13

Done before reporting pins any path (ADDING-REPORTING-AND-RESUME §15, BOOT-AND-RESUME-HARDENING §2.4–2.5, §6 rules
4–5). Baseline: `OPTIMIZATION-BASELINE.md`. Tools: methodica-math-intro-func-03's (same engine family) and
methodica-science-materials-climate-02's (`prune-css.js`, `css-snapshot.js`, the `goTo` media swap).

| | Before | After |
|---|---|---|
| Shipped | 21.05 MB (111 files) | **9.54 MB (96 files)** |
| Clips | 10.99 MB (11) | 3.59 MB (10) |
| Images, JPEG | 6.66 MB (37) | 3.66 MB (29) |
| Images, PNG | 0.45 MB (9) | 0.14 MB (8) |
| Narration | 1.12 MB (3) | 1.12 MB (3), untouched |
| CSS | 1,132,282 bytes (2 sheets + 1 dead copy) | 387,922 bytes (`math.css` 387,198 + `fonts.css`) |
| JS | 349,579 bytes | 287,186 bytes (the two `_ref-ct` copies gone) |
| Boot media per component | 0.72–3.26 MB, plus the YouTube player in 01 | 0.13–0.52 MB (below) |

## Commits (one class of change each)

| Commit | What |
|---|---|
| `0684882` | Baseline, drawn boxes, asset-contract guard (`_test/verify-assets.js`, 393/462 at baseline) |
| `c397de1` | 11 unreferenced media + the three `_ref-ct` copies deleted (1,797,162 bytes) |
| `298605b` | `pause-bar-2.svg` was a byte copy of `pause-bar-1.svg`: one file |
| `3f213fd` | 20 images at ≤ 2 × drawn box, types kept (5,540,986 → 3,082,562) |
| `47874b5` | `purple-trophy.mp4` deleted: named in `CHARACTER_ASSETS`, but no slot uses the `trophy` pose |
| `fc11d52` | Ten clips re-encoded (10,221,809 → 3,593,935); boxes measured at 16:9 and 4:3 |
| `d9d9321` | Lazy images, hidden clips / iframes `data-src`, the `goTo` swap, one `?v=` |
| `5c58622` | `math.css` pruned (599,979 → 387,198) |

## Images

`docs-and-tools/reencode-media.py`, rows in `reencode-rows.md`, boxes in `media-display-boxes.json`. JPEG q82
progressive; PNG libimagequant 256 colours (floor 70) + `oxipng -o4`; files under 100 KB untouched; a JPEG only
re-encoded (not resized) is kept unless it gains ≥ 10 %. Resized: `comics.jpg` (700×1254 → 526×942),
`train-window.jpg`, `warmup-sleep.jpg`, `purple-standing.png` (402×576 → 308×441, alpha kept, 390,235 → 77,837).
Kept (no gain): `boat-end.jpg`, `boat-orel.jpg`, `dog-cage-poster.jpg`. No PNG turned into JPEG.

Names are kept: this unit's media was never deployed (the `func-algebric/03/` CDN path is empty). **After the first
deployment a changed image or clip needs a new name** (guide §15.2 rule 6).

## Clips

`docs-and-tools/reencode-clips.py`: `libx264 -profile:v high -preset slow -crf 24 -maxrate 440k -bufsize 880k
-pix_fmt yuv420p -movflags +faststart -an`. Rows in `reencode-clip-rows.md`.

**The layout is aspect-dependent.** In a 4:3 window the companion clips are drawn about 1.75 × larger than at
16:9 (S40: 298×336 at 1280×710, 520×586 at 1024×768, design px). `_test/measure-boxes.js` now walks both shapes
and keeps the larger box, so the companion clips keep their frames; only `purple-read.mp4` (182×171 on S5) is
downsized. SSIM 0.975–0.995. `dog-cage.mp4` (30 fps, cage bars) runs at 800k on purpose: 0.950 at 440k, 0.966 at
600k, 0.977 at 800k — the lowest cap at the 0.974 floor. The white ground of every companion clip is still
255,255,255 at the frame corner (253 in `purple-peak.mp4`, as before).

## Boot

- `loading="lazy"` on 19 raster images in the markup off the landing screens and on 8 `questions.js` templates;
  SVG icons stay eager. Companion slots (`data-char-pose`) have no `src` in the markup.
- `data-src` (+ `data-poster`) on the S11 and S25 clips; `data-src` on the S6 YouTube player and the S27 (hangman)
  and S45 (interest) applets. Template applets (`appletEmbed`) were already `loading="lazy"`.
- `engine.js goTo()`: materials-climate-02's block — the first time a screen opens, clips get `src`/`poster`,
  iframes get `src` (through `ytArm` once the platform layer exists), lazy images turn eager.

Cold Chrome, 1280×710, served from `/720/math/func-algebric/03/`, first 4 s (`_test/boot-bytes.js`):

| Component | Before | After |
|---|---|---|
| 01 | 3,258,670 (15) + YouTube | 476,177 (5) |
| 02 | 1,779,772 (7) | 129,028 (2) |
| 03 | 2,235,495 (7) | 518,997 (3) |
| 04 | 1,527,658 (8) | 365,200 (2) |
| 05 | 1,897,607 (6) | 464,986 (2) |
| 06 | 1,395,560 (3) | 360,789 (2) |
| 07 | 716,381 (5) | 253,071 (3) |

Checked in the browser: no request to youtube at the boot of 01; on S6 the player loads and answers the page's
postMessage listener (the end gate still holds המשך); the hangman and interest applets load when S27 / S45 open.
`_test/walk-media.js`: all 60 screens, every visible image drawn, every visible clip with a `src`, no 404, no page
error.

## `math.css`

`docs-and-tools/prune-css.js` removed 2,201 rules and 97 list selectors that name one of 863 classes or ids used
nowhere, 1,533 declarations a later rule with the same selector always overrides, and 8 replaced `@keyframes`.
Proof: `_test/css-snapshot.js` in real Chrome, 153 states (every component at load at two viewports, every screen,
every question's first wrong check, hint and second wrong check, embedded questions, S3 flipped), 37,389 element
records: **0 differences** against a run of the old stylesheet. Two runs of the old stylesheet differ in one S50
record (timing), so a single run can show that one record.

## One `?v=`

`2026121301` on every code reference of the seven pages (was four values). Media references keep their own.

## Not done

- **Narration MP3s** (1.12 MB): untouched, they load only when played.
- `ct-icon-notepad.png` is 854 px drawn at 40 (33,666 bytes): under the 100 KB floor of the tool, left.
- `quiz-engine.js` ships question types this unit does not use. Left: it is the shared engine.
- Minification: no sibling minifies.

## Guard

`node _test/verify-assets.js`: 415/415.
