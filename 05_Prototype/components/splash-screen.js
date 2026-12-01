/*
 * Component: <splash-screen>
 * Defined in: SPEC-01 (Account and first opening)
 * Used by: SPEC-01, the first screen at every opening of the product (splash.html)
 * Reads: `DATA.ui_text.splash`
 * Reacts to: "Create an account" and "Log in", which open those steps on welcome.html (?step=register, ?step=login)
 */
(function () {
  const P = Proto, S = P.T.splash;

  // <splash-screen>: the logo (a placeholder until it is designed), the name and the payoff; at the bottom, under a light
  // line, "Create an account" and "Log in": the splash and the welcome are one page (Marco, 2026-12-01).
  class SplashScreen extends HTMLElement {
    connectedCallback() {
      this.className = "splash";
      const top = this.appendChild(P.el("div", "splash-top"));
      const logo = top.appendChild(P.el("div", "splash-logo"));
      logo.setAttribute("role", "img");
      logo.setAttribute("aria-label", S.logo_alt);
      logo.appendChild(P.el("span", "", S.logo));
      top.appendChild(P.el("h1", "", S.name));
      top.appendChild(P.el("p", "", S.payoff));
      const row = this.appendChild(P.el("div", "actions splash-actions"));
      row.appendChild(P.link("welcome.html", S.register, { step: "register" })).className = "button";
      row.appendChild(P.link("welcome.html", S.login, { step: "login" })).className = "button button-secondary";
    }
  }

  customElements.define("splash-screen", SplashScreen);
})();
