/*
 * Component: <install-app>
 * Defined in: SPEC-01 (Architecture, the test prototype)
 * Used by: the splash of the test prototype only
 * Reads: window.installPrompt, Chrome's "beforeinstallprompt" kept by test.js
 * Reacts to: "install-ready" (Chrome can install now), "Install", "Continue in the browser"
 *
 * On a phone, in the browser, the test asks at once to be installed, so that it opens as an app without the browser's
 * bars (Marco, 2026-12-14). Chrome on Android installs it on "Install" (a browser asks only after a tap); Safari on the
 * iPhone has no such call, so the dialog says how to add it to the home screen. Not shown once installed, nor on a computer.
 */
(function () {
  const P = Proto;

  class InstallApp extends HTMLElement {
    connectedCallback() {
      const app = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
      if (app || !matchMedia("(hover: none)").matches) return;
      this.open();
    }
    open() {
      const I = P.T.install, self = this;
      const d = self.appendChild(P.el("dialog", "modal install-app"));
      d.setAttribute("aria-label", I.title);
      d.appendChild(P.el("h2", "", I.title));
      const text = d.appendChild(P.el("p", "", ""));
      const go = d.appendChild(P.el("button", "button", I.install));
      go.type = "button";
      d.appendChild(document.createTextNode(" "));
      const later = d.appendChild(P.el("button", "button button-secondary", I.later));
      later.type = "button";
      later.addEventListener("click", function () { d.close(); });
      const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
      function show() {
        const can = !!window.installPrompt;
        text.textContent = can ? I.text : ios ? I.ios : I.android;
        go.hidden = !can;
      }
      go.addEventListener("click", function () {
        const e = window.installPrompt;
        if (!e) return;
        e.prompt();
        e.userChoice.then(function (r) {
          window.installPrompt = null;
          if (r.outcome === "accepted") { text.textContent = I.done; go.hidden = true; } else show();
        });
      });
      window.addEventListener("install-ready", show);
      show();
      d.showModal();
    }
  }

  customElements.define("install-app", InstallApp);
})();
