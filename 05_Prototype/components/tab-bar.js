/*
 * Component: <tab-bar>
 * Defined in: SPEC-01 (Information architecture)
 * Used by: every screen of the product, at the bottom (common.js, Proto.shell)
 * Reads: `DATA.ui_text.nav`, whether today is a travel day, the view set in the configurator
 * Reacts to: the links; the section of the page open is marked and its tab does nothing, so that the page is not
 *   reloaded and what is searched stays (Marco, 2026-12-14); Trips from a way opened from the results goes back to them
 *   (?dest=); it stays at the bottom while the page scrolls
 */
(function () {
  const P = Proto, T = P.T;

  // One icon per section, 24 × 24, in the colour of the label.
  const ICONS = { "today.html": "map-marker-path", "tickets.html": "ticket-confirmation", "alerts.html": "bell" };

  // <tab-bar>: the sections of the product, always at the bottom; in the mobile view, under it, the phone's home indicator.
  class TabBar extends HTMLElement {
    connectedCallback() {
      const here = location.pathname.split("/").pop();
      const nav = this.appendChild(P.el("nav", "tab-bar"));
      nav.setAttribute("aria-label", T.common.sections);
      const ul = nav.appendChild(P.el("ul"));
      T.nav.forEach(function (n) {
        // Trips from a way opened from the results goes back to those results, not to an empty map (Marco, 2026-12-14).
        const a = P.link(n.file, "", n.file === "today.html" && here !== n.file && P.params.get("dest") ? { dest: P.params.get("dest") } : undefined);
        a.innerHTML = P.icon(ICONS[n.file]);
        a.appendChild(P.el("span", "", (!P.travelDay && n.label_off) || n.label));
        // The page of the section itself, or a page reached from it (the section stays marked).
        // The section already open: a tap keeps the page as it is, with what is being searched (Marco, 2026-12-14).
        if (n.file === here) { a.setAttribute("aria-current", "page"); a.addEventListener("click", function (e) { e.preventDefault(); }); }
        else if ((n.also || []).indexOf(here) !== -1) a.setAttribute("aria-current", "true");
        ul.appendChild(P.el("li")).appendChild(a);
      });
      if (P.view === "mobile") this.appendChild(P.el("div", "home-indicator")).setAttribute("aria-hidden", "true");
    }
  }

  customElements.define("tab-bar", TabBar);
})();
