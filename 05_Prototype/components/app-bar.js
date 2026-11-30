/*
 * Component: <app-bar>
 * Defined in: SPEC-01 (Information architecture)
 * Used by: every screen of the product, at the top, under the configurator (common.js, Proto.shell)
 * Reads: `DATA.clock`, the hour of the scenario, the view set in the configurator; holds the logo placeholder, the name
 *   and the link to the Profile page (PG-21)
 * Reacts to: the profile icon, a link to profile.html; it stays on top while the page scrolls
 */
(function () {
  const P = Proto, T = P.T;

  // The icons of the phone's status bar, drawn: signal, Wi-Fi, battery.
  const ICONS = '<svg viewBox="0 0 70 14" width="70" height="14" aria-hidden="true">' +
    '<rect x="0" y="9" width="3" height="4" rx="1"/><rect x="5" y="6" width="3" height="7" rx="1"/><rect x="10" y="3" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="13" rx="1"/>' +
    '<path d="M24 5a10 10 0 0 1 14 0l-1.6 1.6a7.6 7.6 0 0 0-10.8 0zM27.2 8.2a5.5 5.5 0 0 1 7.6 0L31 12z"/>' +
    '<rect x="44" y="1" width="22" height="12" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.5"/><rect x="46" y="3" width="15" height="8" rx="2"/><rect x="67" y="5" width="2" height="4" rx="1" opacity="0.5"/></svg>';

  // <app-bar>: the green band at the top with the mock day. In the mobile view it opens with the phone's status bar
  // (time, notch, icons), a zone the product does not use; in the desktop view the hour goes beside the day.
  class AppBar extends HTMLElement {
    connectedCallback() {
      const c = DATA.clock;
      if (P.view === "mobile") {
        const status = this.appendChild(P.el("div", "status-bar"));
        status.setAttribute("aria-hidden", "true"); // the phone's, not the product's
        status.appendChild(P.el("span", "status-time", P.scenario.now));
        status.appendChild(P.el("span", "status-notch"));
        status.appendChild(P.el("span", "status-icons")).innerHTML = ICONS;
      }
      // The product's mark on the left (a placeholder until the logo is designed), the mock day, and the profile on the
      // right, where everything entered at registration is found (Marco, 2026-11-30).
      const bar = this.appendChild(P.el("header", "app-bar"));
      const brand = bar.appendChild(P.el("p", "app-brand"));
      const logo = brand.appendChild(P.el("span", "app-logo", T.splash.logo));
      logo.setAttribute("role", "img");
      logo.setAttribute("aria-label", T.splash.logo_alt);
      brand.appendChild(P.el("span", "app-name", T.splash.name));
      bar.appendChild(P.el("p", "meta app-day", P.view === "mobile" ? c.weekday + " " + c.date : P.fill(T.common.clock, { weekday: c.weekday, date: c.date, now: P.scenario.now })));
      const me = bar.appendChild(P.link("profile.html", ""));
      me.classList.add("app-profile");
      me.setAttribute("aria-label", T.profile.title);
      if (/profile\.html/.test(location.pathname)) me.setAttribute("aria-current", "page");
      me.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';
    }
  }

  customElements.define("app-bar", AppBar);
})();
