/*
 * Component: <station-state>
 * Defined in: SPEC-13 (Architecture), used only there
 * Used by: SPEC-13, on the Station page
 * Reads: one station of `DATA.stations` (attribute `station`, its id), each fact as it stands in the scenario;
 *   `DATA.profile.needs.step_free` once set up; holds <fact-line>
 * Reacts to: "Show anyway" under the lifts, when step-free access is not one of the commuter's needs
 */
(function () {
  const P = Proto, S = P.T.station;

  // <station-state>: what the commuter needs at the station, at the hour they will be there, each fact with its source
  // and age; nothing known is said so, never shown as available (rules 1-4).
  class StationState extends HTMLElement {
    connectedCallback() {
      const st = DATA.stations.find(function (x) { return x.id === this.getAttribute("station"); }, this);
      if (!st) return;
      const stepFree = P.scenario.setup && DATA.profile.needs.step_free;
      ["parking", "bikes", "staff", "light", "lifts"].forEach(function (k) {
        const card = this.appendChild(P.el("section", "card"));
        card.appendChild(P.el("h2", "", S[k]));
        const box = card.appendChild(P.el("div"));
        function facts() {
          if (!st[k].length) { box.appendChild(P.el("p", "muted", S.no_facts)); return; }
          st[k].forEach(function (f) {
            const line = document.createElement("fact-line");
            line.fact = P.stationFact(f);
            box.appendChild(line);
            if (line.fact.fails) line.classList.add("fact-fails");
          });
        }
        // The lifts are shown at once to a commuter who needs step-free access; to the others, on request.
        if (k === "lifts" && !stepFree) {
          box.appendChild(P.el("p", "muted", S.lifts_not_needed));
          const show = box.appendChild(P.el("button", "", S.show_anyway));
          show.type = "button";
          show.addEventListener("click", function () { box.textContent = ""; facts(); });
          return;
        }
        facts();
      }, this);
    }
  }

  customElements.define("station-state", StationState);
})();
