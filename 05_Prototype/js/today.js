/*
 * Script: today (page PG-01, Today, the start page). Shows SPEC-04, the trip of the day; with nothing set up,
 * the start page of SPEC-01: the map around the commuter, the search of a destination and the ways to it (no trip in progress).
 * Uses the components <home-map>, <dest-search>, <trip-ends> and <way-drawer> (nothing set up), <page-head>, <today-trip> (with <share-updates> in the box of the arrival),
 * <trip-list> and <first-trip-cta>.
 * Above the trip, only the day of the next trip on a day with no travel; the news of a run is on its leg.
 */
(function () {
  const P = Proto, TD = P.T.today;

  P.shell();
  const main = document.querySelector("main");
  if (!P.travelDay) document.title = TD.title_off; // the page is the next trip on a day with no travel (SPEC-04)

  // A trip started from a way found (?live=<way>&dest=): the map with the way and the commuter on it, and the legs as a
  // carousel above the tab bar, the one where the commuter is in sight (Marco, 2026-12-13).
  const live = P.params.get("live") && DATA.ways.search.ways.find(function (w) { return w.id === P.params.get("live"); });
  if (live) {
    document.title = TD.home_title;
    main.classList.add("home", "routing");
    main.appendChild(P.el("h1", "visually-hidden", P.fill(TD.live_label, { to: P.params.get("dest") || "" })));
    P.setActive({ way: live.id, dest: P.params.get("dest") || "" }); // under way: Today says so, with a way back into it
    // Back to where the trip was started (Marco, 2026-12-14): the trip saved or the way it was started from ("Back to
    // trip details"), otherwise the search ("Back to search", from the pill of the trip in progress).
    const from = P.params.get("from"), dest = P.params.get("dest") || "";
    const back = main.appendChild(from === "trip" ? P.link("save.html", TD.back_details, { trip: P.params.get("trip") })
      : from === "way" ? P.link("way.html", TD.back_details, { way: live.id, dest: dest }) : P.link("today.html", TD.back_search));
    back.classList.add("next-trip", "live-back");
    back.insertBefore(P.el("span", "back-arrow", "←"), back.firstChild).setAttribute("aria-hidden", "true");
    const lmap = main.appendChild(document.createElement("home-map"));
    // From the real position, the dot stays where the tester is; otherwise it goes to the leg of the mock way.
    // From a start typed or the real position, the dot stays there; otherwise it goes to the leg of the mock way.
    const real = P.realRoute(live, P.params.get("dest")), here = !P.scenario.setup && (P.start() ? P.placeOf(P.start()) : P.realHere());
    if (here) requestAnimationFrame(function () { lmap.place(here.lat, here.lon); });
    main.addEventListener("live-at", function (e) { if (e.detail && (e.detail.real || !here)) lmap.place(e.detail.lat, e.detail.lon); });
    // The leg in sight, zoomed on (Marco, 2026-12-14); not when the way drawn is a road to a place the mock way does not reach.
    main.addEventListener("live-leg", function (e) { if (!real) lmap.fit(box.legPoints(e.detail)); });
    const box = document.createElement("trip-live");
    box.setAttribute("way", live.id);
    box.setAttribute("to", P.params.get("dest") || "");
    main.appendChild(box);
    requestAnimationFrame(function () {
      lmap.free = { top: 72, bottom: box.offsetHeight + 16 };
      lmap.route(real || live.route);
      if (!real && box.legPoints) lmap.fit(box.legPoints(box.current)); // the leg under way first
    });
    return;
  }

  // No trip in progress (for now: nothing set up, as at the end of the registration): the map from the top of the
  // phone, no band, and "Search destination" at the bottom beside the button back to the position (Marco, 2026-12-13).
  // A destination chosen: From and To at the top, the ways found in a drawer from the bottom, the way chosen on the map
  // between them. The title for screen readers only.
  if (!P.scenario.setup) {
    document.title = TD.home_title;
    main.classList.add("home");
    main.appendChild(P.el("h1", "visually-hidden", TD.home_title));
    const map = main.appendChild(document.createElement("home-map"));
    const search = main.appendChild(document.createElement("dest-search"));
    main.appendChild(document.createElement("next-trip")); // the next trip saved, or the saved trips, by the profile
    let ends = null, drawer = null;
    function clear() {
      if (ends) ends.remove();
      if (drawer) drawer.remove();
      ends = drawer = null;
      main.classList.remove("routing");
      map.route(null);
    }
    main.addEventListener("destination", function (e) {
      clear();
      main.classList.add("routing");
      ends = document.createElement("trip-ends");
      ends.setAttribute("to", e.detail.text);
      main.appendChild(ends);
      drawer = document.createElement("way-drawer");
      drawer.setAttribute("to", e.detail.text);
      main.appendChild(drawer);
      const h = !P.scenario.setup && P.realHere(); // the blue dot, once the position is known (it may come only now)
      if (h) map.place(h.lat, h.lon);
      // No start yet: the map on the destination alone, its pin, until the start is known (Marco, 2026-12-14).
      const d = P.needStart() && P.placeOf(e.detail.text);
      if (d) requestAnimationFrame(function () { map.free = { top: ends.offsetTop + ends.offsetHeight, bottom: drawer.offsetHeight }; map.route([d]); });
      if (e.detail.kind) ends.toButton.focus(); // chosen in the search, not on coming back
    });
    // The way chosen in the drawer on the map, in the part left free by the box at the top and the drawer.
    main.addEventListener("way-choose", function (e) {
      if (!drawer) return;
      const top = ends ? ends.offsetTop + ends.offsetHeight : 0;
      map.free = { top: top, bottom: drawer.offsetHeight };
      map.route(e.detail.way ? P.realRoute(e.detail.way, ends.getAttribute("to")) || e.detail.way.route : null); // to the destination chosen
    });
    main.addEventListener("ends-to", function (e) { search.open(e.detail.button); });
    // The start (Marco, 2026-12-14): a place chosen in From is kept for the visit; "Your position" asks the browser; the
    // drawer's "Use my position" sends start-change. Then the ways are found again from there.
    function again() { if (ends) main.dispatchEvent(new CustomEvent("destination", { detail: { text: ends.getAttribute("to") } })); }
    main.addEventListener("start-change", again);
    main.addEventListener("change", function (e) {
      if (!ends || !e.detail || !e.target.closest || e.target.closest("trip-ends") !== ends) return; // <place-field>'s, not an input's
      if (e.detail.kind === "position") { P.setStart(""); P.locate(again, again); }
      else { P.setStart(e.detail.value); again(); }
    });
    // A day or hour chosen: the ways found again for it (common.js moves them), the destination kept.
    main.addEventListener("when-change", function () { location.href = P.href("today.html", { dest: ends.getAttribute("to") }); });
    // Back from a way opened in the drawer: the destination chosen again (?dest=).
    if (P.params.get("dest")) main.dispatchEvent(new CustomEvent("destination", { detail: { text: P.params.get("dest") } }));
    if (ends && P.params.get("pick") === "to") search.open(ends.toButton); // To pressed on Way detail: the search open
    return;
  }

  // Not a travel day: the trip shown is the next travel day's, headed by when it is (SPEC-04, When things go wrong).
  const next = !P.travelDay ? P.nextTravelDay() : null;
  P.head(main, { title: P.travelDay ? TD.title : TD.title_off,
    notes: next ? [["state", P.fill(TD.next_trip, { weekday: next.weekday, date: next.date, when: next.n === 1 ? TD.tomorrow : P.fill(TD.in_days, next) })]] : [] });

  // Nothing in front of the trip: it comes first, leg by leg; the other trips under it, in a section of their own (SPEC-17).
  const followed = P.followedTrip();
  const trip = document.createElement("today-trip");
  trip.setAttribute("trip", followed.id);
  main.appendChild(trip);
  const others = document.createElement("trip-list");
  others.setAttribute("heading", P.T.run.other_trips);
  others.setAttribute("exclude", followed.id);
  main.appendChild(others);
})();
