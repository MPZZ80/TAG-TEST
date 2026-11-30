/*
 * Component: <profile-summary>
 * Defined in: SPEC-01 (Information architecture, Profile)
 * Used by: SPEC-01, the Profile page (PG-21), reached from the profile icon of <app-bar>
 * Reads: `DATA.profile` once set up (account, preferences, needs, doors, own rules, channels, position), `DATA.payments`,
 *   `DATA.modes` for the names of the means; before the set-up only the account, the rest missing
 * Reacts to: "Change" on each card, which opens the set-up at that step (setup.html?step=…)
 */
(function () {
  const P = Proto;

  function modeName(id) { let n = id; DATA.modes.forEach(function (g) { g.modes.forEach(function (m) { if (m.id === id) n = m.name; }); }); return n; }

  // <profile-summary>: everything entered at registration and in the set-up, one card each, each changed in the set-up
  // (Marco, 2026-11-30: "l'icona per andare al profilo dove troveremo tutte le cose che inseriremo durante la registrazione").
  class ProfileSummary extends HTMLElement {
    connectedCallback() {
      const pr = DATA.profile, set = P.scenario.setup, S = P.T.setup, PF = P.T.profile, r = pr.own_rules;
      const cards = [
        [PF.account, [pr.account.first_name + " " + pr.account.last_name, pr.account.email], null],
        [S.steps.prefs, set ? [PF.long + ": " + pr.preferences.long.map(modeName).join(", "), PF.short + ": " + pr.preferences.short.map(modeName).join(", ")] : [], "prefs"],
        [S.steps.access, set ? pr.needs.access.map(function (k) { return S.access_options[k]; }) : [], "access"],
        [S.steps.doors, set ? pr.doors.map(function (d) { return d.name + " · " + d.place; }) : [], "doors"],
        [S.steps.rules, set ? [P.fill(PF.rules, { change: r.min_change, margin: r.margin, max: r.max_changes })].concat(r.per_station.map(function (x) { return x.station + ": " + x.minutes + " min"; }), r.own_leg ? [r.own_leg] : []) : [], "rules"],
        [S.steps.channels, set ? pr.channels : [], "channels"],
        [S.steps.position, set ? [pr.position ? PF.position_on : PF.position_off] : [], "position"],
        [S.steps.payment, set ? DATA.payments.map(function (m) { return m.name; }) : [], "payment"]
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
