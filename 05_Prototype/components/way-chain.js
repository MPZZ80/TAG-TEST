/*
 * Component: <way-chain>
 * Defined in: SPEC-01 (Architecture)
 * Used by: SPEC-08 (in each row of <way-results>, above the time axis), SPEC-09 (in <way-summary> on Way detail)
 * Reads: the legs of a way, `[{mode, text, operator, line, colour, minutes}]`, set on `.legs`; `DATA.operators` for the marks
 * Reacts to: none
 */
(function () {
  const P = Proto, NS = "http://www.w3.org/2000/svg";

  // Line icons of the means, 24 × 24, stroked (06_Design/Style.md, Icons).
  const ICONS = {
    walk: '<circle cx="13" cy="4" r="1.6"/><path d="M9 21l2.5-6.5L14 17v4M11.5 14.5L11 9.5l-3 2.5v3M11 9.5l3 1 2 3"/>',
    train: '<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 10h12M9 21l1.5-4M15 21l-1.5-4"/><circle cx="9.5" cy="13.5" r=".6"/><circle cx="14.5" cy="13.5" r=".6"/>',
    underground: '<rect x="5" y="3" width="14" height="14" rx="2"/><path d="M8.5 13V7.5l3.5 3.5 3.5-3.5V13M8 21l2-4M16 21l-2-4"/>',
    tram: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3h6M12 3v3M6 12h12M9 21l1-3M15 21l-1-3"/>',
    bus: '<rect x="5" y="3" width="14" height="15" rx="2"/><path d="M5 11h14M8 21v-3M16 21v-3"/><circle cx="8.5" cy="14.5" r=".6"/><circle cx="15.5" cy="14.5" r=".6"/>',
    car: '<path d="M4 16v-4l2.5-5h11l2.5 5v4z"/><path d="M4 12h16M6.5 16v2.5M17.5 16v2.5"/><circle cx="8" cy="14" r=".6"/><circle cx="16" cy="14" r=".6"/>',
    scooter: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 18h8M17 16L14 5h3"/>'
  };
  ICONS.coach = ICONS.bus;

  function icon(mode) {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "chain-icon");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = ICONS[mode] || ICONS.walk;
    return svg;
  }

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
        return l.text + (op ? " (" + op.name + ")" : "");
      }).join(", "));
      legs.forEach(function (l, i) {
        if (i) this.appendChild(P.el("span", "chain-sep", "›"));
        const item = this.appendChild(P.el("span", "chain-leg"));
        item.appendChild(icon(l.mode));
        const op = DATA.operators && DATA.operators[l.operator];
        if (op) {
          const mark = item.appendChild(P.el("span", "chain-mark", op.mark));
          mark.style.background = op.bg;
          mark.style.color = op.fg;
        }
        if (l.line) {
          const badge = item.appendChild(P.el("span", "chain-line key-" + l.mode, l.line));
          // The line's own colour from the data, with white text (every line colour of the data keeps 4.5:1 on it);
          // without one, the colour of its means and the text colour that goes with it (style.css).
          if (l.colour) { badge.style.background = l.colour; badge.style.color = "#ffffff"; }
        } else if (l.minutes) item.appendChild(P.el("sub", "chain-min", String(l.minutes)));
      }, this);
    }
  }

  customElements.define("way-chain", WayChain);
})();
