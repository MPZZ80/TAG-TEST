/*
 * Component: <alert-detail>
 * Defined in: SPEC-03 (Architecture)
 * Used by: SPEC-03, the page of one notification (alert.html?id=), from "See more" on Alerts
 * Reads: `Proto.alertItems()`, the notification of ?id=
 * Holds (Marco, 2026-12-18): "← Back to Alerts", the title of the card as the title of the page, the date, the whole text,
 *   the trips affected (a small card each, which opens the trip, on the leg for a disruption), when it was sent
 * Reacts to: being opened, which marks the notification read (the dot on its card goes, the badge counts one less)
 */
(function () {
  const P = Proto, A = P.T.alerts;

  class AlertDetail extends HTMLElement {
    connectedCallback() {
      const id = P.params.get("id");
      const a = P.alertItems().find(function (x) { return x.id === id; });
      P.head(this, { back: ["alerts.html", A.back_alerts], title: a ? a.title : P.T.nav.find(function (n) { return n.file === "alerts.html"; }).label });
      if (!a) { this.appendChild(P.el("p", "muted", A.gone)); return; }
      document.title = a.title;
      P.readAlert(a.id);
      this.appendChild(P.el("p", "news-date", a.date));
      (a.body || [a.text]).forEach(function (t) { this.appendChild(P.el("p", "", t)); }, this);
      this.appendChild(P.el("h2", "news-affected", A.affected));
      if (!a.trips.length) this.appendChild(P.el("p", "muted", A.none_affected));
      const trips = this.appendChild(P.el("ul", "news-trips"));
      a.trips.forEach(function (x) {
        const q = Object.assign({ trip: x.t.id, from: "alerts" }, x.on ? { on: x.on } : {}, x.leg != null ? { leg: x.leg } : {});
        const link = trips.appendChild(P.el("li")).appendChild(P.link("save.html", "", q));
        link.className = "news-trip";
        link.appendChild(P.el("span", "news-trip-name", x.t.name));
        link.appendChild(P.el("span", "meta", x.t.from + " → " + x.t.to));
      });
      this.appendChild(P.el("p", "news-sent", P.fill(A.sent_at, a)));
    }
  }

  customElements.define("alert-detail", AlertDetail);
})();
