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

  // The icons of the phone's status bar: signal, Wi-Fi, battery.
  const ICONS = P.icon("signal-cellular-3") + P.icon("wifi") + P.icon("battery-80");

  // <app-bar>: the white band at the top with the mock day. In the mobile view it opens with the phone's status bar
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
      me.innerHTML = P.icon("account-circle");
    }
  }

  customElements.define("app-bar", AppBar);
})();
