/*
 * Component: <trip-book>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress), "Book for <price>" of a way opened from Today
 * Used by: SPEC-01, the page Book a trip (PG-24): book.html?way=&dest=
 * Reads: the way in the attribute `way` (an id of `DATA.ways.search.ways`) and the destination in `to`; the day and hour
 *   chosen on Today (`Proto.when`); the payment method of the profile (`Proto.profile.payments`); the signal (configurator)
 * Holds: "← Back to trip" and the profile on one row at the top, no band (as Save a trip); the title, the destination and
 *   the day; the card of the way (<way-list> with `way`); what is booked, leg by leg, with its estimated price and what
 *   booking gives (a ticket with a QR code, a booking confirmed in the service's own app, or nothing booked here: paid on
 *   the spot); the total; the payment method; "Confirm and pay <total>" at the bottom. Then, once the services confirm:
 *   "Booked", the legs booked, "See your tickets" and "Start the trip" (Marco, 2026-12-13)
 * Reacts to: "Confirm and pay", which asks the services (a moment, said aloud), then keeps the booking in this browser
 *   (`Proto.addBooked`: the tickets of Tickets) and shows that it is booked. Nothing is paid
 */
(function () {
  const P = Proto, TD = P.T.today, R = P.T.run;

  function min(t) { const p = t.split(":"); return Number(p[0]) * 60 + Number(p[1]); }
  function hhmm(v) { v = ((v % 1440) + 1440) % 1440; return String(Math.floor(v / 60)).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"); }
  function euros(s) { const m = /([\d.]+)/.exec(s || ""); return m ? Number(m[1]) : 0; }

  // The legs of a way with their times and their stops, as <way-legs> works them out.
  function legsOf(w) {
    const stops = [];
    w.route.forEach(function (p, i) { if (i === 0 || p.mode !== w.route[i - 1].mode || i === w.route.length - 1) stops.push(p.name); });
    let t = min(w.dep);
    return w.legs.map(function (l, n) {
      t += l.wait_before || 0;
      const x = Object.assign({}, l, { dep: hhmm(t), arr: hhmm(t + (l.minutes || 0)), from: stops[n] || stops[stops.length - 2], to: stops[n + 1] || stops[stops.length - 1] });
      t += l.minutes || 0;
      return x;
    });
  }

  class TripBook extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const self = this, id = this.getAttribute("way"), to = this.getAttribute("to") || "";
      const w = DATA.ways.search.ways.find(function (x) { return x.id === id; });
      if (!w) return;
      const day = P.whenDay(), dayText = P.dayName(new Date(day + "T12:00:00"));
      const top = this.appendChild(P.el("div", "save-top"));
      const back = top.appendChild(P.link("way.html", TD.back_trip, { way: id, dest: to }));
      back.classList.add("back");
      back.insertBefore(P.el("span", "back-arrow", "←"), back.firstChild).setAttribute("aria-hidden", "true");
      const me = top.appendChild(P.link("profile.html", ""));
      me.classList.add("app-profile");
      me.setAttribute("aria-label", P.T.profile.title);
      me.innerHTML = P.icon("account-circle");
      const page = this.appendChild(P.el("div", "book-page"));
      const h1 = page.appendChild(P.el("h1", "", TD.book_title));
      h1.tabIndex = -1;
      page.appendChild(P.el("p", "meta", P.fill(TD.book_intro, { to: to.split(",")[0], day: dayText })));
      const card = document.createElement("way-list");
      card.setAttribute("way", id);
      page.appendChild(card);

      // What is booked, leg by leg: what the commuter pays here, and what each leg gives.
      const legs = legsOf(w).filter(function (l) { return l.fare; });
      page.appendChild(P.el("h2", "book-h", TD.book_what));
      const list = page.appendChild(P.el("ul", "book-legs"));
      legs.forEach(function (l) {
        const li = list.appendChild(P.el("li", "book-leg"));
        const head = li.appendChild(P.el("div", "book-leg-head"));
        const chain = document.createElement("way-chain");
        chain.legs = [l];
        head.appendChild(chain);
        head.appendChild(P.el("span", "book-price" + (l.ticket === "spot" ? " meta" : ""), l.fare));
        li.appendChild(P.el("p", "wl-name", l.item || l.text.replace(/\s+[\d.]+\s*km$/, "")));
        if (!l.item) li.appendChild(P.el("p", "meta", P.fill(R.leg_route, { from: l.from, to: l.to }) + " · " + l.dep + " – " + l.arr));
        li.appendChild(P.el("p", "book-gives", TD.book_gives[l.ticket]));
      });
      const paid = legs.filter(function (l) { return l.ticket !== "spot"; });
      const total = paid.reduce(function (s, l) { return s + euros(l.fare); }, 0).toFixed(2);
      const sum = page.appendChild(P.el("p", "book-total"));
      sum.appendChild(P.el("span", "", TD.book_total));
      sum.appendChild(P.el("strong", "", "€ " + total));
      page.appendChild(P.el("p", "meta", TD.book_estimate));

      // The payment method entered at registration; with none, it is added in Profile first.
      const pay = P.profile.payments.find(function (p) { return p.first; }) || P.profile.payments[0];
      page.appendChild(P.el("h2", "book-h", TD.book_pay));
      const payRow = page.appendChild(P.el("p", "book-pay"));
      payRow.insertAdjacentHTML("afterbegin", P.icon("credit-card"));
      if (pay) payRow.appendChild(P.el("span", "", pay.name));
      else payRow.appendChild(P.link("profile.html", TD.book_no_pay));

      const bar = page.appendChild(P.el("div", "actions actions-stack save-bar"));
      const go = bar.appendChild(P.el("button", "button", P.fill(TD.book_pay_button, { price: "€ " + total })));
      go.type = "button";
      const status = page.appendChild(P.el("p", "meta book-status"));
      status.setAttribute("role", "status");
      if (!pay || !P.signal) { go.setAttribute("aria-disabled", "true"); status.textContent = !pay ? TD.book_need_pay : P.T.tickets.book_wait; }
      go.addEventListener("click", function () {
        if (go.getAttribute("aria-disabled") === "true" || go.getAttribute("aria-busy") === "true") return;
        // The services confirm each leg; a moment, then booked. shortcut: always confirmed; a real one can refuse a leg.
        go.setAttribute("aria-busy", "true");
        go.textContent = TD.book_asking;
        status.textContent = TD.book_asking;
        setTimeout(function () {
          const stamp = Date.now().toString(36).toUpperCase();
          const b = { id: "B" + stamp, way: id, to: to, day: day, total: "€ " + total, pay: pay.name,
            legs: paid.map(function (l, i) {
              const op = DATA.operators[l.operator];
              return { text: l.item || l.text, mode: l.mode, operator: l.operator, line: l.line, colour: l.colour, fare: l.fare, ticket: l.ticket,
                dep: l.dep, arr: l.arr, from: l.from, to: l.to, code: (op ? op.mark.toUpperCase() : "PARK") + "-" + day.replace(/-/g, "").slice(2) + "-" + stamp.slice(-5) + i };
            }) };
          P.addBooked(b);
          done(b);
        }, 1200);
      });

      // Booked: what was booked, then the tickets or the trip.
      function done(b) {
        page.textContent = "";
        const ok = page.appendChild(P.el("div", "book-done"));
        ok.insertAdjacentHTML("afterbegin", P.icon("check-circle", "book-done-icon"));
        const h = ok.appendChild(P.el("h1", "", TD.book_done));
        h.tabIndex = -1;
        ok.appendChild(P.el("p", "", P.fill(TD.book_done_text, { to: to.split(",")[0], day: dayText, price: b.total, pay: b.pay })));
        const ul = ok.appendChild(P.el("ul", "book-done-list"));
        b.legs.forEach(function (l) { ul.appendChild(P.el("li", "", l.text + " · " + TD.book_gives_short[l.ticket])); });
        const acts = page.appendChild(P.el("div", "actions actions-stack save-bar"));
        acts.appendChild(P.link("today.html", TD.start_trip, { live: id, dest: to })).className = "button button-secondary";
        const see = acts.appendChild(P.link("tickets.html", TD.book_see));
        see.className = "button";
        see.href += "#booked";
        h.focus();
      }
    }
  }

  customElements.define("trip-book", TripBook);
})();
