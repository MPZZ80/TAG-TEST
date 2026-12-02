/*
 * Component: <profile-summary>
 * Defined in: SPEC-01 (Information architecture, Profile)
 * Used by: SPEC-01, the Profile page (PG-21), reached from the profile icon of <app-bar>
 * Reads: `Proto.profile`: the mock commuter once set up; with nothing set up, what was entered at registration, kept in
 *   this browser (account, preferences, getting around, doors, channels, position, payment); `DATA.profile.own_rules` once
 *   set up; `DATA.modes` for the names of the means; what is not there is "Missing"
 * Reacts to: "Change" on each card, which opens the set-up at that step (setup.html?step=…)
 */
(function () {
  const P = Proto;


  // <profile-summary>: everything entered at registration and in the set-up, one card each, each changed in the set-up
  // (Marco, 2026-11-30: "l'icona per andare al profilo dove troveremo tutte le cose che inseriremo durante la registrazione").
  class ProfileSummary extends HTMLElement {
    connectedCallback() {
      const pr = P.profile, set = P.scenario.setup, S = P.T.setup, PF = P.T.profile, r = DATA.profile.own_rules, modeName = P.modeName;
      const pf = pr.preferences;
      const cards = [
        [PF.account, [pr.account.first_name + " " + pr.account.last_name, pr.account.email], null],
        [S.steps.prefs, pf.long.length || pf.short.length ? [PF.long + ": " + (pf.long.map(modeName).join(", ") || "—"), PF.short + ": " + (pf.short.map(modeName).join(", ") || "—")] : [], "prefs"],
        [S.steps.access, pr.access.map(function (k) { return S.access_options[k]; }), "access"],
        [S.steps.doors, pr.doors.map(function (d) { return d.name + " · " + d.place; }), "doors"],
        [S.steps.rules, set ? [P.fill(PF.rules, { change: r.min_change, margin: r.margin, max: r.max_changes })].concat(r.per_station.map(function (x) { return x.station + ": " + x.minutes + " min"; }), r.own_leg ? [r.own_leg] : []) : [], "rules"],
        [S.steps.channels, pr.channels, "channels"],
        [S.steps.position, set || P.registered ? [pr.position ? PF.position_on : PF.position_off] : [], "position"],
        [S.steps.payment, pr.payments.map(function (m) { return m.name; }), "payment"]
      ];
      cards.forEach(function (c) {
        const card = this.appendChild(P.el("section", "card profile-card"));
        const head = card.appendChild(P.el("div", "profile-head"));
        head.appendChild(P.el("h2", "", c[0]));
        if (c[2]) head.appendChild(P.link("setup.html", PF.change, { step: c[2] })).setAttribute("aria-label", PF.change + ": " + c[0]);
        if (!c[1].length) { card.appendChild(P.el("p", "muted", S.missing)); return; }
        const ul = card.appendChild(P.el("ul", "profile-values"));
        c[1].forEach(function (v) { ul.appendChild(P.el("li", "", v)); });
      }, this);
      this.appendChild(P.el("p", "meta", PF.not_kept));
    }
  }

  customElements.define("profile-summary", ProfileSummary);
})();
