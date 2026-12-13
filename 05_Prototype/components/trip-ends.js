/*
 * Component: <trip-ends>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress)
 * Used by: SPEC-01, Today (PG-01), at the top of the map once a destination is chosen
 * Reads: the destination in the attribute `to`; the favourite addresses and the position through <place-field>
 * Holds: Back to the map; a small box with From, a <place-field> at the commuter's position that can take a favourite or
 *   any place typed, and To, the destination, a button that opens the search again
 * Reacts to: Back to the map, which sends "ends-close"; To, which sends "ends-to" with the button (to give it the focus
 *   back); From changed, which sends "change" (from <place-field>). `.from` is the place From says
 */
(function () {
  const P = Proto, TD = P.T.today;

  class TripEnds extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const self = this;
      const back = this.appendChild(P.el("button", "button-tertiary back", P.fill(P.T.setup.back_to, { name: TD.the_map })));
      back.type = "button";
      back.insertBefore(P.el("span", "back-arrow", "←"), back.firstChild).setAttribute("aria-hidden", "true");
      back.addEventListener("click", function () { self.dispatchEvent(new CustomEvent("ends-close", { bubbles: true })); });
      const box = this.appendChild(P.el("div", "ends-box"));
      const from = document.createElement("place-field");
      from.setAttribute("label", TD.from);
      from.setAttribute("position", ""); // at the commuter's position; a favourite or any place can be chosen instead
      box.appendChild(from);
      const row = box.appendChild(P.el("div", "ends-to"));
      row.appendChild(P.el("span", "place-label", TD.to)).id = "ends-to-label";
      const to = this.toButton = row.appendChild(P.el("button", "ends-to-button", this.getAttribute("to") || ""));
      to.type = "button";
      to.setAttribute("aria-label", TD.to + ": " + (this.getAttribute("to") || "") + ". " + TD.change_to);
      to.addEventListener("click", function () { self.dispatchEvent(new CustomEvent("ends-to", { bubbles: true, detail: { button: to } })); });
      this.fromField = from;
    }
    get from() { return this.fromField ? this.fromField.value : ""; }
  }

  customElements.define("trip-ends", TripEnds);
})();
