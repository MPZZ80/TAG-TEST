/*
 * Component: <claim-list>
 * Defined in: SPEC-12 (Architecture), used only there
 * Used by: SPEC-12, on the Claims page
 * Reads: `DATA.claims.trips[]` and `DATA.claims.operators[]`; holds <claim-conditions>
 * Reacts to: "Ask for compensation", shown only on a trip whose delay meets its operator's conditions, which opens
 *   <claim-conditions> for that trip
 */
(function () {
  const P = Proto, C = P.T.claim;

  // The share of the price a delay may give back under the operator's rules, or null when it gives nothing.
  function share(trip, op) {
    const r = op.rules.filter(function (x) { return trip.delay >= x.from_minutes; }).pop();
    return r ? r.share : null;
  }

  // <claim-list>: the past trips with a delay; the button to ask only where the operator's conditions are met (rule 1).
  class ClaimList extends HTMLElement {
    connectedCallback() {
      const dialog = document.createElement("claim-conditions");
      if (!DATA.claims.trips.length) this.appendChild(P.el("p", "muted", C.none));
      DATA.claims.trips.forEach(function (t) {
        const op = DATA.claims.operators.find(function (o) { return o.id === t.operator; });
        const s = share(t, op);
        const card = this.appendChild(P.el("section", "card"));
        card.appendChild(P.el("h2", "", t.date + " · " + t.run));
        card.appendChild(P.el("p", s ? "state-late" : "", P.fill(C.late_by, { n: t.delay }) + " "))
          .appendChild(P.el("span", "meta", P.fill(C.source, { source: t.delay_source })));
        card.appendChild(P.el("p", "meta", P.fill(C.run_by, { operator: op.name }) + " · " + P.fill(C.bought, { seller: t.seller })));
        if (!s) {
          card.appendChild(P.el("p", "muted", P.fill(C.no_right, { n: op.rules[0].from_minutes, operator: op.name })));
          return;
        }
        card.appendChild(P.el("p", "", P.fill(C.gives, { share: s })));
        const ask = card.appendChild(P.el("button", "button", C.ask));
        ask.type = "button";
        ask.addEventListener("click", function () { dialog.open(t, op, s); });
      }, this);
      this.appendChild(dialog);
    }
  }

  customElements.define("claim-list", ClaimList);
})();
