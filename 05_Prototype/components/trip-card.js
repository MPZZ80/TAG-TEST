/*
 * Component: <trip-card>
 * Defined in: SPEC-01 (Architecture)
 * Used by: SPEC-02 (your other trips), SPEC-17 (the list of trips)
 * Reads: one trip of `DATA.profile.trips`; holds <way-chain> for its legs
 * Reacts to: opening the trip, which leads to the Run page of its runs
 */
(function () {
  const P = Proto, T = P.T;

  // <trip-card trip="ID">: one trip door to door: its name, its legs as the chain of means of the ways found (Marco,
  // 2026-11-30), how often it is made.
  class TripCard extends HTMLElement {
    connectedCallback() {
      const t = P.trip(this.getAttribute("trip"));
      if (!t) return;
      this.className = "card";
      const title = P.el("h3");
      title.appendChild(P.link("run.html", t.name, { trip: t.id, nochoice: "1" }));
      this.appendChild(title);
      const chain = document.createElement("way-chain");
      chain.legs = t.legs.map(function (l) {
        return { mode: l.mode, text: (T.modes[l.mode] || l.mode) + ", " + l.from + " → " + l.to, operator: l.operator, line: l.line, colour: l.colour, minutes: l.minutes };
      });
      this.appendChild(chain);
      this.appendChild(P.el("p", "meta", P.fill(T.trips.made, { repeat: P.repeatText(t.repeat) }))); // how often it is made (SPEC-17 rule 7)
    }
  }

  customElements.define("trip-card", TripCard);
})();
