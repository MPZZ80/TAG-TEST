/*
 * Component: <flow-nav>
 * Defined in: SPEC-01 (Architecture), a tool for testing, not part of the product
 * Used by: splash.html and welcome.html, in a bar of its own under the configurator, outside the phone frame (common.js)
 * Reads: the registration steps (`DATA.ui_text.account.steps`); the screen shown, from the address (?step=) and from the
 *   "flow-step" event that <account-entry> sends at every step
 * Reacts to: "Previous", "Next" and the list of screens, which open that screen of the flow with nothing to fill in
 *   (Marco, 2026-12-09)
 */
(function () {
  const P = Proto, C = P.T.common, A = P.T.account;
  // The screens of the flow, in order: the splash, the nine registration steps, the PIN typed again, then Log in.
  const KEYS = ["register", "position", "prefs", "access", "doors", "notify", "pay", "recap", "pin"];
  const PAGES = [{ key: "splash", label: C.flow_splash }]
    .concat(KEYS.map(function (k, i) { return { key: k, label: (i + 1) + ". " + A.steps[i] }; }),
      [{ key: "confirm", label: C.flow_confirm }, { key: "login", label: C.flow_login }]);
  function url(key) { return key === "splash" ? P.href("splash.html") : P.href("welcome.html", { step: key }); }

  class FlowNav extends HTMLElement {
    connectedCallback() {
      this.className = "config-bar";
      this.setAttribute("role", "navigation");
      this.setAttribute("aria-label", C.flow);
      const label = this.appendChild(P.el("label", "meta", C.flow + " "));
      const select = label.appendChild(P.el("select"));
      PAGES.forEach(function (p) { const o = select.appendChild(P.el("option", "", p.label)); o.value = p.key; });
      select.addEventListener("change", function () { location.href = url(select.value); });
      const self = this;
      function nav(text, d) {
        const b = self.appendChild(P.el("button", "button-tertiary", text));
        b.type = "button";
        b.addEventListener("click", function () { const p = PAGES[current + d]; if (p) location.href = url(p.key); });
        return b;
      }
      const prev = nav(C.flow_prev, -1), next = nav(C.flow_next, 1);
      let current = 0;
      function show(key) {
        current = Math.max(0, PAGES.findIndex(function (p) { return p.key === key; }));
        select.value = PAGES[current].key;
        prev.setAttribute("aria-disabled", String(current === 0));
        next.setAttribute("aria-disabled", String(current === PAGES.length - 1));
      }
      show(/splash\.html$/.test(location.pathname) ? "splash" : P.params.get("step") || "register");
      document.addEventListener("flow-step", function (e) { show(e.detail); });
    }
  }

  customElements.define("flow-nav", FlowNav);
})();
