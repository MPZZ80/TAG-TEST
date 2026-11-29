/*
 * Component: <station-alert>
 * Defined in: SPEC-13 (Architecture)
 * Used by: SPEC-13, on Today, on the leg that reaches a station
 * Reads: the leg set with .leg ({mode, to}); the station of `DATA.stations` named as the end of the leg, each fact as it
 *   stands in the scenario; `DATA.profile.needs.step_free`
 * Reacts to: tapping the line, which opens the Station page
 */
(function () {
  const P = Proto, S = P.T.station;

  // Which facilities matter to a leg: parking to a car leg, bike places to a bike leg, lifts to a commuter who needs
  // step-free access, staff and light to everyone.
  function matters(k, leg) {
    if (k === "parking") return leg.mode === "car";
    if (k === "bikes") return leg.mode === "bike";
    if (k === "lifts") return DATA.profile.needs.step_free;
    return true;
  }

  // <station-alert>: a facility that fails at the station the leg reaches, as a line on the leg (Today, SPEC-13).
  class StationAlert extends HTMLElement {
    connectedCallback() {
      const leg = this.leg, st = leg && DATA.stations.find(function (s) { return s.name === leg.to; });
      if (!st) return;
      ["parking", "bikes", "staff", "light", "lifts"].filter(function (k) { return matters(k, leg); }).forEach(function (k) {
        st[k].map(P.stationFact).filter(function (f) { return f.fails; }).forEach(function (f) {
          const p = this.appendChild(P.el("p", "notice"));
          p.appendChild(P.link("station.html", st.name + ", " + f.label.toLowerCase() + ": " + f.value + " (" + f.source + ", " + f.time + "). " + S.see, { station: st.id }));
        }, this);
      }, this);
    }
  }

  customElements.define("station-alert", StationAlert);
})();
