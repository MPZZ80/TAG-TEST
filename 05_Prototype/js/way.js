/*
 * Script: way (page PG-06, Way detail). Shows SPEC-09, the way at the length each part really takes, and how tight
 * its change is; and SPEC-10, booking the way as one journey.
 * The way: ?way=ID of ways.js, or ?trip=ID for a trip of the commuter (the usual trip on Today).
 * Uses the components <page-head>, <route-map> and <way-summary> (with <way-chain>); opened from Today (?dest=), only
 * <home-map> and <way-drawer> with the way (<way-list>, <way-legs>); <way-facts>, <way-actions>, <works-note>, <leg-timing>, <change-tightness>, <usual-delay> and <way-booking>.
 */
(function () {
  const P = Proto, TM = P.T.timing, t = DATA.timing;

  P.shell();
  const main = document.querySelector("main");
  const tripId = P.params.get("trip");
  const way = DATA.ways.search.ways.find(function (w) { return w.id === (P.params.get("way") || (tripId === t.trip ? t.way : null)); });
  const dest = P.params.get("dest"); // opened from the drawer of Today, with the destination chosen there (SPEC-01)
  const real = way && way.id === t.way && !dest; // the real times are recorded for the usual trip only (timing.js)
  // Opened from the drawer of Today: as Today, the map from the top of the phone with the way on it, and the way in the
  // drawer, step by step, with "Back to results" above it (Marco, 2026-12-13). The title for screen readers only.
  if (dest && way) {
    main.classList.add("home", "routing");
    main.appendChild(P.el("h1", "visually-hidden", way.label));
    const map = main.appendChild(document.createElement("home-map"));
    // From and To stay at the top, as on the results (Marco, 2026-12-14): changing either goes back to the results, found
    // again from the new start, or with the search of the destination open.
    const ends = document.createElement("trip-ends");
    ends.setAttribute("to", dest);
    main.appendChild(ends);
    const results = function (extra) { location.href = P.href("today.html", Object.assign({ dest: dest }, extra || {})); };
    main.addEventListener("ends-to", function () { results({ pick: "to" }); });
    main.addEventListener("change", function (e) {
      if (!e.detail || !e.target.closest || e.target.closest("trip-ends") !== ends) return; // <place-field>'s, not an input's
      if (e.detail.kind === "position") { P.setStart(""); P.locate(function () { results(); }, function () { results(); }); }
      else { P.setStart(e.detail.value); results(); }
    });
    const drawer = document.createElement("way-drawer");
    drawer.setAttribute("way", way.id);
    drawer.setAttribute("to", dest);
    main.appendChild(drawer);
    requestAnimationFrame(function () { map.free = { top: ends.offsetTop + ends.offsetHeight, bottom: drawer.offsetHeight + 56 }; map.route(P.realRoute(way, dest) || way.route); }); // to the destination chosen
    return;
  }
  P.head(main, {
    back: tripId ? ["today.html", P.travelDay ? P.T.run.back_today : P.T.run.back_today_off] : ["results.html", TM.back, { from: P.params.get("from") || "", to: P.params.get("to") || "", when: P.params.get("when") || "",
      time: P.params.get("time") || "", exclude: P.params.get("exclude") || "" }],
    title: tripId && P.trip(tripId) ? P.trip(tripId).name : way ? way.label : TM.title,
    intro: TM.intro,
    notes: real ? [] : [["notice", TM.none]] // for another way, the planned times and a note
  });
  // The way on a map, with a card floating over it: departure, the strip, arrival, total time; pulled up, the legs (rule 6).
  if (way) {
    const stage = main.appendChild(P.el("section", "map-stage"));
    const map = document.createElement("route-map");
    map.route = way.route;
    stage.appendChild(map);
    const card = document.createElement("way-summary");
    card.way = way;
    stage.appendChild(card);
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
