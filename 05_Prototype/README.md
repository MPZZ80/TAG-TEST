# Prototype

The frontend-only prototype of the product: interface, flows and interactions, in plain HTML, CSS and JavaScript, with mock data. No backend, no API, no server.

| Folder | What it is |
| --- | --- |
| `instructions/` | The rules for building the prototype. Read `Prototype_Instructions.md` first |
| `data/` | The mock datasets and the interface texts, kept from the first draft |
| `archive/` | Pages, scripts, components and datasets taken out of the prototype and kept for later (set-up, single tickets, claims, fare advice); see its README; since 2026-12-18 also the earlier prototypes, which still open: the NYCTA screens (`nycta_prototype/`, formerly `html/`), the test build of the first user test (`test_prototype/`) and the Hairline copy with Schibsted Grotesk (`hairline_schibsted_prototype/`) |
| `hairline_prototype/` | The screens of the prototype, one file per screen, in the Hairline look (`06_Design/02_Style_Comparison/hairline.css` on top of `style.css`, Hanken Grotesk); `index.html` opens the registration; the list of screens is in `review.html`, only on Marco's computer, not published. Made on 2026-12-18 as a copy of the NYCTA screens and kept by Marco; see its README |
| `js/` | One script per screen, plus `common.js` with the app bar, the tab bar and the shared helpers |
| `components/` | The web components, one file per component |
| `css/` | `style.css`, the style of `06_Design/Style.md` |
| `assets/` | Images, icons and fonts: so far the icon set of the prototype, Pictogrammers Material Design Icons, in `icons/`, not used in the pages yet |
| `Accessibility_report.md` | The WCAG 2.2 AA check of the prototype (mobile 390 × 844 reference): irregularities, actions, what is fixed, and the doubts left to Marco. Written by the accessibility agent, `.claude/agents/accessibility.md` |

- Being rebuilt one specification at a time from the specifications of 2026-11-18: SPEC-02 (page PG-02, Run) was the first; SPEC-04, SPEC-17, SPEC-03 (page PG-13, Alerts) SPEC-05 (on the Run page) and SPEC-06 ("Share updates" on Today and Run; the Contacts page dropped on 2026-11-22) and SPEC-07 (page PG-03, Connection; asking the connection to wait set aside) SPEC-08 (page PG-05, Ways), SPEC-09 (page PG-06, Way detail) SPEC-10 (pages PG-06 and PG-07, Tickets), SPEC-11 (the fare that fits the days, on Tickets) and the initial set-up of SPEC-01 (page PG-15, Set-up), with the ways found on a page of their own (PG-18), SPEC-12 (page PG-08, Claims) and SPEC-14 (the stops still to come on the leg in progress of Today) and SPEC-15 (the road and tolls of a driven way, by its price) and SPEC-17 (page PG-16, Trips, checked against its specification) followed; SPEC-13 and SPEC-16 are paused. The datasets in `data/` are kept; some comments still use the earlier numbers of the specifications.
