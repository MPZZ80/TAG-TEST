/*
 * Component: <tab-bar>
 * Defined in: SPEC-01 (Information architecture)
 * Used by: every screen of the product, at the bottom (common.js, Proto.shell)
 * Reads: `DATA.ui_text.nav`, whether today is a travel day, the view set in the configurator, the news of Alerts not read
 *   (`Proto.alertsUnread`), shown as a number in a red badge on the bell
 * Holds: Plan (the map with the search), Trips (the commuter's trips), Tickets, Alerts (Marco, 2026-12-16)
 * Reacts to: the links; the section of the page open is marked and its tab does nothing, on its page and on the pages
 *   reached from it, so that nothing is reloaded and what is searched stays (Marco, 2026-12-14); it stays at the bottom
 *   while the page scrolls
 */
(function () {
  const P = Proto, T = P.T;

  // One icon per section, 24 × 24, in the colour of the label.
  const ICONS = { "today.html": "map-marker-path", "trips.html": "bookmark-multiple", "tickets.html": "ticket-confirmation", "alerts.html": "bell" };

  // <tab-bar>: the sections of the product, always at the bottom; in the mobile view, under it, the phone's home indicator.
  class TabBar extends HTMLElement {
    connectedCallback() {
      // A saved trip opened from Trips belongs to Trips (Marco, 2026-12-16).
      const page = location.pathname.split("/").pop();
      const here = P.params.get("from") === "trips" ? "trips.html" : P.params.get("from") === "alerts" ? "alerts.html" : page; // a trip opened from Alerts too (2026-12-18)
      const nav = this.appendChild(P.el("nav", "tab-bar"));
      nav.setAttribute("aria-label", T.common.sections);
      const ul = nav.appendChild(P.el("ul"));
      // The test has Plan, Trips and Alerts, nothing to buy (Marco, 2026-12-14, Trips since 2026-12-16); the profile from its icon.
      T.nav.filter(function (n) { return !P.test || n.file !== "tickets.html"; }).forEach(function (n) {
        const a = P.link(n.file, "");
        a.innerHTML = P.icon(ICONS[n.file]);
        a.appendChild(P.el("span", "", (P.test && n.label_test) || (!P.travelDay && n.label_off) || n.label));
        // The test: a red badge on the bell while a notification of the trip under way is unread (Marco, 2026-12-14, a number since 2026-12-18).
        if (P.drill && n.file === "alerts.html") {
          const dot = function () {
            const act = P.activeTrip(), on = !!(act && act.cancelled != null && !act.seen);
            a.querySelectorAll(".tab-count, .tab-new").forEach(function (x) { x.remove(); });
            // The same red badge with its number as outside the test (Marco, 2026-12-18): one notification, "1".
            if (on) { a.appendChild(P.el("span", "tab-count", "1")).setAttribute("aria-hidden", "true"); a.appendChild(P.el("span", "visually-hidden tab-new", ", " + P.T.alerts.new_one)); }
          };
          dot();
          document.addEventListener("trip-problem", dot);
          document.addEventListener("trip-seen", dot); // read in Notifications
        }
        // Outside the test: the number of news not read yet, in a red badge on the bell (Marco, 2026-12-18).
        if (!P.drill && n.file === "alerts.html") {
          const count = function () {
            const k = P.alertsUnread();
            a.querySelectorAll(".tab-count, .tab-new").forEach(function (x) { x.remove(); });
            if (k) {
              a.appendChild(P.el("span", "tab-count", String(k))).setAttribute("aria-hidden", "true");
              a.appendChild(P.el("span", "visually-hidden tab-new", ", " + P.fill(P.T.alerts.unread, { n: k })));
            }
          };
          count();
          document.addEventListener("alerts-read", count);
        }
        // The page of the section itself, or a page reached from it (the section stays marked).
        // "page" only on the section's own page; a trip opened from Trips is not the page Trips (4.1.2, A11Y-75).
        if (n.file === here) a.setAttribute("aria-current", n.file === page ? "page" : "true");
        else if ((n.also || []).indexOf(here) !== -1) a.setAttribute("aria-current", "true");
        // The section already open, on its page or one reached from it: a tap does nothing, the page and what is being
        // searched stay as they are (Marco, 2026-12-14); the way back is the page's own ("Back to results").
        if (a.hasAttribute("aria-current")) a.addEventListener("click", function (e) { e.preventDefault(); });
        ul.appendChild(P.el("li")).appendChild(a);
      });
      if (P.view === "mobile") this.appendChild(P.el("div", "home-indicator")).setAttribute("aria-hidden", "true");
    }
  }

  customElements.define("tab-bar", TabBar);
})();
