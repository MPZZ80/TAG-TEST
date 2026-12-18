# Prototype Screens

**Archived on 2026-12-18** (Marco): the screens of the prototype in the NYCTA look, with Schibsted Grotesk, moved here from `05_Prototype/html/` when the Hanken Grotesk copy `../../hairline_prototype/` was kept. The paths of the pages point two folders up, so they still open.

One HTML file per screen; `index.html` is the entry point. Each file loads the style, the data files it needs, `../../js/common.js`, the components it uses from `../../components/`, and its own script. `data/config.js` is loaded before the other data that depend on it; the configurator sits at the top of every screen built with the app bar.

| File | Screen | Page | Specification |
| --- | --- | --- | --- |
| `splash.html` | The splash: a placeholder logo, the name and the payoff, then "Create an account" and "Log in" at the bottom | PG-19 Splash | SPEC-01 |
| `welcome.html` | Log in or create an account, as chosen on the splash; after registering, a payment method (fake card or PayPal) or skip, then the set-up | PG-20 Log in or register | SPEC-01 |
| `index.html` | The starting point: a notification from the app; opening it lands on the Run page. Below, all screens for review | — | SPEC-02 (the message) |
| `today.html` | The start page (the tab Trips), in every scenario (Marco, 2026-12-14: the page of the trip of today removed): the map around the commuter (blue dot, button back to the position) with "Search destination" at its bottom, then From and To at the top and the ways to the destination in a drawer, each opening its detail, the first way on the map; "Next trip" at the top; with `?live=`, the trip started, its legs to swipe above the tab bar | PG-01 Today | SPEC-04, SPEC-01 (start page) |
| `run.html` | One leg: the real state of its run with its stops and, when it fails, its alternatives; or its means and time; `?trip=` and `?leg=` (or `?run=`) choose the leg | PG-02 Run | SPEC-02; SPEC-05 (when the run is cancelled, its alternatives are the ways out, with the last way) |
| `alternative.html` | One alternative for a leg that is late or cancelled: details, a sketch of its route, the trip with it, and "Choose this way"; `?run=`, `?alt=`, `?trip=` | PG-17 Alternative | SPEC-02 |
| `lockscreen.html` | A fake lock screen of a phone with the messages of the scenario, and the card of the leg under way when the configurator puts the commuter on a leg, each opening its page; reached from the configurator; not a page of the product | — | SPEC-01 (messages outside the product) |
| `trips.html` | The commuter's trips, each with its legs as the chain of means and how often it is made; "Edit" by each name, to `trip.html`; the one followed today marked, "Follow today" on the others (not kept); "Add a trip" beside the line under the title, to the set-up | PG-16 Trips | SPEC-17 |
| `trip.html` | Edit trip: the name in a field, the way with "Change the way" (to Ways with its doors), how often, "Save"; "Delete this trip" at the bottom, asked first (not kept); `?trip=` | PG-22 Edit trip | SPEC-17 |
| `profile.html` | Everything entered at registration and in the set-up, one card each with "Change" to its step; reached from the profile icon at the top right | PG-21 Profile | SPEC-01 |
| `ways.html` | Every way door to door: the search (two places, day, leave after or arrive by, the means of transport, all included); "Search" opens `results.html` | PG-05 Ways | SPEC-08 |
| `results.html` | Ways found: one compact row per way on a shared time axis (legs with means and distance, times, length, price), the best for the commuter first with why, what was found inside BlaBlaCar or Lime; each row opens Way detail; `?from=&to=&when=&time=&exclude=` | PG-18 Ways found | SPEC-08 |
| `way.html` | Way detail: the trip at the length each part really takes, the arrival planned, expected and with the works, how tight the change is against the commuter's rule; booking the way as one journey; for a way found, its facts and "Take this way today" or "Save to your trips"; opened from the drawer of Today, made as Today: the map with the way and a drawer with the way step by step, "Back to results", Start, Save and Book | PG-06 Way detail | SPEC-09, SPEC-10, SPEC-08 |
| `save.html` | Save a trip: the way as in the results, an optional name, an optional day or repeat, "Save"; `?way=&dest=` for a way to save, `?trip=` for a trip saved (also Delete and Start) | PG-23 Save a trip | SPEC-01 |
| `book.html` | Book a trip: what is booked leg by leg with estimated prices, the payment method, "Confirm and pay"; then "Booked", "See your tickets", "Start the trip"; `?way=&dest=` | PG-24 Book a trip | SPEC-01 |
| `tickets.html` | Tickets: the trips with tickets, each opening its tickets leg by leg (`?trip=`; a single trip at once), each ticket opening its QR code; nothing else | PG-07 Tickets | SPEC-10, SPEC-01 |
| `alerts.html` | Alerts on the usual trip: the notifications (a leg late or cancelled in the scenario, works and strikes announced), one card each with "See more", a red dot on those not read (the settings are on Profile, Notifications); with nothing set up, the way to make a first trip | PG-13 Alerts | SPEC-03 |
| `alert.html` | One notification (`?id=`), from "See more": its title, the whole text, the trips affected, when it was sent; opening it marks it read | PG-13 Alerts | SPEC-03 |
| `connection.html` | The connection ahead: whether the change at Milano Centrale still holds with the delay of now, what is left over against the commuter's own rule, the next connection that holds and the new arrival at the door; with the run cancelled, the way to the ways out | PG-03 Connection | SPEC-07 |

- Screens are built one specification at a time, from `../../../04_Specifications/`. Links to screens not built yet show as plain text.
