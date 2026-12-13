/*
 * Component: <way-actions>
 * Defined in: SPEC-08 (Architecture)
 * Used by: SPEC-08, on the Way detail page (way.html), under the way
 * Reads: one way of `DATA.ways.search.ways[]`, set with .way; holds <confirm-choice>
 * Reacts to: "Take this way today", asked first, which says what would happen (nothing kept); "Save to your trips",
 *   which opens Save a trip (save.html?way=&dest=; the set-up removed on 2026-12-14, Marco)
 */
(function () {
  const P = Proto, W = P.T.ways;

  // <way-actions>: what can be done with a way found: take it today, or save it among the trips (SPEC-08 rule 7).
  class WayActions extends HTMLElement {
    connectedCallback() {
      const w = this.way;
      if (!w || w.sold_out) return; // nothing to take or save on a way that cannot be booked
      const box = this.appendChild(P.el("div", "actions"));
      const today = box.appendChild(P.el("button", "button", W.today));
      today.type = "button";
      box.appendChild(P.link("save.html", W.save, { way: w.id, dest: P.doorName(DATA.ways.search.to) }));
      this.appendChild(P.el("p", "meta", W.save_hint));
      const status = this.appendChild(P.el("p", "notice"));
      status.setAttribute("role", "status");
      status.hidden = true;
      const confirm = this.appendChild(document.createElement("confirm-choice"));
      today.addEventListener("click", function () {
        confirm.ask(P.fill(W.confirm_title, { way: w.label }), W.confirm_text, function () {
          status.hidden = false;
          status.textContent = P.fill(W.today_done, { way: w.label });
        });
      });
    }
  }

  customElements.define("way-actions", WayActions);
})();
