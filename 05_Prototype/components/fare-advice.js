/*
 * Component: <fare-advice>
 * Defined in: SPEC-11 (Architecture), used only there
 * Used by: SPEC-11, on the Tickets page, below the tickets
 * Reads: `DATA.fares`; how often the commuter makes the followed trip, `repeat` of `DATA.profile.trips`
 * Reacts to: "One day less" and "One day more", which correct the count of days and work the comparison out again (shown, not kept)
 */
(function () {
  const P = Proto, K = P.T.fare;

  function euro(n) { return "€ " + n.toFixed(2); }

  // The cost of one fare for a number of rides; null when its price is not known (When things go wrong).
  // shortcut: a carnet is costed per ride used, as if the rides left over were used later; a pass is the price of the
  // period (4 weeks, OQ-25), whatever the days. Upgrade when real fares and their validity come from operators.
  function cost(o, rides) {
    if (o.price == null) return null;
    if (o.kind === "single") return o.price * rides;
    if (o.kind === "carnet") return o.price / o.rides * rides;
    return o.price;
  }

  // <fare-advice>: the days travelled over the period, the cost of each fare for those days, the cheapest, and the
  // saving against the fare held (rules 1-4).
  class FareAdvice extends HTMLElement {
    connectedCallback() {
      const F = DATA.fares, trip = P.followedTrip(), expected = P.repeatDays(trip.repeat);
      const card = this.appendChild(P.el("section", "card"));
      card.appendChild(P.el("h2", "", K.title));
      card.appendChild(P.el("p", "muted", P.fill(K.for_trip, { trip: trip.name })));

      // How often the commuter said they make the trip (SPEC-01, Initial set-up, step 3), changed in the set-up.
      const said = card.appendChild(P.el("p", "", expected != null ? P.fill(K.expected, { repeat: P.repeatText(trip.repeat), n: expected }) + " " : K.no_expected + " "));
      said.appendChild(P.link("setup.html", K.change, { step: "repeat" }));

      // The days actually travelled, from completed trips; with none yet, the days expected over the period (rule 1).
      let days = F.days_travelled != null ? F.days_travelled : expected || 0;
      card.appendChild(P.el("p", "meta", F.days_travelled != null ? K.from_trips : K.from_expected));
      const row = card.appendChild(P.el("p", "actions"));
      row.appendChild(P.el("span", "", P.fill(K.days, { period: F.period }) + " "));
      const less = row.appendChild(P.el("button", "", K.less_sign));
      less.setAttribute("aria-label", K.less);
      const count = row.appendChild(P.el("strong"));
      count.setAttribute("aria-live", "polite"); // the new count is read out after − or + (WCAG 4.1.3)
      const more = row.appendChild(P.el("button", "", K.more_sign));
      more.setAttribute("aria-label", K.more);
      card.appendChild(P.el("p", "meta", K.correct_hint));

      card.appendChild(P.el("h3", "", K.compare));
      const list = card.appendChild(P.el("ul"));
      const result = card.appendChild(P.el("p"));
      result.setAttribute("role", "status");

      function draw() {
        count.textContent = days;
        less.disabled = days === 0;
        const rides = days * F.trips_per_day;
        const priced = F.options.map(function (o) { return { o: o, c: cost(o, rides) }; });
        const known = priced.filter(function (x) { return x.c != null; });
        const best = known.reduce(function (a, b) { return b.c < a.c ? b : a; }, known[0]);
        const held = priced.find(function (x) { return x.o.id === F.held; });
        list.textContent = "";
        priced.forEach(function (x) {
          const li = list.appendChild(P.el("li", "", x.o.name + ": " + (x.c == null ? K.unknown : euro(x.c))));
          if (x === best) li.appendChild(P.el("span", "badge badge-active", K.cheapest));
          if (x === held) li.appendChild(P.el("span", "badge", K.held));
        });
        if (!best || !held || held.c == null) result.textContent = "";
        else if (best === held || best.c === held.c) result.textContent = K.held_best;
        else result.textContent = P.fill(K.saves, { name: best.o.name, amount: euro(held.c - best.c), held: held.o.name.toLowerCase() });
      }
      less.addEventListener("click", function () { if (days > 0) { days--; draw(); } });
      more.addEventListener("click", function () { days++; draw(); });
      draw();
    }
  }

  customElements.define("fare-advice", FareAdvice);
})();
