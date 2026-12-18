# Hairline prototype

A copy of the prototype in the Hairline look, for Marco to try (2026-12-18): every page of the prototype, now archived in `../archive/nycta_prototype/`, with one line added after `style.css`, the stylesheet `../../06_Design/02_Style_Comparison/hairline.css`. Scripts, components and data are the same as the prototype (`../js/`, `../components/`, `../data/`), so it works the same way: Plan, Trips, Tickets, Alerts, the configurator and the scenarios. What is chosen is kept in the same browser storage as the prototype.

| File | What it is |
| --- | --- |
| `<page>.html` | A copy of `../archive/nycta_prototype/<page>.html` with the Hairline stylesheet; open `today.html` |
| `index.html` | The entry point: opens the registration, in the phone frame on a computer, as the pages alone on a phone |
| `review.html` | The notifications and the list of screens, for review: only on Marco's computer, in `.gitignore`, not published |

- The style lives only in `06_Design/02_Style_Comparison/hairline.css`, shared with the style comparison pages and the design system: a change there shows here too.
- Since 2026-12-18 it is the prototype kept (Hanken Grotesk); the NYCTA pages, the test build and the Schibsted copy are in `../archive/`.
- Hanken Grotesk comes from Google Fonts: the pages need the network for it.
- `today.html` and `way.html`, the pages of the map, carry `<meta name="theme-color" content="#f2f3f0">`, the grey of the map, so that on a phone the bar with the clock takes it (2026-12-18).
