# Test prototype

**Archived on 2026-12-18** (Marco): moved here from `05_Prototype/test_prototype/` with the NYCTA prototype it copies. Its pages load the shared scripts two folders up, so it still opens; the links of the first test now point here.

The prototype for testers (Marco, 2026-12-14): the same code as the prototype, with the test flow described in `04_Specifications/SPEC-01_foundation.md`, Architecture, "The test prototype".

| File | What it is |
| --- | --- |
| `index.html` | The entry, and the start of the app: once registered, the start page; otherwise, or with `?reset`, it forgets what an earlier tester entered (the `test:` keys only) and opens the splash. Give testers this address |
| `test.js` | Loaded first by every page here: turns the test on (`Proto.test`), stores every key under `test:`, apart from the main prototype, and keeps Chrome's offer to install the app for `<install-app>`, which only `splash.html` places; it also registers `sw.js`, places `<update-banner>` on every page and `<update-check>` at the bottom of Profile |
| `version.json` | The version of the test. Rewritten by the pre-commit hook (`.git/hooks/pre-commit`, local) at every commit that changes `05_Prototype/`; when it changes, `<update-banner>` offers "Update" |
| `sw.js` | The service worker: every file is asked again of the server, so that "Update" loads the new code |
| `splash.html`, `welcome.html`, `today.html`, `way.html`, `save.html`, `profile.html`, `trips.html`, `alerts.html` | Copies of the pages of `../nycta_prototype/` with, after the viewport meta, `<script src="test.js"></script>` and the lines of the app (manifest, icon, `*-web-app-capable`), and a comment line at the top; `alerts.html` also loads `ways.js`, `runs.js` and `<trip-notices>`; `trips.html` (2026-12-16) is made from `profile.html`, with `<saved-trips>` and `trips.js` in place of `<trip-list>` |
| `manifest.webmanifest`, `icon-180.png`, `icon-192.png`, `icon-512.png` | The app: added to the home screen, the test opens from `index.html` without the browser's bars (`standalone`). The icon is a placeholder, a white C on black |

The scripts, components, data and style are those of the prototype (`../../js/`, `../../components/`, `../../data/`, `../../css/`): what the test does differently is in them, behind `Proto.test`. When a page of `../nycta_prototype/` changes, copy it here again and add the lines after the viewport meta, as in the other copies.

The pre-commit hook is not in the repository: on another computer, recreate it (it writes `{ "version": "<date and time>" }` to `version.json` and stages it), or update `version.json` by hand at each commit.
