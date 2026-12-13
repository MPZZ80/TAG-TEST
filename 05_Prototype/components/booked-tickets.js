/*
 * Component: <booked-tickets>
 * Defined in: SPEC-01 (Start page: booking a way of Today, its tickets)
 * Used by: SPEC-01, at the top of Tickets (PG-07), before the tickets of the mock data (<ticket-list>, SPEC-10)
 * Reads: the trips booked in this browser (`Proto.booked()`); `DATA.operators`; holds <way-chain> and <qr-code>
 * Holds: one card per trip booked: the destination, the day, the total; then each leg booked: its means and line, where
 *   and when, and its ticket: a QR code (a train, a coach, a bus, the underground, a car park), shown big in one tap; or,
 *   for a ride shared, the booking confirmed by the driver with "Open in <service>" (Marco, 2026-12-13). Nothing when
 *   nothing is booked.
 * Reacts to: "Show ticket", which opens the QR code big with its code (a dialog); "Open in <service>", a link to the service
 */
(function () {
  const P = Proto, TD = P.T.today, K = P.T.tickets;

  class BookedTickets extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const list = P.booked();
      if (!list.length) return;
      this.id = "booked";
      this.appendChild(P.el("h2", "booked-title", TD.booked_title));
      list.forEach(function (b) {
        const card = this.appendChild(P.el("section", "card booked-trip"));
        card.appendChild(P.el("h3", "", P.fill(TD.booked_head, { to: b.to.split(",")[0], day: P.dayName(new Date(b.day + "T12:00:00")) })));
        card.appendChild(P.el("p", "meta", P.fill(TD.booked_paid, { price: b.total, pay: b.pay })));
        const ul = card.appendChild(P.el("ul", "booked-legs"));
        b.legs.forEach(function (l) {
          const li = ul.appendChild(P.el("li", "booked-leg"));
          const chain = document.createElement("way-chain");
          chain.legs = [l];
          li.appendChild(chain);
          li.appendChild(P.el("p", "wl-name", l.text.replace(/\s+[\d.]+\s*km$/, "")));
          if (l.mode !== "car" || l.ticket === "app") li.appendChild(P.el("p", "meta", P.fill(P.T.run.leg_route, { from: l.from, to: l.to }) + " · " + l.dep + " – " + l.arr));
          const op = DATA.operators[l.operator];
          if (l.ticket === "app") {
            li.appendChild(P.el("p", "", P.fill(TD.booked_app, { service: op ? op.name : "" })));
            li.appendChild(P.el("p", "meta", P.fill(TD.booked_ref, { code: l.code })));
            const open = li.appendChild(P.el("a", "button button-secondary", P.fill(TD.open_in, { service: op ? op.name : "" })));
            open.href = (op && op.url) || "#";
            open.rel = "noopener";
            open.insertAdjacentHTML("beforeend", P.icon("open-in-new"));
            return;
          }
          // A ticket with a QR code: small in the card, big in one tap for the gate or the conductor.
          const row = li.appendChild(P.el("div", "booked-qr-row"));
          const small = document.createElement("qr-code");
          small.setAttribute("code", l.code);
          small.setAttribute("label", P.fill(TD.qr_label, { what: l.text }));
          row.appendChild(small);
          const show = row.appendChild(P.el("button", "button", K.show));
          show.type = "button";
          const d = li.appendChild(P.el("dialog", "modal qr-dialog"));
          d.setAttribute("aria-label", l.text);
          const x = d.appendChild(P.el("div", "door-dialog-head")).appendChild(P.el("button", "button-tertiary", K.close));
          x.type = "button";
          x.addEventListener("click", function () { d.close(); });
          d.appendChild(P.el("h2", "", l.text.replace(/\s+[\d.]+\s*km$/, "")));
          const big = document.createElement("qr-code");
          big.setAttribute("code", l.code);
          big.setAttribute("label", P.fill(TD.qr_label, { what: l.text }));
          big.className = "qr-big";
          d.appendChild(big);
          d.appendChild(P.el("p", "ticket-code", l.code));
          d.appendChild(P.el("p", "state-on-time", K.valid_now));
          d.appendChild(P.el("p", "meta", K.from_device));
          show.addEventListener("click", function () { d.showModal(); });
          d.addEventListener("close", function () { show.focus(); });
        });
      }, this);
      if (location.hash === "#booked") this.scrollIntoView();
    }
  }

  customElements.define("booked-tickets", BookedTickets);
})();
