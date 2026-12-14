/*
 * Component: <update-banner>
 * Defined in: SPEC-01 (Architecture, the test prototype)
 * Used by: every page of the test prototype, placed by test.js
 * Reads: test_prototype/version.json, written at each commit that changes the prototype
 * Reacts to: the page shown again, every minute; "Update"
 *
 * A new version of the test is out: a banner says so, with "Update", which loads the same page again with the new code.
 * What the tester entered stays (it is kept in the browser), so nothing is entered again (Marco, 2026-12-14).
 */
(function () {
  const P = Proto;
  const url = new URL("../test_prototype/version.json", document.currentScript.src).href;

  class UpdateBanner extends HTMLElement {
    connectedCallback() {
      const self = this;
      let mine = null;
      function check() {
        fetch(url, { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
          if (!v) return;
          if (mine === null) mine = v.version; // the version this page was loaded with
          else if (v.version !== mine) show();
        }).catch(function () {}); // offline: asked again later
      }
      function show() {
        if (self.firstChild) return;
        const U = P.T.update, box = self.appendChild(P.el("div", "update-banner"));
        box.setAttribute("role", "status");
        box.appendChild(P.el("p", "", U.text));
        const b = box.appendChild(P.el("button", "button button-small", U.button));
        b.type = "button";
        b.addEventListener("click", function () { location.reload(); });
      }
      check();
      setInterval(check, 60000);
      document.addEventListener("visibilitychange", function () { if (!document.hidden) check(); });
    }
  }

  customElements.define("update-banner", UpdateBanner);
})();
