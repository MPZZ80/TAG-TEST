# Prototype

The frontend-only prototype of the product: interface, flows and interactions, in plain HTML, CSS and JavaScript, with mock data. No backend, no API, no server.

| Folder | What it is |
| --- | --- |
| `instructions/` | The rules for building the prototype. Read `Prototype_Instructions.md` first |
| `data/` | The mock datasets and the interface texts, kept from the first draft |
| `archive/` | Pages, scripts, components and datasets taken out of the prototype and kept for later (set-up, single tickets, claims, fare advice); see its README |
| `html/` | One file per screen: `splash.html` and `welcome.html` (the first opening, SPEC-01), `index.html`, `today.html` (SPEC-04), `run.html` and `alternative.html` (SPEC-02), `trips.html` (SPEC-17), `alerts.html` (SPEC-03), `connection.html` (SPEC-07), `ways.html` and `results.html` (SPEC-08), `setup.html` (SPEC-01), `way.html` (SPEC-09, SPEC-10), `tickets.html` (SPEC-10, SPEC-11), `claims.html` (SPEC-12), `lockscreen.html` (the messages) so far |
| `hairline_prototype/` | A copy of every page of `html/` in the Hairline look (`06_Design/02_Style_Comparison/hairline.css` on top of `style.css`), same scripts, components and data, for Marco to try (2026-12-18); see its README |
| `hairline_schibsted_prototype/` | The same copy in the Hairline look with the font of the prototype, Schibsted Grotesk, at the new weights (400 for text, 600 for titles; `hairline-schibsted.css` after `hairline.css`), for Marco to try (2026-12-18); not chosen, Marco kept Hanken Grotesk; see its README |
| `test_prototype/` | The test prototype for testers: copies of six pages of `html/` with `test.js` first; see its README and SPEC-01, Architecture |
| `js/` | One script per screen, plus `common.js` with the app bar, the tab bar and the shared helpers |
| `components/` | The web components, one file per component |
| `css/` | `style.css`, the style of `06_Design/Style.md` |
| `assets/` | Images, icons and fonts: so far the icon set of the prototype, Pictogrammers Material Design Icons, in `icons/`, not used in the pages yet |
| `Accessibility_report.md` | The WCAG 2.2 AA check of the prototype (mobile 390 × 844 reference): irregularities, actions, what is fixed, and the doubts left to Marco. Written by the accessibility agent, `.claude/agents/accessibility.md` |

- Being rebuilt one specification at a time from the specifications of 2026-11-18: SPEC-02 (page PG-02, Run) was the first; SPEC-04, SPEC-17, SPEC-03 (page PG-13, Alerts) SPEC-05 (on the Run page) and SPEC-06 ("Share updates" on Today and Run; the Contacts page dropped on 2026-11-22) and SPEC-07 (page PG-03, Connection; asking the connection to wait set aside) SPEC-08 (page PG-05, Ways), SPEC-09 (page PG-06, Way detail) SPEC-10 (pages PG-06 and PG-07, Tickets), SPEC-11 (the fare that fits the days, on Tickets) and the initial set-up of SPEC-01 (page PG-15, Set-up), with the ways found on a page of their own (PG-18), SPEC-12 (page PG-08, Claims) and SPEC-14 (the stops still to come on the leg in progress of Today) and SPEC-15 (the road and tolls of a driven way, by its price) and SPEC-17 (page PG-16, Trips, checked against its specification) followed; SPEC-13 and SPEC-16 are paused. The datasets in `data/` are kept; some comments still use the earlier numbers of the specifications.
