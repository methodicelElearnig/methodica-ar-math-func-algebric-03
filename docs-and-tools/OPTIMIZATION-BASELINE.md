# Optimization baseline — 2026-12-13

State of `main` at `0093399` (producer build `ba87815` + the algebric rename), before any optimization.
Guide: `Documentation/reporting-and-resume/ADDING-REPORTING-AND-RESUME.md` §15; hardening §2.4–2.5, §6 rules 4–5.

## Shipped size

111 files, **21,053,686 bytes** (the seven pages + `unit-assets/`, `unit-css/`, `unit-js/`, `metadata/`).

| Type | Bytes | Files |
|---|---|---|
| `.mp4` | 10,991,867 | 11 |
| `.jpg` | 6,655,283 | 37 |
| `.css` | 1,132,282 | 3 (`math.css` 599,979; `_ref-ct-math.css` 531,579, loaded by nothing) |
| `.mp3` | 1,117,600 | 3 (narration S44, S45, S56) |
| `.png` | 451,580 | 9 |
| `.js` | 349,579 | 15 (`_ref-ct-questions.js` 42,463 and `_ref-ct-unit.js` 21,569, loaded by nothing) |
| `.html` | 164,322 | 10 (7 pages + 3 applets) |
| `.json` | 140,013 | 8 (metadata) |
| `.woff2` | 36,056 | 2 |
| `.svg` | 15,104 | 13 |

## Boot (cold Chrome, 1280×710, from the subpath `/720/math/func-algebric/03/`, first 4 s — `_test/boot-bytes.js`)

| Component | Media requests | Bytes |
|---|---|---|
| 01 | 15 | 3,258,670 |
| 02 | 7 | 1,779,772 |
| 03 | 7 | 2,235,495 |
| 04 | 8 | 1,527,658 |
| 05 | 6 | 1,897,607 |
| 06 | 3 | 1,395,560 |
| 07 | 5 | 716,381 |

01 also loads the S6 YouTube player (`youtube-nocookie.com`) at boot, while the screen is hidden.

## Findings (`_test/verify-assets.js`: 393/462 at baseline)

- **Dead files (11, 1,201,551 bytes):** `deck-arrow.png`, `dog-cage.jpg`, `graph-knowledge.jpg`, `graph-rate-up.jpg`,
  `graph-rate-down.jpg` (the graphs are drawn as SVG; only the `-plot` pair is used, built by `graphOpt`),
  four clip posters no `<video>` names (`purple-backflip-`, `purple-jump-rope-`, `purple-magic-`, `purple-read-poster.jpg`),
  `hint/cursor.svg` (named only by the `_ref-ct` copies). Plus `_ref-ct-math.css`, `_ref-ct-questions.js`,
  `_ref-ct-unit.js` (595,611 bytes).
- **Byte-identical:** `audio/pause-bar-1.svg` = `audio/pause-bar-2.svg`.
- **Lazy:** no raster image off a landing screen is `loading="lazy"` (markup 17, `questions.js` templates 10).
- **Hidden media with inline `src`:** clips on S11 and S25 (with `poster`), iframes on S6 (YouTube), S27 (hangman applet),
  S45 (interest applet).
- **Cache-busters:** four `?v=` values across the code references of the seven pages.
- **Oversized images:** most photos are 1.5–2.5× their drawn box or more (`ct-icon-notepad.png` 854 px drawn at 40);
  every clip runs 0.85–1.7 Mbps for a box of ~300×336.

Drawn boxes: `_test/measure-boxes.js` → `docs-and-tools/media-display-boxes.json`.
