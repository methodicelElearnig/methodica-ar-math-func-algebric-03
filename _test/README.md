# `_test/` — regression oracle (methodica-math-func-algebric-03)

**Not deployed.** The package allowlist leaves the whole folder out.

| File | What it does |
|---|---|
| `verify-metadata.js` | jsdom. The code's maps against the catalogue: ids, the screen map, every catalogue question mapped once to a question of a compatible type and shape, the right answer through the response layer = Kata's pattern, `metadata/`'s key = Kata's pattern, the gates against the opening screens, the learning paths and the YouTube item. |
| `verify-report.js` | jsdom + `drive.js`. Every component walked right and at its gate edges (expected results written by hand), responses = `kata-patterns.json`, items in order, the 03 stop, wrong-then-right, a hint once, the S5 path choice and switches, the YouTube state machine, the hooks' placement. |
| `resume-flow.js` | jsdom. Reloads: screen, pending and finished answers, every hand-built gate (flips, path, clip, carousel, guided, hangman), saves at once, ended components, nothing re-sent, the S6 gate on a new launch. |
| `write-guard.js` | jsdom. No write before the restore, a failed read closes writes, the leave save, the boot net and preloads of every page, media off the boot path (materials-climate-02's). |
| `mutations.js` | Breaks one thing at a time in the real source and expects the named suite to fail. |
| `drive.js`, `harness.js` | The scripted learner; the shared jsdom boot (the real loader, the stub library, scripts and metadata from disk). |
| `xapi-720-l.js`, `xapi-720-k.js`, `smoke.js` | Stand-ins for the CDN library (they key the state document by component, not by registration); in-page helpers for a manual browser pass. |
| `kata-patterns.json` | Kata's `correctXapiResponsesPattern` for the 40 questions (retrieved 13.12.2026; refresh after any metadata re-send). |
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

```powershell
node _test/verify-metadata.js
```

```powershell
node _test/verify-report.js
```

```powershell
node _test/resume-flow.js
```

```powershell
node _test/write-guard.js
```

```powershell
node _test/mutations.js
```

`verify-report.js 03` runs one component; `mutations.js resume` runs the mutations whose name or suite contains the word.
The expected gates and maps are written by hand in the suites: change both together.

## Results (13.12.2026)

verify-assets: 499 / 499 (the count grew with the platform tags).

| Check | Result |
|---|---|
| `verify-assets.js` | 415 / 415; negative-tested with nine mutations (wrong case, lazy dropped in markup and in a template, hidden iframe / clip with `src`, a differing `?v=`, a dead file, a byte copy, a built-name family file nobody asks for), all caught |
| `walk-media.js` | 60 screens, 0 problems |
| `verify-metadata.js` | 531 passed, 0 failed |
| `verify-report.js` | 212 passed, 0 failed on 17.12; 206 on 13.12 (13.12 later: +3 scroll-ended checks) |
| `resume-flow.js` | 29 passed, 0 failed |
| `write-guard.js` | 116 passed, 0 failed; fails (crashes) on `main` before the platform layer (`7d2318f`) |
| `mutations.js` | 35 of 35 caught (+ the scroll re-opening the ended button, 13.12 later). The first run caught 32: the S6 new-launch check never reached S6 (a script error in the test) and no check held `metadata/`'s keys against Kata - both closed |
| `css-snapshot.js` | 0 differences old vs pruned `math.css` (153 states, 37,389 records) |
