/*
 * Component: <app-bar>
 * Defined in: SPEC-01 (Information architecture)
 * Used by: every screen of the product, at the top, under the configurator (common.js, Proto.shell)
 * Reads: the hour of the scenario, the view set in the configurator; holds only the link to the Profile page (PG-21):
 *   no logo, name or day (Marco, 2026-12-14)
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
      if (P.view === "mobile") {
        const status = this.appendChild(P.el("div", "status-bar"));
        status.setAttribute("aria-hidden", "true"); // the phone's, not the product's
        status.appendChild(P.el("span", "status-time", P.scenario.now));
        status.appendChild(P.el("span", "status-notch"));
        status.appendChild(P.el("span", "status-icons")).innerHTML = ICONS;
      }
      // Only the profile on the right, where everything entered at registration is found (Marco, 2026-11-30); no logo,
      // no name and no day (Marco, 2026-12-14; the logo stays on the splash).
      const bar = this.appendChild(P.el("header", "app-bar"));
      const me = bar.appendChild(P.link("profile.html", ""));
      me.classList.add("app-profile");
      me.setAttribute("aria-label", T.profile.title);
      if (/profile\.html/.test(location.pathname)) me.setAttribute("aria-current", "page");
      me.innerHTML = P.icon("account-circle");
    }
  }

  customElements.define("app-bar", AppBar);
})();
