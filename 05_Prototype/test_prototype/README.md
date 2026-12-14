# Test prototype

The prototype for testers (Marco, 2026-12-14): the same code as the prototype, with the test flow described in `04_Specifications/SPEC-01_foundation.md`, Architecture, "The test prototype".

| File | What it is |
| --- | --- |
| `index.html` | The entry: it forgets what an earlier tester entered (the `test:` keys only) and opens the splash. Give testers this address |
| `test.js` | Loaded first by every page here: turns the test on (`Proto.test`) and stores every key under `test:`, apart from the main prototype |
| `splash.html`, `welcome.html`, `today.html`, `way.html`, `save.html`, `profile.html` | Copies of the pages of `../html/` with `<script src="test.js"></script>` after the viewport meta, and a comment line at the top |

The scripts, components, data and style are those of the prototype (`../js/`, `../components/`, `../data/`, `../css/`): what the test does differently is in them, behind `Proto.test`. When a page of `../html/` changes, copy it here again and add the two lines.
