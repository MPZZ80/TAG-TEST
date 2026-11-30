/*
 * Component: <splash-screen>
 * Defined in: SPEC-01 (Account and first opening)
 * Used by: SPEC-01, the first screen at every opening of the product (splash.html)
 * Reads: `DATA.ui_text.splash`
 * Reacts to: nothing; after a moment it opens the welcome (welcome.html); "Continue" does the same at once
 */
(function () {
  const P = Proto, S = P.T.splash;

  // <splash-screen>: the logo while the product opens; the logo is still to be designed, so a placeholder stands in.
  class SplashScreen extends HTMLElement {
    connectedCallback() {
      this.className = "splash";
      const logo = this.appendChild(P.el("div", "splash-logo"));
      logo.setAttribute("role", "img");
      logo.setAttribute("aria-label", S.logo_alt);
      logo.appendChild(P.el("span", "", S.logo));
      this.appendChild(P.el("h1", "", S.name));
      const go = this.appendChild(P.link("welcome.html", S.continue));
      go.classList.add("splash-continue");
      setTimeout(function () { location.href = go.href; }, 1800);
    }
  }

  customElements.define("splash-screen", SplashScreen);
})();
