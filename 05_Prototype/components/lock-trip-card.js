/*
 * Component: <lock-trip-card>
 * Defined in: SPEC-04 (Architecture)
 * Used by: SPEC-04 (rule 12) and SPEC-07 (rule 6), on the lock screen
 * Reads: the trip followed today (`DATA.profile.trips`), the leg where the configurator puts the commuter, its run in
 *   `DATA.runs` as it stands in the scenario (`Proto.legRide`), `DATA.connections` (the change after the leg)
 * Reacts to: tapping the card, which opens that leg on Run
 */
(function () {
  const P = Proto, K = P.T.lock;

  function hhmm(v) { return String(Math.floor(v / 60) % 24).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"); }

  // <lock-trip-card>: while a leg is under way, a card that stays on the lock screen: the means and line, one leading
  // fact (the stops left to get off, or to the change), a bar of progress along the leg, the arrival and the minutes left.
  // How a card stays on the lock screen of a phone is a technology choice still open.
  class LockTripCard extends HTMLElement {
    connectedCallback() {
      if (!P.scenario.setup || !P.travelDay || !/^leg-\d$/.test(P.at)) return;
      const trip = P.followedTrip(), n = parseInt(P.at.split("-")[1], 10) - 1, leg = trip.legs[n];
      if (!leg) return;
      const ride = P.legRide(leg), mode = P.T.modes[leg.mode] || leg.mode;
      const card = this.appendChild(P.link("run.html", "", { trip: trip.id, leg: n + 1 }));
      card.classList.add("lock-card", "mode-" + leg.mode);
      const head = card.appendChild(P.el("p", "lock-card-head"));
      head.appendChild(P.el("span", "key key-" + leg.mode, ride ? ride.run.service : mode));
      if (ride) head.appendChild(document.createTextNode(" " + P.fill(K.card_to, { to: leg.to })));
      if (ride) {
        // The leading fact: the stops left before the change when this leg leads to it (SPEC-07 rule 6), else to get off.
        const change = DATA.connections.from_run === leg.run;
        card.appendChild(P.el("p", "lock-card-fact", P.fill(change ? K.card_change : K.card_get_off, { n: ride.ahead, stop: leg.to })));
        const bar = card.appendChild(P.el("span", "lock-card-bar"));
        bar.setAttribute("role", "progressbar");
        bar.setAttribute("aria-valuemin", "0"); bar.setAttribute("aria-valuemax", "100");
        bar.setAttribute("aria-valuenow", String(Math.round(ride.done * 100)));
        bar.setAttribute("aria-label", K.card_progress);
        bar.appendChild(P.el("span")).style.width = Math.round(ride.done * 100) + "%";
        card.appendChild(P.el("p", "lock-card-meta", P.fill(K.card_arrival, { arr: hhmm(ride.arr), n: ride.left })));
      } else {
        card.appendChild(P.el("p", "lock-card-fact", P.fill(K.card_own, { mode: mode, n: leg.minutes || "—", to: leg.to })));
      }
      card.setAttribute("aria-label", card.textContent);
    }
  }

  customElements.define("lock-trip-card", LockTripCard);
})();
