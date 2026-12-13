# Prototype Data

One dataset per file. Each adds one property to the global `DATA` object and starts with a comment: what it holds, which screens use it, its fields, its source (`mock` or `client`) and the date it was last changed.

| File | What it holds |
| --- | --- |
| `alerts.js` | the alert settings of the usual trip (SPEC-03): kinds of event and moments of a travel day,  the alerts sent in each scenario, and the works and strikes announced for coming travel days. |
| `claims.js` | the commuter's past trips with their real delay, and the compensation conditions of each operator, with its website (SPEC-12). |
| `clock.js` | the mock day shown on every screen, and the day shown when it is not a travel day; the hour comes from the scenario (scenarios.js). |
| `config.js` | what the prototype opens on, chosen by hand: the scenario, where the commuter is, whether it is a travel day, whether the phone has a signal; the configurator at the top of every screen changes it for the page shown. A `.js` file because a JSON file cannot be read from `file://`. |
| `connections.js` | the change on the usual trip and its state in each scenario (SPEC-07): the way between the two runs, the margin against the commuter's own rule, the next connection that holds, and when the commuter is told. |
| `share.js` | what "Share updates" hands to the share sheet (SPEC-06): the link to the trip, its title, and the apps of the prototype's own sheet. No message: the commuter writes it. |
| `fares.js` | the fares for the trip followed and the days actually travelled over a period (SPEC-11). |
| `map_features.js` | the grey background of the map sketches: lakes, rivers, towns, motorway, railway and some streets, approximate shapes of real places (SPEC-02). |
| `notifications.js` | the messages that reach the commuter when the product is closed, shown on the lock screen (`lockscreen.html`) reached from the configurator (instructions, section 9). |
| `modes.js` | every means of transport the search may use, in three groups as Citymapper has them (public transport, cars, bikes and scooters), all included unless left out, with the services of that kind as examples (SPEC-08). |
| `operators.js` | the operators that run the legs of the ways, each with a mark drawn in its colours in place of the real logo, for `<way-chain>` (SPEC-08, SPEC-09); for ride sharing, where its bookings open (`url`, Tickets); GTT and ACTV for the trip Turin – Venice on Tickets. |
| `legal.js` | the Terms of Use and the Privacy Notice accepted at registration (SPEC-01), placeholder text written to look real. |
| `payments.js` | the payment methods of the mock commuter, entered at registration or in the set-up (SPEC-01); fake, nothing is charged. |
| `places.js` | the real places the search suggests as the commuter types, 9,944 of them: streets, stations, bus stations, squares, districts and notable places of Milan, Verona, Brescia and Como, extracted from OpenStreetMap (© OpenStreetMap contributors, ODbL) on 2026-11-30 (SPEC-08, SPEC-01); the favourite places, the doors of `profile.js`, come first. |
| `map.js` | the map of Today with no trip in progress: its credit (behind "ⓘ"), the zoom, and where the commuter is (mock, Piazza Bra, Verona); the map needs a connection; the middle of each city, where a destination falls when the way is drawn from the tester's real position (`cities`). |
| `map_style.js` | the style of that map, as MapLibre reads it: OpenFreeMap's Positron (light grey, vector tiles of OpenStreetMap), its labels in Schibsted Grotesk; the colours of each layer can be changed here |
| `map_glyphs.js` | the letters of the map's labels, Schibsted Grotesk regular and semibold, Latin only, made from `assets/fonts/` |
| `recents.js` | the destinations searched last, newest first, shown under the favourites by the search of Today (`<dest-search>`); mock, real places of `places.js`. |
| `profile.js` | the commuter's set-up (SPEC-01) and trips (SPEC-17): doors, a free list of trips (Milan apartment, office to home, Brescia, Munich) with the one followed today and how often each is made (once, set weekdays, days a week, days a month), whose weekdays are the days of travel, own rules, what makes routes harder (needs), the means preferred for long and short legs, channels, consent to use position. Every screen reads it, so all screens agree. |
| `runs.js` | the runs of the commuter's trips, planned, their real state in each scenario as facts with their source, time and status, and the other ways to make each leg, from public timetables, with how full each is expected to be; they are also the ways out (SPEC-01, SPEC-02, SPEC-05). |
| `scenarios.js` | the scenarios the configurator switches between, and the mock clock of each. |
| `screens.js` | the screens built so far, with their page and specification, for the index and for the links between screens. |
| `sessions.js` | a parking session at the station and a shared bike ride at the Milan end (SPEC-17),  with the return zones near the destination. |
| `stations.js` | the state of the stations on the trip at the hour of travel (SPEC-14): parking and bike places,  staff, light on the walk, lifts; each as a fact with its source and age. |
| `stop.js` | how the commuter is told that their stop is approaching (SPEC-14): minutes before, repeats, the channels that need no looking; the run and the stop come from the trip of the day; shown on Today by `<stop-track>`. |
| `tickets.js` | the tickets held (SPEC-10), bought in the product or entered, the runs or days each can be moved to and the cost; `no_move` when the seller does not allow it; the trips planned with a ticket for each leg (`ticket_trips`: Verona – Milan and Turin – Venice, on two days), shown first on Tickets. |
| `timing.js` | the trip followed today timed at the length each part really takes (SPEC-09): planned and real, with sources; the works announced; the arrival planned, expected and with the works. |
| `ui_text.js` | every interface text of the prototype: titles, labels, buttons, messages, state names.  {name} is filled by the scripts. Another language is another version of this file. |
| `ways.js` | the ways from door to door for a search (SPEC-08): from the Verona home to the Milan apartment, one per kind of means between the cities, each with the means it uses, the length of each leg and the wait before it, who runs it and its line (name and colour), the run of `runs.js` a leg is (`run`, for its stops in the live view), the estimated price of a leg booked and what booking gives (`fare`, `ticket`: QR code, the service's app or paid on the spot; `item`, a car park), approximate points for its map, a short price and, for the services of others, what the search found there, with leave after or arrive by, and for a driven way its road and tolls (SPEC-15); the shapes of the railway and the motorway Verona – Milan (`lines`), followed by the ways on the map of Today; and, for the ways out (SPEC-05), the run they replace and the last way; the ways out themselves are the alternatives of that run in `runs.js`. |

- All data are mock, for one commuter, the Verona–Milan commuter, so that every screen tells the same story.
- Values a specification leaves open are provisional: a comment names the open question (`OQ-…`). The screens, specifications and open questions named in the comments were deleted on 2026-11-18.
- Real client data go into the same file with the same fields; the mock version is kept beside it as `<name>.mock.js`.
