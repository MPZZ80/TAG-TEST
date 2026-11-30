/*
 * Component: <lock-phone>
 * Defined in: SPEC-01 (Architecture: the messages outside the product)
 * Used by: the lock screen (lockscreen.html)
 * Reads: the hour of the scenario, `DATA.clock`; holds <lock-trip-card> and <message-preview>
 * Reacts to: "Back to the app" (plain link to the page in `?from=`, Today when none), "Open the app" (plain link to Today)
 */
(function () {
  const P = Proto, L = P.T.lock;

  // <lock-phone>: a fake phone on its lock screen, with the messages of the scenario (not a page of the product).
  class LockPhone extends HTMLElement {
    connectedCallback() {
      // Back to the page it was opened from (?from=, set by the configurator), with the configurator as set here.
      const from = new URL(new URLSearchParams(location.search).get("from") || "today.html", location.href);
      const back = P.link(from.pathname.split("/").pop(), "← " + L.back, Object.fromEntries(from.searchParams));
      back.classList.add("back");
      this.appendChild(back);
      this.appendChild(P.el("h1", "visually-hidden", L.title));
      this.appendChild(P.el("p", "muted", L.intro));
      const phone = this.appendChild(P.el("div", "phone"));
      phone.appendChild(P.el("p", "phone-time", P.scenario.now));
      phone.appendChild(P.el("p", "phone-date", DATA.clock.weekday + " " + DATA.clock.date));
      phone.appendChild(document.createElement("lock-trip-card")); // the leg under way, first (SPEC-04 rule 12)
      phone.appendChild(document.createElement("message-preview"));
      phone.appendChild(P.el("p", "phone-open")).appendChild(P.link("today.html", L.open_app));
    }
  }

  customElements.define("lock-phone", LockPhone);
})();
