/*
 * Script: way (page PG-06, Way detail). Shows SPEC-09, the way at the length each part really takes, and how tight
 * its change is; and SPEC-10, booking the way as one journey.
 * The way: ?way=ID of ways.js, or ?trip=ID for a trip of the commuter (the usual trip on Today).
 * Uses the components <page-head>, <route-map> and <way-summary> (with <way-chain>), or <way-legs> when opened from Today (?dest=), <way-facts>, <way-actions>, <works-note>, <leg-timing>, <change-tightness>, <usual-delay> and <way-booking>.
 */
(function () {
  const P = Proto, TM = P.T.timing, t = DATA.timing;

  P.shell();
  const main = document.querySelector("main");
  const tripId = P.params.get("trip");
  const way = DATA.ways.search.ways.find(function (w) { return w.id === (P.params.get("way") || (tripId === t.trip ? t.way : null)); });
  const dest = P.params.get("dest"); // opened from the drawer of Today, with the destination chosen there (SPEC-01)
  const real = way && way.id === t.way && !dest; // the real times are recorded for the usual trip only (timing.js)
  P.head(main, {
    back: tripId ? ["today.html", P.travelDay ? P.T.run.back_today : P.T.run.back_today_off] : dest ? ["today.html", P.T.today.back_ways, { dest: dest }] : ["results.html", TM.back, { from: P.params.get("from") || "", to: P.params.get("to") || "", when: P.params.get("when") || "",
      time: P.params.get("time") || "", exclude: P.params.get("exclude") || "" }],
    title: tripId && P.trip(tripId) ? P.trip(tripId).name : way ? way.label : TM.title,
    intro: dest ? null : TM.intro,
    notes: real || dest ? [] : [["notice", TM.none]] // for another way, the planned times and a note
  });
  // The way on a map, with a card floating over it: departure, the strip, arrival, total time; pulled up, the legs (rule 6).
  if (way) {
    const stage = main.appendChild(P.el("section", "map-stage"));
    const map = document.createElement("route-map");
    map.route = way.route;
    stage.appendChild(map);
    // From Today, the way divided into legs as the trip of Today (Marco, 2026-12-13); otherwise the card over the map.
    const card = document.createElement(dest ? "way-legs" : "way-summary");
    card.way = way;
    (dest ? main : stage).appendChild(card);
  }
  // A way found, not a trip of the commuter: take it today, or save it among the trips (SPEC-08).
  if (way && !tripId) {
    const facts = document.createElement("way-facts");
    facts.way = way;
    main.appendChild(facts);
    const actions = document.createElement("way-actions");
    actions.way = way;
    main.appendChild(actions);
  }
  if (real) {
    ["works-note", "leg-timing", "change-tightness"].forEach(function (tag) { main.appendChild(document.createElement(tag)); });
    const usual = document.createElement("usual-delay");
    usual.setAttribute("run", DATA.connections.from_run);
    main.appendChild(usual);
  }
  // Booking the way as one journey (SPEC-10).
  if (way && !way.sold_out) {
    const book = document.createElement("way-booking");
    book.way = way;
    main.appendChild(book);
  }
})();
