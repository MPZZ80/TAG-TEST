# Prototype Scripts

One script per screen, with the same name as its HTML file, plus `common.js` for what several screens share. A screen's script only places web components (`../components/`) and passes them what they need; it builds no markup of its own.

| File | What it does |
| --- | --- |
| `common.js` | Places the configurator bar, `<app-bar>` at the top and `<tab-bar>` at the bottom, and `<page-head>` with `Proto.head`; what the configurator set (from the address or `data/config.js`), and the helpers (`Proto`) the web components use: texts, links that keep the configurator's choices, the state of each leg and of the trip, the next travel day, the state of a run, the facts on which sources disagree, the trips |
| `splash.js` | Fills the splash: logo, payoff, the two ways on (SPEC-01) |
| `profile.js` | Fills the Profile page: `<profile-summary>` (SPEC-01) |
| `welcome.js` | Fills log in or register, the step chosen on the splash (SPEC-01) |
| `index.js` | The starting point: the notifications of a late and a cancelled run, and the list of the screens |
| `today.js` | Fills the Today page (SPEC-04, and the start page of SPEC-01) |
| `run.js` | Fills the Run page (SPEC-02): the map first, the card over it; opens `<sources-dialog>` |
| `alternative.js` | Fills the page of an alternative and passes the choice to Run and Today (`?choice=`) |
| `trips.js` | Fills the Trips page (SPEC-17) |
| `ways.js` | Fills the Ways page (SPEC-08): the search |
| `results.js` | Fills the Ways found page (SPEC-08) from the search in the address; `<way-results>` orders the ways and marks the best |
| `setup.js` | Fills the Set-up page (SPEC-01) with `<setup-flow>` |
| `way.js` | Fills the Way detail page (SPEC-09, SPEC-10) |
| `tickets.js` | Fills the Tickets page (SPEC-10, SPEC-11) |
| `claims.js` | Fills the Claims page (SPEC-12) |
| `alerts.js` | Fills the Alerts page (SPEC-03) |
| `connection.js` | Fills the Connection page (SPEC-07) |
| `lockscreen.js` | Fills the lock screen with the messages of the scenario |
