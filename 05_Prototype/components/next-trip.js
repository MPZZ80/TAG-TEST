/*
 * Component: <next-trip>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress)
 * Used by: SPEC-01, Today (PG-01), at the top of the map, left of the profile (Marco, 2026-12-13)
 * Reads: the trips saved in this browser (`Proto.savedTrips()`), the day of the scenario
 * Holds: with a trip planned, "Next trip · <day> · <name>", which opens the saved trip (save.html?trip=); with trips saved and none planned, "Saved trips (n)", which opens them in Profile; with none, nothing.
 *   The place for what the commuter should know about that trip before it, such as works on the line (to be designed)
 * Reacts to: tapping it
 */
(function () {
  const P = Proto, TD = P.T.today;

  class NextTrip extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const trips = P.savedTrips();
      if (!trips.length) return;
      const next = trips.map(function (t) { return { t: t, d: P.nextDay(t.repeat) }; }).filter(function (x) { return x.d; })
        .sort(function (a, b) { return a.d - b.d; })[0];
      const a = next ? P.link("save.html", P.fill(TD.next_saved, { day: P.dayName(next.d), to: next.t.name }), { trip: next.t.id })
        : P.link("profile.html", P.fill(TD.saved_count, { n: trips.length }));
      if (!next) a.href += "#saved";
      a.classList.add("next-trip");
      a.insertAdjacentHTML("afterbegin", P.icon(next ? "calendar-today" : "star"));
      this.appendChild(a);
    }
  }

  customElements.define("next-trip", NextTrip);
})();
