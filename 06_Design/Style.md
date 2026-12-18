---
source: Claude
date: 2026-12-18 23:54
method: synthesis
status: draft
grade: n/a
confidence: n/a
tags: [design, internal, rules]
related: [Style_instructions.md, SPEC-01_foundation.md, Prototype_Instructions.md]
---

# Style

The base of the design library of the prototype: the look, the tokens and the components, taken from the nine images Marco selected in [01_Moodboard/Selected_Style/](01_Moodboard/Selected_Style/) and from his note on each, following [Style_instructions.md](Style_instructions.md). Pages are those of the information architecture of [SPEC-01](../04_Specifications/SPEC-01_foundation.md#information-architecture).

**Decided on 2026-11-30 (Marco): the NYCTA look ("look B") is the style of the prototype** ("usiamo lo stile B come default"), and it is merged into `05_Prototype/css/style.css` ("fondi lo stile B nella base"): there is one stylesheet, and no choice of look in the configurator any more. The values below are those of the NYCTA look; where a component section still describes Transit's soft cards or pills, the NYCTA rules of "The NYCTA look" below apply.

**Revised on 2026-12-01 (Marco): the header is white** ("facciamolo bianco": let's make it white). The black of the band and of the title sign was too gloomy ("il nero dell'header è troppo cupo"); after comparing the colours of the NYCTA manual, aubergine, indigo, the official mobility apps (most keep the header white) and white versions in [02_Style_Comparison/](02_Style_Comparison/), Marco chose the all-white header. The temperature of the white is to be tried another time (Open questions).

**Revised on 2026-11-30 (Marco), after the NYCTA manual:** Marco added the New York City Transit Authority Graphics Standards Manual (Massimo Vignelli and Bob Noorda, Unimark, 1970) to the moodboard, in [01_Moodboard/NYCTransit/](01_Moodboard/NYCTransit/), and asked to take inspiration from it. Decided with Marco: the typeface becomes **Schibsted Grotesk**, the free face closest to the manual's Standard Medium ("sono molto interessato ad usare quel font"); the means take the **route colours of the manual**, with accessibility checks; and two looks are built to be compared before choosing, **A, NYCTA on Transit** and **B, the NYCTA look** ("Two looks to compare" below), switched in the configurator of the prototype. Screenshots side by side are in [02_Style_Comparison/](02_Style_Comparison/).

**Revised on 2026-11-30 (Marco):** the rows of the ways found follow the public transport results of Google Maps, from two screenshots Marco shared: the total time large with the price under it, the chain of the legs with means icons, operator marks and line badges, the walking minutes between them; the time axis stays under the chain ("Timeline of ways" and "Chain of a way" below). The look (white, green band) does not change; the dark theme of the screenshots is not taken.

**Revised on 2026-11-23 (Marco):** after seeing the prototype, Marco asked to set the style of everything on the three screens of transit-itinerary ("usa questa schermata per impostare lo stile di tutto": "use this screen to set the style of everything"). The look below now comes from those screens; Traderepublic_1 and _2 are no longer the reference for the look, and the patterns taken from the other images stay.

Colours were sampled from the screenshots and are **estimated**. A value marked **proposal** is not visible in the images and is listed under "Open questions".

## Sources

| Image | Taken | Ignored | Marco's note (translation below) |
| --- | --- | --- | --- |
| [Traderepublic_1](01_Moodboard/Selected_Style/Traderepublic_1/) | Principle: the map always visible; cards set side by side in an ordered grid | The look, since the revision of 2026-11-23; the dark theme, the financial content | "Di questa mi piace lo stile a card geometriche e minimalista con un uso del font bastone super semplice. Inoltre come si affiancano le card in maniera molto ordinata, però deve sempre essere visibile la mappa, questo usalo per lo stile" |
| [Traderepublic_2](01_Moodboard/Selected_Style/Traderepublic_2/) | Nothing since the revision of 2026-11-23 | The look (blue accent, bold black titles), the content | "Questo va sempre bene per lo stile minimalista e l'utilizzo del font" |
| [1Jelbi-Home](01_Moodboard/Selected_Style/1Jelbi-Home/) | Pattern: the search bar floating over the map; the choice of means | Jelbi's colours and round icons, the map pins | "Di questa schermata mi piace la searchbar floating e la possibilità di scegliere quale tipologia di mezzi posso usare" |
| [1Jelbi-Intermodal](01_Moodboard/Selected_Style/1Jelbi-Intermodal/) | Pattern: the structure of the legs, on Today | Jelbi's green, "Scan to unlock" | "Di questo mi piace la struttura delle LEG che potrebbe stare dentro a Today" |
| [1Jelbi-PT](01_Moodboard/Selected_Style/1Jelbi-PT/) | Pattern: the search results, departures grouped by stop | Jelbi's colours | "Di questa schermata mi piacciono i risultati della ricerca" |
| [1Jelbi-Payment](01_Moodboard/Selected_Style/1Jelbi-Payment/) | Pattern only: more than one payment method can be chosen | The whole look (green pill buttons, dark overlay) | "Di questo non mi piace lo stile, ma il fatto che si possa scegliere più di un metodo di pagamento" |
| [transit-hero](01_Moodboard/Selected_Style/transit-hero-1711756154556/) | Centre screen. Pattern: results laid out on a timeline by departure time and duration | Left and right screens (the right one is taken from transit-itinerary) | "Di questo mi piace la schermata centrale che mostra i risultati della ricerca disposti in una linea temporale in base a che ora partono e quanto durano" |
| [transit-itinerary](01_Moodboard/Selected_Style/transit-itinerary-1711756152895/) | **The look of everything** (revision of 2026-11-23): the green band, white cards with a soft shadow, white pill buttons, the rounded type, the segments, the legs. Left screen: the same timeline. Centre: the map of the chosen way, with a floating card of the trip's main details. Right: pulled up, the legs of the way | — | "Di questo mi piace la schermata a sinistra che mostra i risultati della ricerca disposti in una linea temporale in base a che ora partono e quanto durano. La schermata di dettaglio centrale di una delle alternative mi piace che fa vedere la mappa, ma sotto vorrei vedere una card floating che fa vedere i dettagli macro del trip, e se scorro in alto vedo i dettagli delle varie leg di quella soluzione (schermata a destra)" |
| [transit-live-activity](01_Moodboard/Selected_Style/transit-live-activity-1711756160776/) | Left: the progress of the trip, always visible on the lock screen. Right: the leg under way, with the stops left before the next change, opened by tapping the lock-screen card | Centre screen (Marco); the crowding question on the right screen, which the note does not mention | "Di questo mi piace come viene gestito il viaggio durante una leg: a sinistra come si vede il precorso in progress sempre visibile sulla schermata di blocco; la schermata centrale ignorala; la schermata di destra va bene per quando l'utente sta percorrendo una leg in cui vediamo quante fermate mancano al prossimo cambio, è quella che si vede quando tocco il widget della leg nella schermata di sinistra" |
| [NYCTransit](01_Moodboard/NYCTransit/) (NYCTA Graphics Standards Manual, 1970, and the page of its reissue) | The typeface (Standard Medium, one weight, hierarchy by size), the route colours (PMS 130, 165, 185, 239, 354, 312, 300, black), the lines as discs with a letter or number, the heavy arrow with a 45-degree head, the black band at the top of every sign panel, the station sign (white on black, a thin white line near the top), the rule of information "only at the point of decision" | The sign construction details (sizes in inches, fixings), the directories and the street-level signs | "Modifica il file Style.md prendendo ispirazione dai nuovi contenuti che ho preso da NYCTransit" |

Translations, in the same order:

1. "I like the geometric, minimal card style with a very simple sans serif font. And how the cards sit side by side in a very ordered way; but the map must always be visible. Use this for the style."
2. "This is always fine for the minimal style and the use of the font."
3. "I like the floating search bar and being able to choose which kinds of means I can use."
4. "I like the structure of the legs, which could go inside Today."
5. "I like the search results of this screen."
6. "I don't like the style, but that more than one payment method can be chosen."
7. "I like the centre screen, which shows the search results on a timeline by when they leave and how long they take."
8. "I like the left screen, which shows the search results on a timeline by when they leave and how long they take. In the detail screen of one alternative, in the centre, I like that it shows the map, but underneath I'd like a floating card with the main details of the trip, and if I scroll up I see the details of the legs of that solution (right screen)."
9. "I like how the trip is handled during a leg: on the left, the progress always visible on the lock screen; ignore the centre screen; the right screen is good for when the user is on a leg and we see how many stops are left before the next change; it is what opens when I tap the leg widget on the left screen."
10. "Edit Style.md taking inspiration from the new contents I took from NYCTransit." Then, on the font: "I am very interested in using that font: find the most similar free one on the internet."

## Principles

1. **White and flat, black signs.** A white page; every block is a flat panel with a thin grey outline and a black band at its top, as the sign plates of the NYCTA manual; square corners, no shadow. Colour carries the line, the means and the state; black is the main action; green only for what is on time. (NYCTA manual; until 2026-11-30, "white and soft" after transit-itinerary)
2. **A white band on top.** The product's band is white with dark text and a thin grey line under it (Marco, 2026-12-01; black until then): the logo placeholder and the name, the day, the profile icon with no ring around it, the initials of the first and last name when both are entered (Marco, 2026-12-14); it stays on top, and in the mobile view the phone's status bar sits on it. The navigation is a white tab bar always at the bottom, icon and label, the section open in black (Marco, 2026-11-30). (NYCTA manual; the green band of transit-itinerary until 2026-11-30)
3. **The map is always there.** On every page that shows a trip, a way or a leg, the map fills the width behind the content, and a card floats over its bottom; at least its top stays visible. (Traderepublic_1 note; transit-itinerary, centre)
4. **Time is a length.** Ways and legs are rows of segments: walking and waiting in grey with an icon, rides in the colour of their line with its badge. (transit-itinerary, left)
5. **The legs on a line.** A ride is a card with a line in its colour and hollow rings at its stops; walking between cards is a dotted grey line with the minutes. (transit-itinerary, right)
6. **One fact first.** Each card leads with one line ("Go at 22:43", "Go in 3 min"), then the details; times are right-aligned. (transit-itinerary)
7. **At the point of decision.** Information is given where the commuter has to decide, "never before, never after" (NYCTA manual, Introduction): the change on its leg, the way out where the trip breaks, not a list of everything at once.
8. **One typeface, one voice.** One sans serif for everything; hierarchy by size, not by many weights (NYCTA manual: Standard Medium only). In look B a single weight, 500; in look A titles at 500 and only the line discs heavier.

## Colour

From transit-itinerary (revision of 2026-11-23).

| Token | Value | Use | Source |
| --- | --- | --- | --- |
| `--colour-brand` | `#ffffff` | The band at the top, with a 1px `#d0d0d0` line under it | Marco, 2026-12-01 (was `#000000`, NYCTA manual; before `#84b817`, transit-itinerary) |
| `--colour-brand-field` | `#f2f2f2` | Fields on the band | as `--colour-field` (was `#2d2926`) |
| `--colour-brand-text` | `#1c1c1e` | Text on the band, 17:1 | Marco, 2026-12-01 (was `#ffffff` on the black) |
| `--colour-text` | `#1c1c1e` | Text, titles, icons | transit-itinerary |
| `--colour-muted` | `#6d6d72` | Secondary text: durations, section labels, captions | transit-itinerary ("25 min", "OTHER OPTIONS") |
| `--colour-page` | `#ffffff` | Page background | transit-itinerary |
| `--colour-surface` | `#ffffff` | Cards, pills, round buttons | transit-itinerary |
| `--colour-field` | `#f2f2f2` | Fields, rows like "Find more trips", pills of state | NYCTA look (was `#f4f4f6`) |
| `--colour-field-border` | `#86868b` | The 1px edge of every field and of the PIN boxes: 3.6:1 on white (WCAG 1.4.11; A11Y-49, 2026-12-01) | accessibility pass |
| `--colour-line` | `#ececee` | Dividers between rows | transit-itinerary |
| `--colour-accent` | `#000000` | Links (underlined), the primary button, the selected item | NYCTA look (was the green `#0b7f3f`, which stays as `--colour-ok`) |
| `--colour-ok` | `#0b7f3f` | On time | as the accent |
| `--colour-warn` | `#9a5b00` | Late, tight connection: text | proposal |
| `--colour-warn-fill` | `#f2a900` | Late, tight connection: fills; dark text on it 8.5:1 | NYCTA PMS 130 yellow (was `#e3b32a`, transit-itinerary) |
| `--colour-bad` | `#e41103` | Cancelled, broken connection; the close mark | transit-itinerary (close mark) |
| `--colour-message` | `#fff6d6` | A simulated message in the prototype | kept |
| `--colour-wait`, `--colour-walk` | `#e2e2e2` | Waiting and walking segments, with their icon | transit-itinerary (grey segments) |
| `--colour-train` / `--colour-on-train` | `#e4002b` / white (4.9:1) | Default colour of a train leg, and its text | NYCTA PMS 185 red |
| `--colour-coach` / `--colour-on-coach` | `#005eb8` / white (6.4:1) | A coach or bus leg | NYCTA PMS 300 blue |
| `--colour-underground` / `--colour-on-underground` | `#00b140` / `#1c1c1e` (6.0:1; white only 2.9:1) | An underground leg | NYCTA PMS 354 green |
| `--colour-car` / `--colour-on-car` | `#2d2926` / white (14.4:1) | A car leg | NYCTA PMS black |
| `--colour-tram` / `--colour-on-tram` | `#ff6720` / `#1c1c1e` (5.8:1) | A tram leg | NYCTA PMS 165 orange |
| `--colour-scooter` / `--colour-on-scooter` | `#db3eb1` / black (6.3:1; white 3.9:1) | A shared scooter or moped leg | NYCTA PMS 239 magenta |
| `--colour-bike` / `--colour-on-bike` | `#00a9ce` / `#1c1c1e` (6.1:1) | A bike leg | NYCTA PMS 312 light blue |
| `--colour-phone`, `--colour-phone-text`, `--colour-phone-card` | `#1c1c1e`, `#ffffff`, `rgba(255, 255, 255, 0.94)` | The simulated phone and its lock screen | transit-live-activity |
| `--colour-config` | `#f0f0f2` | The prototype's configurator, outside the product | neutral |

**The route colours of the NYCTA manual** (Marco, 2026-11-30: "NYCTA palette but make accessibility checks"): the PMS swatches of the manual, converted to approximate screen colours, each with the text colour that keeps at least 4.5:1 on it; on yellow, orange, green and light blue the text is dark, as white falls below 3:1. A colour fill alone never carries a meaning: segments and discs carry their text or icon too.

**The line comes first.** A leg takes the colour of its line from the data; the `--colour-<means>` tokens are only the fallback.

**Contrast** (WCAG ratio): text on white 17.0; text on field 15.5; muted on white 5.1; muted on field 4.7; accent on white 5.1; accent on field 4.6; warn on white 5.4; bad on white 4.8; text on warn-fill 8.7; text on walk 13.1; white on train 7.1, coach 6.9, underground 5.1, car 11.3. Text on the white band 17.0, as on the page; on its fields 15.5.

## Typography

- **Font:** **Schibsted Grotesk** (Marco, 2026-11-30), the free face closest to Standard Medium, the Akzidenz-Grotesk of the NYCTA manual: the same wide, round letters, a straight-legged R, a G with a spur, a two-storey a. SIL Open Font License 1.1, so it can be bundled: `05_Prototype/assets/fonts/SchibstedGrotesk[wght].ttf` (a variable font, weights 400 to 900) with its `OFL.txt`, loaded with `@font-face` from the prototype itself, nothing from outside. `--font: "Schibsted Grotesk", "Helvetica Neue", Helvetica, Arial, system-ui, sans-serif`. Compared with Inter, Familjen Grotesk, Hanken Grotesk and TeX Gyre Heros against page 7 of the manual: [02_Style_Comparison/font-candidates.png](02_Style_Comparison/font-candidates.png) and [font-candidates-2.png](02_Style_Comparison/font-candidates-2.png). Inter is the runner-up: more compact and neutral. Replaces the rounded system font of Transit.
- **Weights:** 500 for text, as Standard Medium; 600 for titles, labels, line names and buttons in the Transit look; in look A titles go back to 500 and in look B everything is 500 (Principle 8).
- **Numbers:** proportional figures. Schibsted Grotesk's tabular figures also widen the colon and the period ("09 : 30"), so they are not used; times stay right-aligned in their row.

| Token | Size | Weight | Use |
| --- | --- | --- | --- |
| `--size-display` | 1.875rem | 600 | The leading fact of a card |
| `--size-title` | 1.5rem | 600 | Page titles; card titles at `--size-card-title` 1.3125rem |
| `--size-text` | 1.0625rem (17px) | 500 | Text, rows of lists |
| `--size-small` | 0.9375rem | 500 | Subtitles, durations, captions |
| `--size-caption` | 0.875rem (14px, the smallest text) | 500, uppercase, letter-spacing 0.04em | Section labels ("Other options"), table heads |

## Spacing and grid

- Base unit 4 px. Steps: `--space-1` 0.25rem, `--space-2` 0.5rem, `--space-3` 1rem, `--space-4` 1.5rem, `--space-5` 2rem.
- **Screen margin** `--space-3`; **gap between cards** `--space-2` on the phone, `--space-3` in a grid; **padding inside a card** `--space-3`; **gap between sections** `--space-5`. (transit-itinerary: cards with even gaps on a white page.)
- **Inside a component and between components** (Marco, 2026-12-01), as in a usual design kit that meets WCAG: the parts of one component sit closer than two components do. A text field has its label above it, 2px from the field; every field of a form is the same, as wide as its column; one field (or checkbox) is 16px (`--space-3`) from the next. A checkbox or radio sits on the left of its text, which wraps beside it; a checkbox row is 24px high at least, the box 8px from the text, aligned to the top and centred on the first line of the text, about 2px lower (Marco, 2026-12-09, from the Figma frame of step 1 of the registration). Buttons side by side are 16px apart. "Back" is the arrow alone, at the top, on the left of the title (see "Back and the bottom bar"). Fields have the corners of the buttons, 0.25rem (`--radius-pill`), not rounder (Marco, 2026-12-01). A field left empty or filled wrong shows its error right under it, 2px away, in small type (`--size-caption`) in red (`--colour-bad`, 4.8:1), with the edge of the field red too; every error at once, the focus on the first; a field left with a value typed wrong shows its error as soon as it is left, an empty one only when the commuter tries to go on; a button to go on may look off (half opacity, `aria-disabled`) until the form is complete, but stays reachable and, pressed, shows the errors; the error goes as soon as the field changes; an email is checked for the form mail@domain, and its error says so (Marco, 2026-12-02). A code such as the PIN is drawn as one box per character, side by side, over a single field (8px apart, 4px on a narrow column; Marco, 2026-12-02). In the Hairline look (`02_Style_Comparison/hairline.css`) fields have 12px corners, rounder than the buttons (4px) and squarer than 20px, the destination and the PIN boxes too, and their label and error start 12px in, where the corner ends (Marco, 2026-12-18). Every button there has 4px corners, on Plan too, over the map and in the drawer ("Save to favourites", "Options", "Leave now", "Back to search"; 20px there before); "Search destination" reads as a field (12px), the button back to the position stays round; the favourite addresses are boxes with the corners of the fields (Marco, 2026-12-18).
- **Grid:** one column up to `--max-width` (40rem); above it, cards of equal width in two or three columns with the same gutter (Traderepublic_1).
- **Focus ring only with the keyboard** (Marco, 2026-12-13): the ring (3px, dark; white on the phone) shows when the tester moves with the keyboard (Tab, the arrows, Escape, Enter, Space), not after a tap or a click, on fields too: `common.js` marks how the tester last moved on `<html data-input>` and the style hides the ring on `pointer`. Typing in a field does not bring it back. The cell where the next digit of the PIN goes stays marked: it says where typing goes.

## Shape and elevation

- **Radius:** `--radius` 0.125rem for panels, 1rem (16px) for dialogs (Marco, 2026-12-12), `--radius-pill` 0.25rem for buttons and pills, `--radius-small` 0 for the segments of a way; the line discs are circles. (NYCTA look; before: 1rem, 999px, 0.1875rem)
- **Elevation:** none: `--shadow-float: none`; panels are told apart by a 1px `#d0d0d0` outline and the 0.5rem black band at the top. (NYCTA look; before: a soft shadow on every card)
- **Dialogs:** every dialog (`.modal`) darkens the page under it (black at 45%) and blurs it (6px), so that the dialog stands out; corners 16px; in the mobile view the dialog and its backdrop stay inside the phone frame, centred on its screen, never over the page around it (Marco, 2026-12-12). A dialog scrolls only when it must: with the drawn keyboard up it fits in the room above the keys and scrolls there; with no keyboard it scrolls only when the screen is too short for it, and otherwise does not, so that the suggestions of an address fall outside it; to keep the field typed in visible it may move above the top of the phone frame (Marco, 2026-12-13).
- **Lines:** rows inside a card divided by 1px `--colour-line`; legs drawn with a 3px line, hollow rings of 3px, dotted for walking.

## Icons

- Pictogrammers Material Design Icons (`05_Prototype/assets/icons/mdi/`, Apache 2.0), filled, chosen by Marco on 2026-11-30 among seven free sets close to the Isotype style (AGENTS.md 55). 24px on their own and in the tab bar, 16px inside the waiting segment, in `--colour-text` (or the colour of the label). Drawn by `Proto.icon(name)` in `05_Prototype/js/common.js`, which holds the path of each icon used.
- In use: `walk`, `train`, `subway-variant` (underground), `tram`, `bus` (bus and coach), `car` (car and lift), `scooter-electric`; `calendar-today`, `map-marker-path`, `ticket-confirmation`, `bell` (the tabs); `account-circle` (profile), `share-variant`, `tune-variant` (filter), `clock-time-four` (waiting), the NYCTA arrow drawn for the project (back, as a CSS mask; see Arrow); `signal-cellular-3`, `wifi`, `battery-80` (the phone's status bar).
- One icon per means: walk, train, coach, underground, car, bicycle, shared scooter; plus clock (waiting), change (arrows), live signal (the small arcs next to a live time), close, position, swap.

## Motion

- **The trip card is pulled up** (transit-itinerary, centre to right): a sheet with two stops, collapsed (the summary card, map visible) and expanded (the legs, map still visible at the top). It follows the finger and settles in 250 ms, ease-out. Proposal: the durations are not visible in the images.
- **Sections that open** ("Ride 3 stops", "6 more stops…") expand in 200 ms. Proposal.
- Nothing else moves.

## Components

Each component is a web component in `05_Prototype/components/` when built; the names below are proposals.

### Map backdrop `<map-backdrop>`

The map that fills the screen behind the content (Principle 2). In the prototype, a static image or simple drawing of the route from the data, with the legs drawn in their line colours, the start and end marked, and round buttons (`--radius-pill`, `--shadow-float`, `--colour-surface`) for close and position at the top right.
- **Pages:** Today (PG-01), Ways (PG-05), Way detail (PG-06), Run (PG-02), Stop (PG-10), Drive (PG-11).
- **Source:** Traderepublic_1 note; transit-itinerary, centre; transit-live-activity, right.
- **The look of the map** (Marco, 2026-12-13: "più minimal… alla Google… monocromatica"): a minimal map of one colour, light grey (Marco, 2026-12-13, after trying blue), few icons, the names of streets and places in small grey type in the font of the app, Schibsted Grotesk (Marco, 2026-12-13); its colours are in `data/map_style.js`. Since 2026-12-18 (Marco) the water is a soft light blue (`#b7d8ea`, rivers `#a6cde3`) and the green a soft green (parks and meadows `#dcebd6`, woods `#cfe3c8`); streets and buildings stay grey. Its credit sits behind a small round "i" just above the button back to the position (Marco, 2026-12-18; at the bottom left before). Not the many colours of the OpenStreetMap style. Built so far in `<home-map>` (Today with no trip in progress).
- **A leg that can no longer be made, on the trip under way** (Marco, 2026-12-18): under Back, a red card (`--colour-bad`) with white text (4.8:1), as wide and as round (20px) as the cards of the legs; a 20px triangle and the problem at `--size-text` 600, one line under it at `--size-small`, then "Search for alternatives" (black) and "See the trip" (secondary), small buttons as wide as their words. It replaces the larger yellow card of 2026-12-16 (test finding #4), too heavy for Marco. An X at its top right (44px to tap) closes it; the problem stays on its leg.
- **Today with no trip in progress** (Marco, 2026-12-13): no band; the map from the top of the phone, under the status bar, the profile a round white button at the top right. "Search destination" is a white pill at the bottom, beside the round button back to the position, as the address bar of Safari; the page of the search grows out of it, from the bottom, in 200 ms (none with reduced motion). Once a destination is chosen: From and To small in a white box at the top, with **the dots of the way** on their left (hollow blue for From, full red for To, joined by a dotted grey line; the start of a theme of dots for the ways, Marco, 2026-12-13); the ways in a drawer from the bottom (the trip card pulled up, above); the first way on the map between them, along its railway or road, a line per means on a white casing and a red pin at the end. A banner at the top says what was just done ("Address saved to favourites"), white on near-black, 16px corners, for 3 seconds. **The timeline of a way in the drawer** is its own: each leg and wait as wide as its minutes but never narrower than its words, always written ("Car 15 min", "High-speed 1 h 13 min"), the time it starts above it (`--size-caption`, `--colour-muted`) and the arrival at the right end; it scrolls sideways and stops at its end, with no shared axis over the rows; a 1px `#767676` line between two ways. **Options** is a dialog with Close at the top right, two titles only and every means a chip, all ticked (black) to start, and "Update results". **Way detail opened from Today** is the same map and drawer: "← Back to results" a white pill on the top edge of the drawer; the way step by step as in Google Maps, a hollow dot in the colour of each ride joined by a 3px line in that colour, walking and waiting on a dotted grey line with a 20px icon and `--size-small` grey text, a red pin at the door; then the actions one under the other, the primary "Start the trip" first.

### Floating search bar with the choice of means `<trip-search>`

A field floating at the top of the map: magnifier, "Where to?", the two addresses once typed, with the swap button. Under it, a row of chips, one per means (train, coach, underground, car, bicycle, shared), each on or off; the selected chips take `--colour-text` fill with white icon, the others `--colour-field`.
- **States:** empty; addresses typed (with suggestions, favourites first, as in SPEC-08); means filtered.
- **Tokens:** `--colour-surface`, `--shadow-float`, `--radius`, `--colour-field`, `--radius-pill`.
- **Pages:** Ways (PG-05); the "Plan a trip" search of Today when nothing is set up (PG-01).
- **Source:** 1Jelbi-Home. The round coloured icons of Jelbi are not taken; the chips follow Principle 1.

### Timeline of ways `<way-results>`

**Tabs** (Marco, 2026-11-30, after Google Maps): over the axis, three tabs, one per group of means (public transport, cars, bikes and scooters), each with its name and the time of its fastest way (`--size-small`, 600, the time 700); the open tab in `--colour-accent` with a 3px underline, the others `--colour-muted`; at least 44px high.

**Revised on 2026-11-30 (Marco), after Google Maps:** each way is a row in two columns. Left, the total time in `--size-display` 600, the hours over the minutes ("2h" / "3m", the minutes at `--size-card-title`), and under it the price (`--size-small`, `--colour-muted`). Right: departure – arrival (`--size-text` 600, tabular) with the state badges; the chain of the way (`<way-chain>`, below); under the chain, across the whole row, the way on the shared time axis as described next, so the ways can be compared. **The axis is long** (Marco, 2026-11-30, after transit-itinerary, left): a fixed scale of `0.3125rem` a minute (5 px at 100% text), wider than the screen, scrolled sideways with no scrollbar shown; the axis (times every half hour) and every row's strip scroll together; segments 2.25rem high; a dotted `--colour-line` lead-in up to the departure; a wait is a `--colour-wait` segment with a 16px clock icon and its minutes ("10′"), cut when the segment is too narrow. Rows are divided by `--colour-line`.

The results laid out on a shared time axis: times along the top (`--size-caption`, `--colour-muted`); each way is a row of segments starting at its departure and as long as its duration. Walking is a `--colour-walk` segment with a walking icon; waiting a `--colour-wait` segment with a clock; a ride a segment in the line colour with its line badge, the badge text white or black by contrast. Under the row, left: "Go in 3 min" (`--size-text`, 600, the minutes in `--colour-ok` with the live icon when live); right: the duration (`--colour-muted`). Ways that start later are indented by their start time, with a dotted lead-in. At the end, "Find more trips" (a `--colour-field` row) and, under "Other options", walking or car alone.
- **States:** live / scheduled time; late (the minutes in `--colour-warn`); cancelled (the row struck through, `--colour-bad` label); tight connection (`--colour-warn-fill` mark at the change).
- **Pages:** Ways (PG-05).
- **Source:** transit-hero, centre; transit-itinerary, left.

### Chain of a way `<way-chain>`

The way as a chain of its legs, as Google Maps shows it (Marco, 2026-11-30): for each leg the means icon (24 px, `--colour-text`, the icons of "Icons"), the operator's mark, then the line badge; "›" in `--colour-muted` between legs; a leg with no line (walking, a car, a scooter) shows its minutes small by the icon. The chain wraps onto a second line when it does not fit.
- **Operator mark:** a tile 1.75rem high, radius 0.375rem, a short text (`--size-caption`, 800) in the operator's colours from `data/operators.js`, with a faint inner outline so a white mark shows on white. Drawn in place of the real logo; a real logo from a client takes its place.
- **Line badge:** as `<line-badge>` below, 1.75rem high, radius 0.375rem, white text 700 on the line's colour from the data, the means colour as fallback.
- **Pages:** Ways found (PG-18) and the set-up, in each row; Way detail (PG-06), in the card over the map.
- **Source:** Google Maps, public transport results (screenshots shared by Marco, 2026-11-30).

### Departures by stop `<stop-departures>`

The compact form of the results: a card per stop, headed by the means icon, the stop name (600) and direction with walking minutes (`--size-small`, `--colour-muted`); then one row per line: line badge, destination, needs icons (step-free), and the next two departures in minutes on the right, tabular.
- **Pages:** Ways (PG-05), as the list view of the results near the commuter; Station (PG-09) for the departures of a station.
- **Source:** 1Jelbi-PT.

### Line badge `<line-badge>`

A rounded rectangle (`--radius-small`) in the line colour, with the line name in white, 600, `--size-small`; a circle for metro lines where the operator uses one. Used inside every other component.
- **In looks A and B, a disc** (NYCTA manual, pages 11 to 48: "the numbers and letters will appear in white on colored discs"): a 2rem circle in the line's colour, the name in the middle at `--size-caption`; the text white on the colours of the data, or the `--colour-on-<means>` of the fallback.
- **Source:** transit-hero, transit-itinerary, 1Jelbi-PT; NYCTA manual.

### Arrow

The arrow of the NYCTA manual (Construction of the arrow, page 55), drawn for the project on 2026-12-02 at Marco's request, with the weight of the other icons: on a 24 grid, a shaft and a 90-degree head of two arms, all three 2 thick, the ends cut square, the head as tall as the arrow is long (path `M21,12H6M12.4,4L4.4,12L12.4,20`, stroked); 24px, in the text colour. It replaces `arrow-left-bold` of Pictogrammers (2026-11-30), whose heavy shaft was not the weight of the other icons. At this weight it is close to a usual arrow: what made the manual's arrow its own was its heaviness; the way back of every page (`<page-head>`) draws it in looks A and B, in the text colour, with the "←" kept for reading without styles.
- **Source:** NYCTA manual.

### Legs of a trip `<trip-legs>`

The trip as a vertical line, one segment per leg in its line colour, dots at the stops where the commuter boards, changes or gets off, dotted for walking. Beside the line, rows: "Walk for 2 min"; the stop (600) with platform and time; the leg header with the line badge, direction and departure, and "More ›" to the Run page; "Ride 3 stops for 6 min" with "Show ⌄" to open the stops. Rows are divided by `--colour-line`.
- **States:** each row can carry the state of its run (on time, late, cancelled) and the tightness of a change, on its own line (SPEC-01: news sits on its leg, not above the trip).
- **Pages:** Today (PG-01), the trip of the day; Way detail (PG-06), in the expanded trip card; Run (PG-02), the stops of one leg.
- **Source:** 1Jelbi-Intermodal (structure); transit-itinerary, right (cards per leg, "6 more stops").

### Trip card over the map `<trip-card>`

A floating card at the bottom of the map with the main details of the way: clock icon and "Go at 22:43" (`--size-title`), the way as a row of timeline segments, "You'll arrive at 23:05" and the duration, and a divider with the frequency ("Every 4 minutes") in `--size-caption`, `--colour-ok`. Pulled up, it becomes a sheet with the legs (`<trip-legs>`), each leg in a card of its own, the walking between them as dotted lines; the map stays visible above it.
- **States:** collapsed; expanded; late or broken (the leading line changes, the broken leg marked).
- **Pages:** Way detail (PG-06); Run (PG-02) and Alternative (PG-17) use the collapsed card.
- **Source:** transit-itinerary, centre and right.

### Trip progress on the lock screen `<lock-trip-card>`

The card that stays on the lock screen during the trip: means icon with the line badge, the leading fact ("Go in 2 minutes", "Get off in 18 stops", the minutes in `--colour-ok`), a subtitle (`--size-small`), a progress bar (`--colour-line` track, the leg in its line colour, the commuter's position as an `--colour-accent` marker), "You'll arrive at 09:38" on the left and the minutes left on the right. Tapping it opens the leg under way.
- **Pages:** the simulated lock screen of the prototype (the messages, SPEC-02, SPEC-14); it leads to Stop (PG-10).
- **Source:** transit-live-activity, left.

### Leg under way `<leg-progress>`

The map with the leg drawn and the vehicle's position; over it, a floating card: means icon and "Get off in 17 stops" (`--size-title`), the progress bar of the lock-screen card, the arrival time and the minutes left; below, the next stop and the change ahead.
- **Pages:** Stop (PG-10); Run (PG-02) while the leg is under way.
- **Source:** transit-live-activity, right. The crowding question on that screen is not taken.

### Choice of payment methods `<payment-methods>`

A list of the methods held (card, direct debit, wallet), each a row with its name and a check; more than one can be on, one is the default. Built with the rows, checks and buttons of this style, not with the look of the reference.
- **Pages:** Tickets (PG-07), buying a way as one journey (SPEC-10).
- **Source:** 1Jelbi-Payment, pattern only.

### Card `<base-card>` and grid

The card of Principle 1: `--colour-surface`, `--radius`, `--shadow-float`, `--space-3` padding, a title row (title 600 and an optional link on the right), then content. Several cards line up in the grid of "Spacing and grid".
- **Pages:** every page.
- **Source:** transit-itinerary; the ordered grid from Traderepublic_1.

### Buttons

- **Primary:** black fill, white text, 500, 0.25rem corners, at least 44px high.
- **Secondary:** white with a 2px black outline.
- **Tertiary:** the word alone, with its icon before it, no outline and no fill, as big as the others for its touch area (Marco, 2026-12-01). "Back" is no longer one of the buttons at the bottom (Marco, 2026-12-12): see "Back and the bottom bar".
- **Links:** no underline, except a link inside a sentence ("Accept Terms of Use and Privacy Notice"), underlined (Marco, 2026-12-18, A11Y-89). A field at fault has a red edge (A11Y-88). Every field has the light grey edge and a strong inner shadow, `inset 0 2px 5px rgba(0, 0, 0, 0.38)` (Marco, 2026-12-18). The icons of the tab bar are 20px (Marco, 2026-12-18).
- **Back and the bottom bar** (Marco, 2026-12-12, after feedback; Back changed on 2026-12-13): wherever there is a way back (the steps of the registration, the steps of the set-up, the head of every page), it is "← Back to <where>", the arrow and the words, a tertiary button or a link on a row of its own at the top, above the title of the page or step: "Back to Getting around", "Back to Trips", "Back to the start". It looks the same everywhere, as in the registration: the link of a page is not underlined, unlike the other links, since the arrow and its row of its own tell it apart (Marco, 2026-12-13). Until 2026-12-13 it was the arrow alone beside the title. In a flow of steps the buttons at the bottom sit in a bar pinned to the bottom of the screen, one under the other, each as wide as the column, 16px apart: a secondary choice ("Skip", "Not now") above, the button that goes on ("Proceed", "Next") last.
- **Small:** the primary or secondary, 32px high, text at 0.9375rem, an optional icon at text size before the label; its touch area stays 44px high. Used for the one action of a page beside the line under the title ("Add a trip" on Trips, with a plus) and for "Follow today" on a trip not followed.
- **Extra-small:** smaller than the small one, 28px high, text at 0.875rem, an icon at 1rem; its touch area stays 44px high. Secondary (white, black outline) for "Edit", with a pencil, beside the name of a trip.
- **Round:** white circle, icon only, no shadow. The profile icon has no circle around it: the icon alone, or the initials in a dark disc (Marco, 2026-12-14).
- **Navigation:** the tab bar at the bottom, the section open in black, a 2px black line above it.
- **Source:** transit-itinerary.

## Two looks to compare (decided)

**Merged on 2026-11-30:** Marco chose B; its rules are now in `05_Prototype/css/style.css` (block "The NYCTA look") and `nycta-accents.css`, `nycta.css` and the configurator's "Look" are gone. The comparison below is kept as the record of the choice, with the screenshots in [02_Style_Comparison/](02_Style_Comparison/).

Built on 2026-11-30 so that Marco can compare them before choosing (his answer: "Sono curioso di vedere le prime due alternative a confronto"). Both use the font and the colours above; they are stylesheets layered on `05_Prototype/css/style.css` and chosen in the configurator, "Look" (`?theme=`): **Transit** (style.css alone), **NYCTA on Transit** (`nycta-accents.css`) and **NYCTA** (`nycta.css`, the default since Marco chose it on 2026-11-30). Screenshots of five pages side by side: [02_Style_Comparison/](02_Style_Comparison/).

| | A · NYCTA on Transit (`nycta-accents.css`) | B · The NYCTA look (`nycta.css`) |
| --- | --- | --- |
| Reference for the look | Transit; the manual adds its signs | The manual; Transit stays only for the patterns (map with a card, timeline, legs) |
| Band at the top | Green, dark text | Black, white text, as the signs (white with dark text since 2026-12-01) |
| Page title | Text, 1.75rem, 500 | Since 2026-12-01: dark on white across the width, closed by a 2px black line, meeting the band, smaller while the page scrolls. Until then a station sign: white on black across the width, a thin white line near the top; on a page with no way back it meets the band, with only the thin white line between them. While the page scrolls it stays under the band and gets smaller (1.125rem), meeting the band |
| Cards | White, soft shadow, rounded, a black band 0.375rem at the top (the sign plate) | Flat, a thin grey outline, a black band 0.5rem at the top, square corners |
| Weights | Titles and links 500; line discs 600 | Everything 500 |
| Line badges | Discs | Discs |
| Way back | The heavy arrow, dark | The heavy arrow, dark |
| Buttons and selection | Green pill (main), white pill with shadow | Black (main), white outlined in black; square; links underlined |
| Accent | Green `#0b7f3f` | Black; green only for "on time" |

## Tokens for the prototype

Applied in `05_Prototype/css/style.css`. The revision of 2026-11-23 added `--colour-brand`, `--colour-brand-field` and `--colour-brand-text`. The dashed walking line (`.seg-walk`) uses `--colour-muted`, since `--colour-walk` is a light fill.

```css
:root {
  --font: "Schibsted Grotesk", "Helvetica Neue", Helvetica, Arial, system-ui, sans-serif;
  --size-display: 1.875rem;
  --size-title: 1.5rem;
  --size-card-title: 1.3125rem;
  --size-text: 1.0625rem;
  --size-caption: 0.875rem;
  --size-small: 0.9375rem;
  --target: 2.75rem; /* 44px, the least height of every control */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 1rem;
  --space-4: 1.5rem;
  --space-5: 2rem;
  --radius-small: 0;
  --radius: 0.125rem;
  --radius-pill: 0.25rem;
  --shadow-float: none;
  --max-width: 40rem;
  --colour-brand: #000000;
  --colour-brand-field: #2d2926;
  --colour-brand-text: #ffffff;
  --colour-text: #1c1c1e;
  --colour-muted: #6d6d72;
  --colour-page: #ffffff;
  --colour-surface: #ffffff;
  --colour-field: #f2f2f2;
  --colour-field-border: #86868b;
  --colour-line: #ececee;
  --colour-accent: #000000;
  --colour-ok: #0b7f3f;
  --colour-warn: #9a5b00;
  --colour-warn-fill: #f2a900;
  --colour-bad: #e41103;
  --colour-message: #fff6d6;
  --colour-wait: #e2e2e2;
  --colour-walk: #e2e2e2;
  --colour-train: #e4002b;        --colour-on-train: #ffffff;
  --colour-coach: #005eb8;        --colour-on-coach: #ffffff;
  --colour-underground: #00b140;  --colour-on-underground: #1c1c1e;
  --colour-car: #2d2926;          --colour-on-car: #ffffff;
  --colour-tram: #ff6720;         --colour-on-tram: #1c1c1e;
  --colour-scooter: #db3eb1;      --colour-on-scooter: #000000;
  --colour-bike: #00a9ce;         --colour-on-bike: #1c1c1e;
  --colour-phone: #1c1c1e;
  --colour-phone-text: #ffffff;
  --colour-phone-card: rgba(255, 255, 255, 0.94);
  --colour-config: #f0f0f2;
}
```

## Open questions

1. **White on the green band** had a contrast of 2.4 (2.9 on its fields), below 4.5, as in Transit. Decided 2026-11-29: dark text on the band (`--colour-brand-text` `#1c1c1e`, 7.2:1); see `05_Prototype/Accessibility_report.md`, A11Y-18.
2. **The font.** Decided 2026-11-30: Schibsted Grotesk, bundled (Typography). Before: the rounded system font showed only where the browser had it (Safari on Apple devices); elsewhere the system font. Loading Nunito from outside would make it the same everywhere.
3. **The colours of the means** are the NYCTA route colours since 2026-11-30; the colours of real lines in the data (Trenitalia red, ATM M2 green) still come first. Before, they were proposals: the images show the lines of Paris and Berlin, not those of the Verona–Milan trip.
4. **The map in the prototype.** Principle 3 needs a map on many pages; a frontend-only prototype without libraries can show a static image or a drawing, not a live map. Today, Ways and Way detail have none yet.
5. **Durations of motion** are proposals.
6. **Not taken, not mentioned by the notes:** Jelbi's bottom tab bar and the crowding question of transit-live-activity.
7. **Departures by stop** is placed on Ways and Station; Marco's note says only "the search results", so the place is a proposal.
8. **Segments to scale and icons.** Since 2026-11-30 the legs have their minutes and the chain of a way draws the means icons (walk, train, underground, tram, bus and coach, car, scooter); the segments of the time axis still show words, not icons.
9. **Operator marks** are drawn tiles in colours estimated by eye, not the operators' logos; whether to use real logos (trademarks) is left to Marco.

10. **A or B.** Decided 2026-11-30: Marco chose **B, the NYCTA look**, and had it merged into the base stylesheet; the other looks are no longer in the prototype.
11. **The manual's grey** (page 57) and the light blue are not used yet; the bike has light blue as a proposal.
12. **The temperature of the white** of the header (Marco, 2026-12-01: "poi ci metteremo un'altra volta a sperimentare con le temperature del bianco"): pure `#ffffff` for now; warmer and cooler whites to be compared another time.

## Connections

- [Style_instructions.md](Style_instructions.md): the instructions this file follows.
- [SPEC-01_foundation.md](../04_Specifications/SPEC-01_foundation.md): the pages of the information architecture on which the components are placed, and the rule that news sits on its leg.
- [Prototype_Instructions.md](../05_Prototype/instructions/Prototype_Instructions.md): section 4, the custom properties that the tokens fill.
- [01_Moodboard/NYCTransit/](01_Moodboard/NYCTransit/): the NYCTA manual, and its text copies (`.md`, local only, not in Git).
- [02_Style_Comparison/](02_Style_Comparison/): the two looks and the font candidates, side by side.
