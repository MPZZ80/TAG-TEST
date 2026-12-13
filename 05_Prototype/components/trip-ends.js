/*
 * Component: <trip-ends>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress)
 * Used by: SPEC-01, Today (PG-01), at the top of the map once a destination is chosen
 * Reads: the destination in the attribute `to`; the favourite addresses and the position through <place-field>; the
 *   start typed for the visit (`Proto.start`): From is empty while neither it nor the position is known (Marco, 2026-12-14)
 * Holds: From, a <place-field> at the commuter's position that can take a favourite or any place typed, and To, the
 *   destination, a button that opens the search again; on their left the dots of the way, a hollow one for From and a
 *   full one for To, joined by a dotted line (Marco, 2026-12-13). No box around them, straight on the map (Marco,
 *   2026-12-13: the top as clean as possible). The labels are read, not shown. No way back: Today in the tab bar goes
 *   back to the map. When the commuter leaves is chosen in the drawer, by the results (<when-pick>)
 * Reacts to: To, which sends "ends-to" with the button (to give it the focus back); From changed, which sends "change"
 *   (from <place-field>). `.from` is the place From says
 */
(function () {
  const P = Proto, TD = P.T.today;

  class TripEnds extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const self = this;
      const dots = this.appendChild(P.el("span", "ends-dots"));
      dots.setAttribute("aria-hidden", "true");
      const box = this.appendChild(P.el("div", "ends-box"));
      const from = document.createElement("place-field");
      from.setAttribute("label", TD.from);
      from.setAttribute("position", ""); // at the commuter's position; a favourite or any place can be chosen instead
      // The place typed before, for the visit; empty while the start is not known (Marco, 2026-12-14), "Your position" a suggestion.
      if (P.start()) from.setAttribute("value", P.start());
      else if (P.needStart()) from.setAttribute("value", "");
      box.appendChild(from);
      const to = this.toButton = box.appendChild(P.el("button", "ends-to-button", this.getAttribute("to") || ""));
      to.type = "button";
      to.setAttribute("aria-label", TD.to + ": " + (this.getAttribute("to") || "") + ". " + TD.change_to);
      to.addEventListener("click", function () { self.dispatchEvent(new CustomEvent("ends-to", { bubbles: true, detail: { button: to } })); });
      this.fromField = from;
    }
    get from() { return this.fromField ? this.fromField.value : ""; }
  }

  customElements.define("trip-ends", TripEnds);
})();
