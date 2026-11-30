/*
 * Component: <lock-phone>
 * Defined in: SPEC-01 (Architecture: the messages outside the product)
 * Used by: the lock screen (lockscreen.html)
 * Reads: the hour of the scenario, `DATA.clock`; holds <lock-trip-card> and <message-preview>
 * Reacts to: "Back" (plain link to the page of the app it was opened from, Today when none), "Open the app" (plain link to Today)
 */
(function () {
  const P = Proto, L = P.T.lock;

  // <lock-phone>: a fake phone on its lock screen, with the messages of the scenario (not a page of the product).
  class LockPhone extends HTMLElement {
    connectedCallback() {
      // Back to the page it was opened from, with its own address but the configurator as set here.
      const from = document.referrer ? new URL(document.referrer) : null;
      const file = from && from.origin === location.origin ? from.pathname.split("/").pop() : "";
      const ok = file && file !== "lockscreen.html";
      const back = P.link(ok ? file : "today.html", "← " + L.back, ok ? Object.fromEntries(from.searchParams) : {});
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
