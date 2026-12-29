# `_test/` — regression oracle (methodica-math-func-algebric-03)

**Not deployed.** The package allowlist leaves the whole folder out.

| File | What it does |
|---|---|
| `verify-assets.js` | Static. Every reference resolves case-exact, one `?v=`, no byte-identical media, no unreferenced asset, lazy images, no hidden clip or embed with an inline `src`, landing media ≤ 1 MB per component. |
| `walk-media.js` | A tool, real Chrome, served from a subpath: every screen opened through `goTo`, every visible image drawn, every visible clip with a `src`, no 404, no page error. |
| `boot-bytes.js` | A tool, real Chrome, subpath: what each component downloads in its first 4 s (`LIST=1` per file). |
| `measure-boxes.js` | A tool: the drawn box of every image and clip, every screen, at 16:9 and 4:3 (design px) — input of `docs-and-tools/media-display-boxes.json`. |
| `css-snapshot.js` | A tool: computed style of every element in every state, in Chrome, for a before / after diff. |

## Running

puppeteer-core and css-tree live OUTSIDE the OneDrive folder, in `%LOCALAPPDATA%\lomda-test-tf`
(elsewhere: `npm install jsdom@29 css-tree puppeteer-core` in an empty folder outside OneDrive).

```powershell
$env:NODE_PATH="$env:LOCALAPPDATA\lomda-test-tf\node_modules"
```

```powershell
node _test/verify-assets.js
```

```powershell
node _test/walk-media.js
```

## Results (13.12.2026)

| Check | Result |
|---|---|
| `verify-assets.js` | 415 / 415; negative-tested with nine mutations (wrong case, lazy dropped in markup and in a template, hidden iframe / clip with `src`, a differing `?v=`, a dead file, a byte copy, a built-name family file nobody asks for), all caught |
| `walk-media.js` | 60 screens, 0 problems |
| `css-snapshot.js` | 0 differences old vs pruned `math.css` (153 states, 37,389 records) |
