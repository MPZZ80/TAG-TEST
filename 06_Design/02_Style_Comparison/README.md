# Style Comparison

Screenshots for Marco to compare the looks of the prototype before choosing (06_Design/Style.md, "Two looks to compare"). Taken on 2026-11-30 in the mobile view, mock scenario "On time".

| File | What it shows |
| --- | --- |
| `today.png`, `results.png`, `way.png`, `profile.png`, `setup.png` | One page in three looks side by side: Transit (style.css alone, with the new font and colours), A · NYCTA on Transit (`nycta-accents.css`), B · the NYCTA look (`nycta.css`) |
| `header-colours-today.png`, `header-colours-trips.png` | The header (band and title sign) of Today and Trips in ten colours of the NYCTA manual, white or dark text at 4.5:1 or more: black (now), PMS Black, 300 blue, 185 red, 239 magenta, 354 green, 312 light blue, 165 orange, 130 yellow, and a blue band over a black sign; and three outside the manual, added on 2026-12-01: aubergine `#4a1942`, aubergine-indigo `#3f2a5c`, indigo `#312e81`; a row of steps from warm black to aubergine (25%, 50%, 75%) and a row of white bands (with a black, warm black or aubergine sign, and all white). Before a choice |
| `header-colours.html` | The page that builds them: serve the repository root (`python3 -m http.server`) and open it, `?page=<file>.html` for another page; it recolours the header inside each frame and does not change the prototype |
| `header-colours-apps.md` | The header and brand colours of the main official city mobility apps (TfL Go, Bonjour RATP, BVG, MTA, WienMobil, SBB, DB, NS, ATM) set against the NYCTA colours, with what the App Store screenshots show inside each app, sources and which values are checked |
| `header-colours-competitors.html` | The prototype's Trips page with seven candidate headers (black, warm black, blue, blue band and black sign, aubergine, aubergine-indigo, indigo), next to three App Store screenshots of each of the nine apps. Serve the repository root and open it |
| `competitors/` | The App Store screenshots (three per app) and `header-colours-competitors.png`, the page as an image. Kept locally, not in Git (copyright) |
| `font-candidates.png`, `font-candidates-2.png` | The free fonts compared with the Standard Medium alphabet of the NYCTA manual (page 7): Inter, Familjen Grotesk, TeX Gyre Heros, Hanken Grotesk, Schibsted Grotesk (chosen) |
| `moodboard-new.html` | Trips, Ways found and Profile in five looks side by side: now (NYCTA) and four taken from the images in `../01_Moodboard/New/` (Nothing: grey, dot-matrix titles, red dot; Wavelogs: white cards, Poppins, black pills, floating tab bar; Neumorphism light and dark). Only colours, type, corners and shadows change. Serve the repository root and open it, `?page=<file>.html` for another page; fonts from Google Fonts. Made on 2026-12-16, before a choice. The neumorphic looks are not checked against WCAG: their soft shadows give the edges of the controls little contrast |
| `moodboard-new-<page>.png` | The page above as images, one for each of the 18 pages of `05_Prototype/html/` (Today without the map; Alternative, Book and Edit trip show no content when opened alone) |

Marco chose B, the NYCTA look, on 2026-11-30; it is merged into `05_Prototype/css/style.css`, and the other looks are no longer in the prototype. These screenshots are the record of the choice.
