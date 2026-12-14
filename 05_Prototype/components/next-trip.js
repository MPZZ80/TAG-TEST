/*
 * Component: <next-trip>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress)
 * Used by: SPEC-01, Today (PG-01), at the top of the map, left of the profile (Marco, 2026-12-13)
 * Reads: the trips saved in this browser (`Proto.savedTrips()`), the day of the scenario
 * Holds: on a travel day, with a trip under way (`Proto.activeTrip()`), in place of the rest, "Trip in progress · <destination>", which
 *   opens it (today.html?live=&dest=, its Back to the search; Marco, 2026-12-14); with a trip planned, "Next trip · <day> · <name>", which opens that saved trip (save.html?trip=); with none planned,
 *   nothing: the saved trips are in Profile (Marco, 2026-12-14).
 *   Under it, a second pill, with a yellow triangle, when a leg of that trip has a problem in the scenario (Late,
 *   Cancelled): "High-speed 9707 late 18 min", which opens the trip of that day (save.html?trip=&on=; Marco, 2026-12-14);
 *   switched to another way for that day, the trip pill opens the trip of that day too
 * Reacts to: tapping it
 */
(function () {
  const P = Proto, TD = P.T.today;

  class NextTrip extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const self = this;
      // Drawn again when a leg of the trip under way is cancelled (the test, Marco, 2026-12-14).
      if (!this.listening) { this.listening = true; document.addEventListener("trip-problem", function () { self.textContent = ""; self.connectedCallback(); }); }
      // On a day with no travel, the next trip, never a trip in progress (Marco, 2026-12-14).
      const active = P.travelDay && P.activeTrip();
      if (active) {
        const go = this.appendChild(P.link("today.html", "", { live: active.way, dest: active.dest }));
        go.classList.add("next-trip");
        const row = go.appendChild(P.el("span", "next-head"));
        row.insertAdjacentHTML("afterbegin", P.icon("map-marker-path"));
        row.appendChild(P.el("span", "", P.fill(TD.active_trip, { to: active.dest.split(",")[0] })));
        // A leg of it that can no longer be made (the test): the alert pill under it, to the trip of today.
        const w = DATA.ways.search.ways.find(function (x) { return x.id === active.way; });
        const problem = w && w.legs.map(function (l, i, legs) { return P.legProblem(l, i, legs); }).filter(Boolean)[0];
        if (problem) {
          const alert = this.appendChild(P.link("save.html", "", { trip: "active", on: DATA.clock.iso }));
          alert.classList.add("next-trip", "next-alert");
          const r = alert.appendChild(P.el("span", "next-head"));
          r.insertAdjacentHTML("afterbegin", P.icon("alert"));
          r.appendChild(P.el("span", "", problem.text));
        } else this.appendChild(P.onTimeBadge()); // no problem: "On time" (Marco, 2026-12-14)
        return;
      }
      const trips = P.savedTrips();
      if (!trips.length) return;
      const next = trips.map(function (t) { return { t: t, d: P.nextDay(t.repeat, t.done) }; }).filter(function (x) { return x.d; })
        .sort(function (a, b) { return a.d - b.d; })[0];
      // The next trip planned, which opens that trip, its way with its own runs (save.html?trip=); with none planned,
      // nothing: the saved trips are in Profile (Marco, 2026-12-14).
      if (!next) return;
      // The trip of that day: its way (or the one switched to for that day) and the problems on its legs.
      const iso = next.d.toISOString().slice(0, 10);
      const way = DATA.ways.search.ways.find(function (w) { return w.id === P.tripWay(next.t, iso); });
      const problems = way ? way.legs.map(function (l, i, legs) { return P.legProblem(l, i, legs); }).filter(Boolean) : [];
      const dayPage = { trip: next.t.id, on: iso, from: "map" }; // the trip of that day, its Back to the map
      // Switched for that day: the trip of that day; otherwise the trip saved (Marco, 2026-12-14).
      const a = P.link("save.html", "", next.t.switch && next.t.switch.day === iso ? dayPage : { trip: next.t.id, from: "map" });
      a.classList.add("next-trip");
      // The icon and the words in one row that wraps, the icon beside the first words (Marco, 2026-12-13, Doubt 36).
      const head = a.appendChild(P.el("span", "next-head"));
      head.insertAdjacentHTML("afterbegin", P.icon("calendar-today"));
      head.appendChild(P.el("span", "", P.fill(TD.next_saved, { day: next.t.done ? TD.next_week : P.dayName(next.d), to: next.t.name })));
      this.appendChild(a);
      // A problem on a leg of that trip: a second pill right under it, with a yellow triangle, which opens the trip of
      // that day, where alternatives are searched (Marco, 2026-12-14). Its own pill, not a line inside the trip's.
      if (problems.length) {
        const alert = this.appendChild(P.link("save.html", "", dayPage));
        alert.classList.add("next-trip", "next-alert");
        const row = alert.appendChild(P.el("span", "next-head"));
        row.insertAdjacentHTML("afterbegin", P.icon("alert"));
        row.appendChild(P.el("span", "", problems.map(function (x) { return x.text; }).join(" · ")));
      } else this.appendChild(P.onTimeBadge()); // no problem: "On time" (Marco, 2026-12-14)
    }
  }

  customElements.define("next-trip", NextTrip);
})();
