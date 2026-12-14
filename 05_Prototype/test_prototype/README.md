# Test prototype

The prototype for testers (Marco, 2026-12-14): the same code as the prototype, with the test flow described in `04_Specifications/SPEC-01_foundation.md`, Architecture, "The test prototype".

| File | What it is |
| --- | --- |
| `index.html` | The entry: it forgets what an earlier tester entered (the `test:` keys only) and opens the splash. Give testers this address |
| `test.js` | Loaded first by every page here: turns the test on (`Proto.test`), stores every key under `test:`, apart from the main prototype, and keeps Chrome's offer to install the app for `<install-app>`, which only `splash.html` places |
| `splash.html`, `welcome.html`, `today.html`, `way.html`, `save.html`, `profile.html` | Copies of the pages of `../html/` with, after the viewport meta, `<script src="test.js"></script>` and the lines of the app (manifest, icon, `*-web-app-capable`), and a comment line at the top |
| `manifest.webmanifest`, `icon-180.png`, `icon-192.png`, `icon-512.png` | The app: added to the home screen, the test opens from `index.html` without the browser's bars (`standalone`). The icon is a placeholder, a white C on black |

The scripts, components, data and style are those of the prototype (`../js/`, `../components/`, `../data/`, `../css/`): what the test does differently is in them, behind `Proto.test`. When a page of `../html/` changes, copy it here again and add the lines after the viewport meta, as in the other copies.
