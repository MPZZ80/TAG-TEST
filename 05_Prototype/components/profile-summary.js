/*
 * Component: <profile-summary>
 * Defined in: SPEC-01 (Information architecture, Profile)
 * Used by: SPEC-01, the Profile page (PG-21), reached from the profile icon of <app-bar>
 * Reads: `Proto.profile`: the mock commuter once set up; with nothing set up, what was entered at registration, kept in
 *   this browser (account, preferences, getting around, doors, channels, position, payment); `DATA.profile.own_rules` once
 *   set up; `DATA.modes` for the names of the means; what is not there is "Missing"
 * Holds: one card each (Marco, 2026-12-14): Your data; Means of transport (preferences and getting around together);
 *   Favourite addresses, as a count ("2 saved addresses"); Notifications; Position ("Shared" or "Not shared"); Payment
 *   method; PIN. No line on how the prototype keeps them
 * Reacts to: "Manage" on each card (a small button; none on Your data, read only, nor on the PIN; Marco, 2026-12-18),
 *   which opens the step of the registration that holds it, as it is there but with no
 *   title "Create an account" and no stepper (welcome.html?edit=…); own rules, from the data only, not changed (the
 *   set-up was removed on 2026-12-14, Marco), and no card when there are none; "Request a new PIN", which says an email
 *   was sent and counts down the 15 minutes its link is valid (nothing is sent)
 */
(function () {
  const P = Proto;

  // The PIN asked for again (Marco, 2026-12-18): a moment, then "We sent you an email", the link valid for 15 minutes,
  // counted down; then it can be asked for again. Nothing is sent: a prototype.
  function newPin(card) {
    const PF = P.T.profile;
    card.appendChild(P.el("p", "meta", PF.pin_hint));
    const go = card.appendChild(P.el("button", "button button-small button-secondary", PF.pin_request));
    go.type = "button";
    const status = card.appendChild(P.el("p", "meta pin-status"));
    status.setAttribute("role", "status");
    go.addEventListener("click", function () {
      if (go.getAttribute("aria-busy") === "true") return;
      go.setAttribute("aria-busy", "true");
      status.textContent = PF.pin_sending;
      setTimeout(function () {
        go.hidden = true;
        go.removeAttribute("aria-busy");
        const end = Date.now() + 15 * 60000, time = card.appendChild(P.el("p", "pin-count"));
        time.setAttribute("aria-hidden", "true"); // the status says it once; the seconds are not read out
        status.textContent = P.fill(PF.pin_sent, { time: "15:00" });
        const tick = setInterval(function () {
          const s = Math.max(0, Math.round((end - Date.now()) / 1000));
          time.textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
          if (s) return;
          clearInterval(tick);
          time.remove();
          status.textContent = PF.pin_expired;
          go.hidden = false;
        }, 1000);
      }, 1200);
    });
  }


  // <profile-summary>: everything entered at registration and in the set-up, one card each, each changed in the set-up
  // (Marco, 2026-11-30: "l'icona per andare al profilo dove troveremo tutte le cose che inseriremo durante la registrazione").
  class ProfileSummary extends HTMLElement {
    connectedCallback() {
      const pr = P.profile, set = P.scenario.setup, S = P.T.setup, PF = P.T.profile, r = DATA.profile.own_rules, modeName = P.modeName;
      const pf = pr.preferences;
      const cards = [
        // The third value: the step of the registration that changes it, opened as it is there (welcome.html?edit=,
        // Marco, 2026-12-13); own rules, not asked at registration, shown and not changed (no set-up, 2026-12-14).
        [PF.account, [pr.account.first_name + " " + pr.account.last_name, pr.account.email], "register"],
        // Preferences and getting around on one card and one page (Marco, 2026-12-14).
        [PF.means, (pf.long.length || pf.short.length ? [PF.long + ": " + (pf.long.map(modeName).join(", ") || "—"), PF.short + ": " + (pf.short.map(modeName).join(", ") || "—")] : [])
          .concat(pr.access.map(function (k) { return S.access_options[k]; })), "prefs"],
        [PF.doors, pr.doors.length ? [pr.doors.length === 1 ? PF.doors_one : P.fill(PF.doors_many, { n: pr.doors.length })] : [], "doors"],
        [S.steps.rules, set ? [P.fill(PF.rules, { change: r.min_change, margin: r.margin, max: r.max_changes })].concat(r.per_station.map(function (x) { return x.station + ": " + x.minutes + " min"; }), r.own_leg ? [r.own_leg] : []) : [], "rules"],
        [PF.notify, pr.channels, "notify"],
        [PF.position, set || P.registered ? [pr.position ? PF.position_on : PF.position_off] : [], "position"],
        [PF.payment, pr.payments.map(function (m) { return m.name; }), "pay"],
        [PF.pin, set || P.registered ? ["••••••"] : [], "pin"]
      ];
      cards.forEach(function (c) {
        if (P.test && c[2] === "pay") return; // no payment in the test (Marco, 2026-12-14)
        if (c[2] === "rules" && !c[1].length) return; // no set-up any more (Marco, 2026-12-14): own rules only from the data
        const card = this.appendChild(P.el("section", "card profile-card"));
        const head = card.appendChild(P.el("div", "profile-head"));
        head.appendChild(P.el("h2", "", c[0]));
        // Manage, a small button as "See more" (Marco, 2026-12-18); none on Your data, read only (name and surname do not
        // change, a new email would lock the commuter out), none on the PIN, asked for again by email.
        if (["rules", "register", "pin"].indexOf(c[2]) === -1) {
          const m = head.appendChild(P.link("welcome.html", PF.manage, { edit: c[2] }));
          m.className = "button button-small button-secondary";
          m.insertAdjacentHTML("afterbegin", P.icon("pencil"));
          m.setAttribute("aria-label", PF.manage + ": " + c[0]);
        }
        if (!c[1].length) { card.appendChild(P.el("p", "muted", S.missing)); return; }
        const ul = card.appendChild(P.el("ul", "profile-values"));
        c[1].forEach(function (v) { ul.appendChild(P.el("li", "", v)); });
        if (c[2] === "pin") newPin(card);
      }, this);
    }
  }

  customElements.define("profile-summary", ProfileSummary);
})();
