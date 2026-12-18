/*
 * Components: <update-banner> and <update-check>
 * Defined in: SPEC-01 (Architecture, the test prototype)
 * Used by: every page of the test prototype (<update-banner>) and its Profile (<update-check>), placed by test.js
 * Reads: archive/test_prototype/version.json, written at each commit that changes the prototype
 * Reacts to: the page shown again, every minute; "Update"
 *
 * A new version of the test is out: a banner says so, with "Update", which loads the same page again with the new code.
 * What the tester entered stays (it is kept in the browser), so nothing is entered again (Marco, 2026-12-14).
 * <update-check>: "Search for updates" in Profile, which does the same at once, whatever the banner says (Marco,
 * 2026-12-14: the phone kept the old files).
 */
(function () {
  const P = Proto;
  const base = new URL("../archive/test_prototype/", document.currentScript.src).href, url = base + "version.json";
  const PAGES = ["splash", "welcome", "today", "way", "save", "profile", "alerts"];

  // Every file of the test asked again of the server, so that the browser keeps the new ones (fetch with "reload"
  // replaces its copy), then the page loaded again; what was entered stays.
  function update() {
    const get = function (u) { return fetch(u, { cache: "reload" }).catch(function () { return null; }); };
    return Promise.all(PAGES.map(function (n) {
      const page = base + n + ".html";
      return get(page).then(function (r) { return r && r.ok ? r.text() : ""; }).then(function (html) {
        const doc = new DOMParser().parseFromString(html, "text/html");
        return Array.prototype.map.call(doc.querySelectorAll("script[src], link[href]"), function (e) {
          return new URL(e.getAttribute("src") || e.getAttribute("href"), page).href;
        });
      });
    })).then(function (lists) {
      const files = [base + "test.js", mySrc];
      lists.forEach(function (l) { l.forEach(function (f) { if (files.indexOf(f) === -1) files.push(f); }); });
      return Promise.all(files.map(get));
    }).then(function () { location.reload(); });
  }
  const mySrc = document.currentScript.src;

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
        b.addEventListener("click", function () { b.disabled = true; update(); });
      }
      check();
      setInterval(check, 60000);
      document.addEventListener("visibilitychange", function () { if (!document.hidden) check(); });
    }
  }

  customElements.define("update-banner", UpdateBanner);

  // <update-check>: the version of the test, and "Search for updates".
  class UpdateCheck extends HTMLElement {
    connectedCallback() {
      const U = P.T.update, self = this;
      self.className = "update-check";
      const b = self.appendChild(P.el("button", "button button-secondary", U.search));
      b.type = "button";
      const said = self.appendChild(P.el("p", "meta", ""));
      said.setAttribute("role", "status");
      fetch(url, { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (v) { said.textContent = P.fill(U.version, { v: v.version }); }).catch(function () {});
      b.addEventListener("click", function () {
        b.setAttribute("aria-disabled", "true");
        said.textContent = U.updating;
        update();
      });
    }
  }
  customElements.define("update-check", UpdateCheck);
})();
