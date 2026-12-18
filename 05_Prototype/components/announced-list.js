/*
 * Component: <announced-list>
 * Defined in: SPEC-03 (Architecture)
 * Used by: SPEC-03, the page Alerts
 * Reads: `Proto.alertItems()` (a leg late or cancelled in the scenario, then `DATA.alerts.announced`), the news already
 *   opened (`Proto.alertsRead`)
 * Holds: one card per news (Marco, 2026-12-18): the date, the title in bold, a dot while it is not read; opened, the
 *   details and the trips it touches, a small card each that opens the trip (on the leg, for a disruption); at the bottom, in small capitals, when it was sent. No source, no "when you are told"
 * Reacts to: a card opened, which marks it read (the dot goes, the badge on the bell counts one less)
 */
(function () {
  const P = Proto, A = P.T.alerts;

  // <announced-list>: works and strikes announced for coming travel days, each a card that opens on its details.
  class AnnouncedList extends HTMLElement {
    connectedCallback() {
      const list = P.el("ul", "list");
      const read = P.alertsRead();
      P.alertItems().forEach(function (a) {
        const li = list.appendChild(P.el("li", "card news-card"));
        const box = li.appendChild(P.el("details"));
        const sum = box.appendChild(P.el("summary"));
        const head = sum.appendChild(P.el("span", "news-head"));
        head.appendChild(P.el("span", "news-date", a.date));
        head.appendChild(P.el("span", "news-title", a.title));
        if (read.indexOf(a.id) === -1) {
          sum.appendChild(P.el("span", "news-dot")).setAttribute("aria-hidden", "true");
          sum.appendChild(P.el("span", "visually-hidden news-new", ", " + A.new_one));
        }
        box.appendChild(P.el("p", "", a.text));
        // The trips it touches, a small card each, to the trip (on that day and leg, for a disruption) (Marco, 2026-12-18).
        box.appendChild(P.el("h3", "news-affected", A.affected));
        if (!a.trips.length) box.appendChild(P.el("p", "muted", A.none_affected));
        const trips = box.appendChild(P.el("ul", "news-trips"));
        a.trips.forEach(function (x) {
          const q = Object.assign({ trip: x.t.id, from: "alerts" }, x.on ? { on: x.on } : {}, x.leg != null ? { leg: x.leg } : {});
          const link = trips.appendChild(P.el("li")).appendChild(P.link("save.html", "", q));
          link.className = "news-trip";
          link.appendChild(P.el("span", "news-trip-name", x.t.name));
          link.appendChild(P.el("span", "meta", x.t.from + " → " + x.t.to));
        });
        li.appendChild(P.el("p", "news-sent", P.fill(A.sent_at, a)));
        box.addEventListener("toggle", function () {
          if (!box.open) return;
          sum.querySelectorAll(".news-dot, .news-new").forEach(function (x) { x.remove(); });
          P.readAlert(a.id);
        });
      });
      this.appendChild(list);
    }
  }

  customElements.define("announced-list", AnnouncedList);
})();
