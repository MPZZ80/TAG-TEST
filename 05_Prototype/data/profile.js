/*
 * Dataset: profile
 * What it holds: the commuter's set-up (SPEC-01): doors, trips and how often each is made, own rules,
 *   needs on the way, channels, consent to use position. Every screen reads it, so all screens agree.
 * Used by: setup.html and every other screen
 * Fields: persona, account{first_name, last_name, email}, doors[{id, name, place}], trips[{id, name, from, to, monitored, repeat{kind, days[], n, date}, legs[{mode, from, to, run, operator, line, colour, minutes, stage, route[{name, lat, lon}]}]}],
 *   own_rules{min_change, per_station[{station, minutes}], margin, max_changes, own_leg},
 *   needs{access[]}, preferences{long[], short[]}, channels[], position
 * Source: mock
 * Updated: 2026-11-30
 */
window.DATA = window.DATA || {};
DATA.profile = {
  persona: "The Verona–Milan commuter",
  // the account of the mock commuter, entered at registration (SPEC-01, Account and first opening); an invented person
  account: { first_name: "Alex", last_name: "Bianchi", email: "alex.bianchi@example.com" },
  doors: [
    // the places of the doors are entered in the set-up; these are mock
    { id: "home",   name: "Home",   place: "Verona, San Massimo" },
    { id: "apartment", name: "Milan apartment", place: "Milan, near Loreto" },
    { id: "office", name: "Office", place: "Milan, Via Vittor Pisani" },
    { id: "client", name: "Client", place: "Brescia, Via Gramsci" },
    { id: "munich", name: "Munich", place: "Munich, near Marienplatz" }
  ],
  // a free list of trips door to door; the commuter chooses which to monitor (SPEC-17).
  // repeat: how often the trip is made, asked when it is set up (SPEC-01, Initial set-up, step 3; Marco, 2026-11-29):
  //   kind "once" on a date; "days" on set weekdays; "week" n days a week, which ones vary; "month" n days a month.
  //   The days of travel of the trip followed are its weekdays (alerts, Today); how often, the fare (SPEC-11).
  // operator, line, colour: the leg's mark and line badge, as in the ways found (<way-chain>); left out where the data has none
  trips: [
    { id: "T1", name: "Verona to Milan apartment", from: "home", to: "apartment", monitored: true, repeat: { kind: "days", days: ["Tuesday", "Wednesday"] },
      legs: [
        { mode: "car",         from: "Home",                to: "Verona Porta Nuova", minutes: 15, stage: "first mile",
          route: [{ name: "Home", lat: 45.4378, lon: 10.9403 }, { name: "Ring road", lat: 45.4330, lon: 10.9600 }, { name: "Verona Porta Nuova", lat: 45.4290, lon: 10.9825 }] },
        { mode: "train",       from: "Verona Porta Nuova",  to: "Milano Centrale",    run: "HS9707",  operator: "trenitalia", line: "FR", colour: "#c8102e", stage: "main leg" },
        { mode: "underground", from: "Milano Centrale FS",  to: "Loreto",             run: "M2-0912", operator: "atm", line: "2", colour: "#1a7f3c", stage: "transfer" },
        { mode: "walk",        from: "Loreto",              to: "Milan apartment",    minutes: 5,  stage: "last mile",
          route: [{ name: "Loreto", lat: 45.4858, lon: 9.2160 }, { name: "Via Padova", lat: 45.4874, lon: 9.2186 }, { name: "Milan apartment", lat: 45.4889, lon: 9.2205 }] }
      ] },
    { id: "T2", name: "Office to home", from: "office", to: "home", monitored: false, repeat: { kind: "days", days: ["Wednesday"] },
      legs: [
        { mode: "walk",        from: "Office",             to: "Repubblica",         minutes: 6,  stage: "first mile" },
        { mode: "underground", from: "Repubblica",         to: "Milano Centrale",    run: "M3-1722", stage: "transfer" },
        { mode: "train",       from: "Milano Centrale",    to: "Verona Porta Nuova", run: "HS9722",  operator: "trenitalia", line: "FR", colour: "#c8102e", stage: "main leg" },
        { mode: "lift",        from: "Verona Porta Nuova", to: "Home",               minutes: 15, stage: "last mile" }
      ] },
    // a client visit about once a month
    { id: "T3", name: "Home to the client in Brescia", from: "home", to: "client", monitored: false, repeat: { kind: "month", n: 1 },
      legs: [
        { mode: "lift",        from: "Home",               to: "Verona Porta Nuova", minutes: 15, stage: "first mile" },
        { mode: "train",       from: "Verona Porta Nuova", to: "Brescia",            run: "RE2614",  operator: "trenitalia", line: "RV", colour: "#1a6e3a", stage: "main leg" },
        { mode: "walk",        from: "Brescia",            to: "Client",             minutes: 12, stage: "last mile" }
      ] },
    // a trip abroad about once a month, across the Brenner (Marco, 2026-11-30)
    { id: "T4", name: "Home to Munich", from: "home", to: "munich", monitored: false, repeat: { kind: "month", n: 1 },
      legs: [
        { mode: "car",         from: "Home",               to: "Verona Porta Nuova", minutes: 15, stage: "first mile",
          route: [{ name: "Home", lat: 45.4378, lon: 10.9403 }, { name: "Ring road", lat: 45.4330, lon: 10.9600 }, { name: "Verona Porta Nuova", lat: 45.4290, lon: 10.9825 }] },
        { mode: "train",       from: "Verona Porta Nuova", to: "München Hbf",        run: "EC84",    stage: "main leg" },
        { mode: "train",       from: "München Hbf",        to: "Marienplatz",        run: "S3-1512", stage: "transfer" },
        { mode: "walk",        from: "Marienplatz",        to: "Munich",             minutes: 4,  stage: "last mile",
          route: [{ name: "Marienplatz", lat: 48.1372, lon: 11.5755 }, { name: "Munich", lat: 48.1360, lon: 11.5790 }] }
      ] }
  ],
  own_rules: {
    min_change: 8,                                         // minutes, default for every station
    per_station: [{ station: "Milano Centrale", minutes: 10 }],
    margin: 10,                                            // minutes kept at the door
    max_changes: 2,
    own_leg: "Car from home to Verona Porta Nuova"
  },
  // what makes some routes harder for the commuter, asked as needs, not conditions (SPEC-01, Initial set-up); none in this mock
  needs: { access: [] },
  // the means preferred for the long legs, between cities, and for the short ones, in a city; the ways found follow them
  preferences: { long: ["high_speed", "regional"], short: ["car", "underground", "tram"] },
  channels: ["Notification on the phone"],
  // consent to use position: off by default in the set-up (SPEC-01); given in this mock, so that the legs follow the
  // commuter's position (set by the configurator, config.js); without it, how legs move on is open (OQ-37)
  position: true
};
