/*
 * Component: <next-trip>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress)
 * Used by: SPEC-01, Today (PG-01), at the top of the map, left of the profile (Marco, 2026-12-13)
 * Reads: the trips saved in this browser (`Proto.savedTrips()`), the day of the scenario
 * Holds: on a travel day, with a trip under way (`Proto.activeTrip()`), in place of the rest, "Trip in progress · <destination>", which
 *   opens it (today.html?live=&dest=, its Back to the search; Marco, 2026-12-14); with a trip planned, "Next trip · <day> · <name>", which opens that saved trip (save.html?trip=); with none planned,
 *   nothing: the saved trips are in Profile (Marco, 2026-12-14).
 *   Under it, in the scenario Late only (Marco, 2026-12-14), what the commuter should know before that trip: the works announced on the railway its way takes
 *   (`DATA.timing.works`), "Line works from <day>"
 * Reacts to: tapping it
 */
(function () {
  const P = Proto, TD = P.T.today;

  class NextTrip extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      // On a day with no travel, the next trip, never a trip in progress (Marco, 2026-12-14).
      const active = P.travelDay && P.activeTrip();
      if (active) {
        const go = this.appendChild(P.link("today.html", "", { live: active.way, dest: active.dest }));
        go.classList.add("next-trip");
        const row = go.appendChild(P.el("span", "next-head"));
        row.insertAdjacentHTML("afterbegin", P.icon("map-marker-path"));
        row.appendChild(P.el("span", "", P.fill(TD.active_trip, { to: active.dest.split(",")[0] })));
        return;
      }
      const trips = P.savedTrips();
      if (!trips.length) return;
      const next = trips.map(function (t) { return { t: t, d: P.nextDay(t.repeat) }; }).filter(function (x) { return x.d; })
        .sort(function (a, b) { return a.d - b.d; })[0];
      // The next trip planned, which opens that trip, its way with its own runs (save.html?trip=); with none planned,
      // nothing: the saved trips are in Profile (Marco, 2026-12-14).
      if (!next) return;
      const a = P.link("save.html", "", { trip: next.t.id, from: "map" }); // its Back comes back to the map (Marco, 2026-12-14)
      a.classList.add("next-trip");
      // The icon and the words in one row that wraps, the icon beside the first words (Marco, 2026-12-13, Doubt 36).
      const head = a.appendChild(P.el("span", "next-head"));
      head.insertAdjacentHTML("afterbegin", P.icon("calendar-today"));
      head.appendChild(P.el("span", "", P.fill(TD.next_saved, { day: P.dayName(next.d), to: next.t.name })));
      // What to know before that trip (Marco, 2026-12-13): works announced on the railway its way takes (timing.js).
      const way = DATA.ways.search.ways.find(function (w) { return w.id === next.t.way; });
      // Only in the scenario Late (Marco, 2026-12-14: not On time).
      if (P.scenarioKey === "late" && way && DATA.timing && DATA.timing.works && way.route.some(function (p) { return p.line === "rail_vr_mi"; })) {
        const warn = a.appendChild(P.el("span", "next-warn", P.fill(TD.next_works, { from: DATA.timing.works.from.replace(/^(\w{3})\w*/, "$1") })));
        warn.insertAdjacentHTML("afterbegin", P.icon("alert"));
        a.classList.add("has-warn");
      }
      this.appendChild(a);
    }
  }

  customElements.define("next-trip", NextTrip);
})();
