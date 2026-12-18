/*
 * Component: <booked-tickets>
 * Defined in: SPEC-01 (Start page: booking a way of Today, its tickets), SPEC-10 (Tickets)
 * Used by: SPEC-01, SPEC-10, at the top of Tickets (PG-07), above the fare that fits the days (SPEC-11)
 * Reads: the trips booked in this browser (`Proto.booked()`) and the trips planned of the mock data
 *   (`DATA.ticket_trips`), these only in the scenarios set up; the attribute `trip`, the id of one of them; `DATA.operators`; holds <way-chain> and <qr-code>
 * Holds (Marco, 2026-12-14): the trips with tickets, soonest first, each a card: the destination, the day, from → to,
 *   the means, how many tickets and what they cost; a card opens that trip. With `trip`, that
 *   trip: its title, day and price, then one card per leg: its means and line, from → to and the times, its price; a
 *   card opens its ticket big: the QR code with its code, the day it is valid; for a ride shared, the booking confirmed
 *   by the driver with "Open in <service>". With no trip, a card that says so, with "Plan a trip" (Marco, 2026-12-19).
 * Reacts to: a trip's card (tickets.html?trip=); a leg's card, which opens its ticket (a dialog); "Back to Tickets"; "Plan a trip" (today.html)
 */
(function () {
  const P = Proto, TD = P.T.today, K = P.T.tickets;

  function trips() {
    return P.booked().concat(P.scenario.setup ? DATA.ticket_trips || [] : []) // the mock ones only where a trip is set up (Marco, 2026-12-19)
      .sort(function (a, b) { return a.day < b.day ? -1 : a.day > b.day ? 1 : 0; });
  }
  function day(t) { return P.dayName(new Date(t.day + "T12:00:00")); }
  function city(s) { return (s || "").split(",")[0]; }
  function chain(legs) {
    const c = document.createElement("way-chain");
    c.legs = legs;
    return c;
  }
  function name(l) { return l.text.replace(/\s+[\d.]+\s*km$/, ""); }

  // The trips with tickets, each opening its own tickets.
  function list(self, all) {
    const ul = self.appendChild(P.el("ul", "ticket-trips"));
    all.forEach(function (t) {
      const a = ul.appendChild(P.el("li")).appendChild(P.link("tickets.html", "", { trip: t.id }));
      a.className = "card ticket-trip";
      a.appendChild(P.el("span", "ticket-trip-day", day(t)));
      a.appendChild(P.el("strong", "ticket-trip-to", P.fill(K.trip_to, { to: city(t.to) })));
      if (t.from) a.appendChild(P.el("span", "meta", P.fill(K.trip_route, { from: t.from, to: city(t.to) })));
      a.appendChild(chain(t.legs));
      a.appendChild(P.el("span", "meta", P.fill(t.legs.length === 1 ? K.trip_count_one : K.trip_count, { n: t.legs.length, price: t.total })));
    });
  }

  // No ticket yet: how to have one, and the way to Plan (Marco, 2026-12-19); the look of <first-trip-cta>.
  function empty(self) {
    const card = self.appendChild(P.el("div", "card cta"));
    card.appendChild(P.el("h2", "", K.empty_title));
    card.appendChild(P.el("p", "", K.empty_text));
    card.appendChild(P.link("today.html", K.empty_cta)).className = "button";
  }

  // One trip: a card per leg, each opening its ticket.
  function detail(self, t) {
    const b = self.appendChild(P.link("tickets.html", K.back_trips));
    b.className = "button-tertiary back";
    b.insertBefore(P.el("span", "back-arrow", "←"), b.firstChild).setAttribute("aria-hidden", "true");
    self.appendChild(P.el("h2", "tickets-head", P.fill(K.trip_to, { to: city(t.to) })));
    self.appendChild(P.el("p", "meta", day(t) + (t.from ? " · " + P.fill(K.trip_route, { from: t.from, to: city(t.to) }) : "")));
    self.appendChild(P.el("p", "meta", P.fill(K.trip_paid, { price: t.total, pay: t.pay })));
    const ul = self.appendChild(P.el("ul", "booked-legs"));
    t.legs.forEach(function (l, n) {
      const li = ul.appendChild(P.el("li"));
      const op = DATA.operators[l.operator];
      const card = li.appendChild(P.el(l.ticket === "app" ? "div" : "button", "card booked-leg"));
      if (l.ticket !== "app") {
        card.type = "button";
        card.setAttribute("aria-label", K.open_ticket + ": " + name(l));
      }
      const top = card.appendChild(P.el("span", "booked-leg-top"));
      top.appendChild(chain([l]));
      if (l.fare) top.appendChild(P.el("span", "booked-leg-fare", l.fare));
      card.appendChild(P.el("span", "wl-name", name(l)));
      if (l.from) card.appendChild(P.el("span", "meta", P.fill(K.leg_times, { from: l.from, to: l.to, dep: l.dep, arr: l.arr })));
      if (l.ticket !== "app") { // the name of the button hides its content: times and price as its description (A11Y-94)
        const told = [].slice.call(card.querySelectorAll(":scope > .meta, .booked-leg-fare")).reverse();
        told.forEach(function (e, k) { e.id = "booked-leg-" + n + "-" + k; });
        if (told.length) card.setAttribute("aria-describedby", told.map(function (e) { return e.id; }).join(" "));
      }
      if (l.ticket === "app") {
        card.appendChild(P.el("p", "", P.fill(TD.booked_app, { service: op ? op.name : "" })));
        card.appendChild(P.el("p", "meta", P.fill(TD.booked_ref, { code: l.code })));
        const open = card.appendChild(P.el("a", "button button-secondary", P.fill(TD.open_in, { service: op ? op.name : "" })));
        open.href = (op && op.url) || "#";
        open.rel = "noopener";
        open.insertAdjacentHTML("beforeend", P.icon("open-in-new"));
        return;
      }
      // The QR code big and in the middle of the card, to be scanned; the means and the price under it (Marco, 2026-12-18).
      const small = document.createElement("qr-code");
      small.setAttribute("code", l.code);
      small.setAttribute("aria-hidden", "true");
      small.className = "booked-leg-qr";
      card.insertBefore(small, top);
      // The ticket big, for the gate or the conductor.
      const d = li.appendChild(P.el("dialog", "modal qr-dialog"));
      d.setAttribute("aria-label", name(l));
      const x = d.appendChild(P.el("div", "door-dialog-head")).appendChild(P.el("button", "button-tertiary", K.close));
      x.type = "button";
      x.addEventListener("click", function () { d.close(); });
      d.appendChild(P.el("h2", "", name(l)));
      if (l.from) d.appendChild(P.el("p", "meta", P.fill(K.leg_times, { from: l.from, to: l.to, dep: l.dep, arr: l.arr })));
      const big = document.createElement("qr-code");
      big.setAttribute("code", l.code);
      big.setAttribute("label", P.fill(TD.qr_label, { what: name(l) }));
      big.className = "qr-big";
      d.appendChild(big);
      d.appendChild(P.el("p", "ticket-code", l.code));
      d.appendChild(P.el("p", "state-on-time", t.day === DATA.clock.iso ? K.valid_now : P.fill(K.valid_on, { day: day(t) })));
      if (l.fare) d.appendChild(P.el("p", "meta", l.fare + (op ? " · " + op.name : "")));
      d.appendChild(P.el("p", "meta", K.from_device));
      card.addEventListener("click", function () { d.showModal(); });
      d.addEventListener("close", function () { card.focus(); });
    });
  }

  class BookedTickets extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const all = trips();
      this.id = "booked";
      if (!all.length) { empty(this); return; }
      const t = all.find(function (x) { return x.id === this.getAttribute("trip"); }, this);
      if (t) detail(this, t);
      else list(this, all);
    }
  }

  customElements.define("booked-tickets", BookedTickets);
})();
