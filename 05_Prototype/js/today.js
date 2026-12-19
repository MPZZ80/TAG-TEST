/*
 * Script: today (page PG-01, Trips, the start page). Shows SPEC-01: the map around the commuter, the search of a
 * destination and the ways to it, the next trip planned at the top; or the trip under way (?live=). In every scenario:
 * the page of the trip of today (SPEC-04, <today-trip>) was removed on 2026-12-14 (Marco).
 * Uses the components <home-map>, <dest-search>, <next-trip>, <trip-ends>, <way-drawer> and <trip-live>.
 */
(function () {
  const P = Proto, TD = P.T.today;

  P.shell();
  const main = document.querySelector("main");

  // A trip started from a way found (?live=<way>&dest=): the map with the way and the commuter on it, and the legs as a
  // carousel above the tab bar, the one where the commuter is in sight (Marco, 2026-12-13).
  const live = P.params.get("live") && DATA.ways.search.ways.find(function (w) { return w.id === P.params.get("live"); });
  if (live) {
    document.title = TD.home_title;
    main.classList.add("home", "routing");
    main.appendChild(P.el("h1", "visually-hidden", P.fill(TD.live_label, { to: P.params.get("dest") || "" })));
    // Under way: Today says so, with a way back into it. The same trip opened again keeps what is known of it (when it
    // started, a leg cancelled in the test, a way switched to); another starts again (Marco, 2026-12-14).
    const was = P.activeTrip();
    if (!was || was.way !== live.id || was.dest !== (P.params.get("dest") || "")) P.setActive({ way: live.id, dest: P.params.get("dest") || "", from: P.start(), started: Date.now() });
    P.scheduleProblem(); // the test: a leg cancelled 5 seconds after the start
    // Back to where the trip was started (Marco, 2026-12-14): the trip saved or the way it was started from ("Back to
    // trip details"), otherwise the search ("Back to search", from the pill of the trip in progress).
    const from = P.params.get("from"), dest = P.params.get("dest") || "";
    const back = main.appendChild(from === "trip" ? P.link("save.html", TD.back_details, Object.assign({ trip: P.params.get("trip") }, P.params.get("via") === "map" ? { from: "map" } : {}))
      : from === "way" ? P.link("way.html", TD.back_details, { way: live.id, dest: dest }) : P.link("today.html", TD.back_search));
    back.classList.add("next-trip", "live-back");
    back.insertBefore(P.el("span", "back-arrow", "←"), back.firstChild).setAttribute("aria-hidden", "true");
    // A leg that can no longer be made (Marco, 2026-12-14: the test, a leg cancelled 5 seconds after the start): under
    // Back, a red card (Marco, 2026-12-18; yellow before), a triangle, what happened, a line that says what it means, and the way out at once,
    // "Search for alternatives", with "See the trip" beside it; announced to screen readers and, on a phone, a vibration
    // (Marco, 2026-12-16, test finding #4: the small white pill was not noticed, "se non ci sono le iconcine io non leggo").
    // Announced (role="alert") and the phone vibrating only when the problem happens (the event); on opening the page
    // with the trip already broken, a section named by its title, found by heading, not read again (Doubt 38, Marco,
    // 2026-12-16).
    function alertPill(e) {
      if (main.querySelector(".live-alert")) return;
      const problem = live.legs.map(P.legProblem).filter(Boolean)[0];
      // Closed with its X, it stays closed for this trip and this problem (Marco, 2026-12-18); the problem stays on the leg.
      const act = P.activeTrip(), shut = problem && [live.id, act && act.started, problem.text].join("|");
      const ok = main.querySelector(".live-ok");
      if (!problem) { // no problem: "On time" in its place (Marco, 2026-12-14)
        if (!ok) main.appendChild(P.onTimeBadge()).classList.add("live-ok");
        return;
      }
      if (ok) ok.remove();
      try { if (sessionStorage.getItem("commute.alert_closed") === shut) return; } catch (x) {}
      const a = main.appendChild(P.el("section", "live-alert"));
      const head = a.appendChild(P.el("h2", "live-alert-title"));
      head.id = "live-alert-title";
      if (e) a.setAttribute("role", "alert");
      else a.setAttribute("aria-labelledby", head.id);
      head.insertAdjacentHTML("afterbegin", P.icon("alert"));
      head.appendChild(P.el("span", "", problem.text));
      a.appendChild(P.el("p", "live-alert-text", TD.alert_text));
      const acts = a.appendChild(P.el("div", "live-alert-actions"));
      acts.appendChild(P.link("today.html", TD.search_alts, { dest: dest, exclude: live.id, switch: "active" })).className = "button button-small";
      acts.appendChild(P.link("save.html", TD.alert_trip, { trip: "active", on: DATA.clock.iso })).className = "button button-small button-secondary";
      const close = a.appendChild(P.el("button", "button-tertiary live-alert-close"));
      close.type = "button";
      close.setAttribute("aria-label", P.T.common.close_alert);
      close.insertAdjacentHTML("afterbegin", P.icon("close"));
      close.addEventListener("click", function () {
        try { sessionStorage.setItem("commute.alert_closed", shut); } catch (x) {}
        a.remove();
        const legs = main.querySelector(".live-track");
        if (legs) legs.focus(); // the focus not lost with the button: on the legs, where the problem stays
      });
      if (e && navigator.vibrate) navigator.vibrate([200, 100, 200]);
    }
    alertPill();
    document.addEventListener("trip-problem", alertPill);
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
  // Every scenario, the travel days of the mock commuter too (Marco, 2026-12-14): the page of the trip of today is gone.
  {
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
      if (!P.params.get("switch")) P.keepPlan({ file: "today.html", q: { dest: e.detail.text } }); // the tab Plan comes back to these results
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
    // A day or hour chosen: the ways found again for it (common.js moves them), the destination kept, and in the search of
    // alternatives the switch and the way replaced too (Marco, 2026-12-16, test finding #3: without them the way picked
    // started a new trip, which broke again, in a loop).
    main.addEventListener("when-change", function () { location.href = P.href("today.html", P.withSwitch({ dest: ends.getAttribute("to") })); });
    // Back from a way opened in the drawer: the destination chosen again (?dest=).
    if (P.params.get("dest")) main.dispatchEvent(new CustomEvent("destination", { detail: { text: P.params.get("dest") } }));
    if (ends && P.params.get("pick") === "to") search.open(ends.toButton); // To pressed on Way detail: the search open
    return;
  }
})();
