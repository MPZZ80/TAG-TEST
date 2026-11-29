/*
 * Component: <claim-conditions>
 * Defined in: SPEC-12 (Architecture), used only there
 * Used by: SPEC-12, on the Claims page, opened from "Ask for compensation" in <claim-list>
 * Reads: the trip, its operator and the share set with .open(trip, operator, share)
 * Reacts to: "Request on the operator's website", which says that the request is made there (nothing more is built);
 *   "Close"
 */
(function () {
  const P = Proto, C = P.T.claim;

  // <claim-conditions>: a modal with the operator's conditions for this trip, and the way to its website (rule 2).
  class ClaimConditions extends HTMLElement {
    connectedCallback() {
      this.dialog = this.appendChild(P.el("dialog", "modal"));
    }
    open(t, op, share) {
      const d = this.dialog;
      d.textContent = "";
      d.appendChild(P.el("h2", "", P.fill(C.conditions_title, { operator: op.name })));
      d.appendChild(P.el("p", "", P.fill(C.conditions_trip, { run: t.run, date: t.date, n: t.delay, share: share })));
      d.appendChild(P.el("h3", "", C.rules));
      const rules = d.appendChild(P.el("ul"));
      op.rules.forEach(function (r) { rules.appendChild(P.el("li", "", P.fill(C.rule, { n: r.from_minutes, share: r.share }))); });
      op.conditions.forEach(function (c) { rules.appendChild(P.el("li", "", c)); });
      d.appendChild(P.el("p", "meta", P.fill(C.ticket_line, { ticket: t.ticket })));
      const said = P.el("p", "notice");
      said.setAttribute("role", "status");
      said.hidden = true;
      const go = d.appendChild(P.el("button", "button", C.request));
      go.type = "button";
      go.addEventListener("click", function () { said.hidden = false; said.textContent = P.fill(C.request_said, { site: op.site }); });
      const close = d.appendChild(P.el("button", "", C.close));
      close.type = "button";
      close.addEventListener("click", function () { d.close(); });
      d.appendChild(said);
      d.showModal();
    }
  }

  customElements.define("claim-conditions", ClaimConditions);
})();
