/*
 * Component: <way-chain>
 * Defined in: SPEC-01 (Architecture)
 * Used by: SPEC-08 (in each row of <way-results>, above the time axis), SPEC-09 (in <way-summary> on Way detail)
 * Reads: the legs of a way, `[{mode, text, operator, line, colour, minutes}]`, set on `.legs`; `DATA.operators` for the marks
 * Reacts to: none
 */
(function () {
  const P = Proto;

  // The icon of each means (06_Design/Style.md, Icons).
  const ICONS = { walk: "walk", train: "train", underground: "subway-variant", tram: "tram", bus: "bus", coach: "bus", car: "car", lift: "car", scooter: "scooter-electric" };

  // <way-chain>: the way as a chain of its legs, as in the results of a map app (Marco, 2026-11-30): the means icon, the
  // operator's mark, the line badge in the line's colour; a leg with no line (walking, a car, a scooter) shows its minutes
  // small by the icon; "›" between legs. Read out as one sentence, the legs and who runs them.
  class WayChain extends HTMLElement {
    connectedCallback() {
      const legs = this.legs || [];
      this.textContent = "";
      this.setAttribute("role", "img");
      this.setAttribute("aria-label", legs.map(function (l) {
        const op = DATA.operators && DATA.operators[l.operator];
        return l.text + (op ? " (" + op.name + ")" : "") + (l.problem ? ", " + l.problem.text : "");
      }).join(", "));
      legs.forEach(function (l, i) {
        if (i) this.appendChild(P.el("span", "chain-sep", "›"));
        const item = this.appendChild(P.el("span", "chain-leg"));
        item.insertAdjacentHTML("beforeend", P.icon(ICONS[l.mode] || "walk", "chain-icon"));
        // City transport (ATM): a bus has its icon and its number, the underground "M2", no mark "M" in front of them, which
        // would read as the underground; the mark only on its other services, a tram (Marco, 2026-12-14).
        const own = l.operator === "atm" && (l.mode === "bus" || l.mode === "underground");
        const op = !own && DATA.operators && DATA.operators[l.operator];
        if (op) {
          const mark = item.appendChild(P.el("span", "chain-mark", op.mark));
          mark.style.background = op.bg;
          mark.style.color = op.fg;
        }
        if (l.line) {
          const badge = item.appendChild(P.el("span", "chain-line key-" + l.mode, l.mode === "underground" && /^\d+$/.test(l.line) ? "M" + l.line : l.line));
          // The line's own colour from the data, with white text (every line colour of the data keeps 4.5:1 on it);
          // without one, the colour of its means and the text colour that goes with it (style.css).
          if (l.colour) { badge.style.background = l.colour; badge.style.color = "#ffffff"; }
        } else if (l.minutes) item.appendChild(P.el("sub", "chain-min", String(l.minutes)));
        // A leg with a problem on the trip of a day (`problem`, Proto.legProblem): a yellow triangle by it (Marco, 2026-12-14).
        if (l.problem) item.insertAdjacentHTML("beforeend", P.icon("alert", "chain-alert"));
      }, this);
    }
  }

  customElements.define("way-chain", WayChain);
})();
