/*
 * Component: <tab-bar>
 * Defined in: SPEC-01 (Information architecture)
 * Used by: every screen of the product, at the bottom (common.js, Proto.shell)
 * Reads: `DATA.ui_text.nav`, whether today is a travel day, the view set in the configurator
 * Reacts to: none (plain links); the section of the page open is marked; it stays at the bottom while the page scrolls
 */
(function () {
  const P = Proto, T = P.T;

  // One drawn icon per section, 24 × 24, in the colour of the label.
  const ICONS = {
    "today.html": '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    "trips.html": '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>',
    "tickets.html": '<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/><path d="M15 7v10" stroke-dasharray="2 2"/>',
    "alerts.html": '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>'
  };

  // <tab-bar>: the sections of the product, always at the bottom; in the mobile view, under it, the phone's home indicator.
  class TabBar extends HTMLElement {
    connectedCallback() {
      const here = location.pathname.split("/").pop();
      const nav = this.appendChild(P.el("nav", "tab-bar"));
      nav.setAttribute("aria-label", T.common.sections);
      const ul = nav.appendChild(P.el("ul"));
      T.nav.forEach(function (n) {
        const a = P.link(n.file, "");
        a.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">' + (ICONS[n.file] || "") + "</svg>";
        a.appendChild(P.el("span", "", (!P.travelDay && n.label_off) || n.label));
        // The page of the section itself, or a page reached from it (the section stays marked).
        if (n.file === here) a.setAttribute("aria-current", "page");
        else if ((n.also || []).indexOf(here) !== -1) a.setAttribute("aria-current", "true");
        ul.appendChild(P.el("li")).appendChild(a);
      });
      if (P.view === "mobile") this.appendChild(P.el("div", "home-indicator")).setAttribute("aria-hidden", "true");
    }
  }

  customElements.define("tab-bar", TabBar);
})();
