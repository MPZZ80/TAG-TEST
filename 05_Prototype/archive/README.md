# Archive

Pages, scripts, components and datasets taken out of the prototype from 2026-12-14 on and kept here in case they are used again (Marco: "tienile in una cartella Archivio che si sa mai che le riutilizzeremo"). Nothing in the prototype loads them. Since 2026-12-18 it also keeps whole earlier prototypes (Marco: "archivia i prototipi senza hanken"), which still open, since their paths were moved two folders up: `nycta_prototype/` (the NYCTA screens, formerly `05_Prototype/html/`), `test_prototype/` (the build of the first user test) and `hairline_schibsted_prototype/` (the Hairline copy with Schibsted Grotesk, not chosen). The folders mirror those of `05_Prototype/`: to bring a file back, move it to the same path there and add its scripts to the page again; from here the pages do not open correctly, since their relative paths point inside `archive/`.

| File | What it was | Removed because |
| --- | --- | --- |
| `html/setup.html`, `js/setup.js`, `components/setup-flow.js` | The initial set-up, step by step (PG-15, SPEC-01) | A trip is made only by searching a destination and saving the way (AGENTS.md instruction 67) |
| `components/missing-setup.js` | "Missing: … Set it up", the link to a step of the set-up | The set-up was removed |
| `components/ticket-list.js`, `ticket-card.js`, `ticket-show.js`, `ticket-move.js`, `ticket-entry.js` | The tickets held, one by one: shown, moved to another run or day, entered after buying elsewhere (SPEC-10) | Moving tickets "too complicated"; Tickets shows the trips and their tickets (`<booked-tickets>`) |
| `html/claims.html`, `js/claims.js`, `components/claim-list.js`, `components/claim-conditions.js`, `data/claims.js` | Claims (PG-08, SPEC-12): the past trips with a delay and the compensation that may be owed | Taken out of Tickets with the link to it, then archived |
| `components/fare-advice.js`, `data/fares.js` | The fare that fits the days travelled (SPEC-11), under the tickets | Taken out of Tickets, then archived |
| `components/alert-log.js` | The alerts sent today, with time, text and source, on Alerts (SPEC-03) | Alerts shows only the news, one card each (Marco, 2026-12-18: "non voglio neanche sent today") |
| `components/today-trip.js` | The trip followed today, leg by leg, on Trips in the scenarios set up (SPEC-04) | Trips is the map with the search in every scenario, the next trip planned at the top (Marco, 2026-12-14) |

The texts of these elements are still in `data/ui_text.js`.
