# Prototype Scripts

One script per screen, with the same name as its HTML file, plus `common.js` for what several screens share. A screen's script only places web components (`../components/`) and passes them what they need; it builds no markup of its own.

| File | What it does |
| --- | --- |
| `common.js` | Places the configurator bar, `<app-bar>` at the top and `<tab-bar>` at the bottom, and `<page-head>` with `Proto.head`; what the configurator set (from the address or `data/config.js`), and the helpers (`Proto`) the web components use: texts, links that keep the configurator's choices, the state of each leg and of the trip, the next travel day, the state of a run, the facts on which sources disagree, the trips |
| `splash.js` | Fills the splash: logo, payoff, the two ways on (SPEC-01) |
| `profile.js` | Fills the Profile page: `<saved-trips>` as a count and `<profile-summary>`; with `?show=trips`, the saved trips one by one (SPEC-01) |
| `welcome.js` | Fills log in or register, the step chosen on the splash (SPEC-01) |
| `index.js` | The page `review.html`, only on Marco's computer, not published: the notifications of a late and a cancelled run, and the list of the screens |
| `today.js` | Fills the start page, Trips: the map with the search and the next trip, or the trip under way (SPEC-01) |
| `run.js` | Fills the Run page (SPEC-02): the map first, the card over it; opens `<sources-dialog>` |
| `alternative.js` | Fills the page of an alternative and passes the choice to Run and Today (`?choice=`) |
| `trips.js` | Fills the Trips page (SPEC-17): the trips saved in this browser first (`<saved-trips>`, 2026-12-18), then the trips of the mock data; in the test prototype, the saved trips alone |
| `ways.js` | Fills the Ways page (SPEC-08): the search |
| `results.js` | Fills the Ways found page (SPEC-08) from the search in the address; `<way-results>` orders the ways and marks the best |
| `way.js` | Fills the Way detail page (SPEC-09, SPEC-10) |
| `tickets.js` | Fills the Tickets page (SPEC-10, SPEC-11) |
| `alerts.js` | Fills the Alerts page (SPEC-03); where nothing is set up, the notifications of the trip under way (`<trip-notices>`, 2026-12-18) |
| `alert.js` | Fills the page of one notification (SPEC-03) |
| `connection.js` | Fills the Connection page (SPEC-07) |
| `lockscreen.js` | Fills the lock screen with the messages of the scenario |
