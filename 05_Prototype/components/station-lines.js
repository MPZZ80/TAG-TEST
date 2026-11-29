/*
 * Component: <station-lines>
 * Defined in: SPEC-13 (Architecture)
 * Used by: SPEC-13, on Way detail (the stations of the way) and at the top of the Station page (the other stations)
 * Reads: `DATA.stations` (the stations of the trip), each fact as it stands in the scenario; attribute `exclude`: a
 *   station left out (the one shown); attribute `heading`
 * Reacts to: tapping a station, which opens its Station page
 */
(function () {
  const P = Proto, S = P.T.station;

  // <station-lines>: one line per station of the trip: its name, the hour, and how many facilities fail.
  class StationLines extends HTMLElement {
    connectedCallback() {
      const out = this.getAttribute("exclude");
      const list = DATA.stations.filter(function (s) { return s.id !== out; });
      if (!list.length) return;
      this.appendChild(P.el("h2", "", this.getAttribute("heading") || S.of_trip));
      const ul = this.appendChild(P.el("ul", "station-lines"));
      list.forEach(function (s) {
        const failing = ["parking", "bikes", "staff", "light", "lifts"].reduce(function (n, k) {
          return n + s[k].filter(function (f) { return P.stationFact(f).fails; }).length;
        }, 0);
        const li = ul.appendChild(P.el("li"));
        li.appendChild(P.link("station.html", s.name, { station: s.id }));
        li.appendChild(document.createTextNode(" · " + P.fill(S.at, s) + " · "));
        li.appendChild(P.el("span", failing ? "state-late" : "state-on-time", failing ? P.fill(S.failing, { n: failing }) : S.all_well));
      });
    }
  }

  customElements.define("station-lines", StationLines);
})();
