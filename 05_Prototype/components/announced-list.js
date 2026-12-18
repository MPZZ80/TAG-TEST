/*
 * Component: <announced-list>
 * Defined in: SPEC-03 (Architecture)
 * Used by: SPEC-03, the page Alerts
 * Reads: `Proto.alertItems()` (a leg late or cancelled in the scenario, then `DATA.alerts.announced`), the notifications
 *   already opened (`Proto.alertsRead`)
 * Holds: one card per notification (Marco, 2026-12-18): the date, the title in bold, when it was sent in small capitals,
 *   "See more"; a red dot of 8px at the top right while it is not read. No details on the card: they are on its page
 * Reacts to: "See more", which opens the notification on its page (alert.html?id=), where it is read
 */
(function () {
  const P = Proto, A = P.T.alerts;

  class AnnouncedList extends HTMLElement {
    connectedCallback() {
      const list = this.appendChild(P.el("ul", "list"));
      const read = P.alertsRead();
      P.alertItems().forEach(function (a) {
        const li = list.appendChild(P.el("li", "card news-card"));
        li.appendChild(P.el("p", "news-date", a.date));
        li.appendChild(P.el("h2", "news-title", a.title));
        if (read.indexOf(a.id) === -1) {
          li.appendChild(P.el("span", "news-dot")).setAttribute("aria-hidden", "true");
          li.querySelector(".news-title").appendChild(P.el("span", "visually-hidden", ", " + A.new_one));
        }
        li.appendChild(P.el("p", "news-sent", P.fill(A.sent_at, a)));
        const more = li.appendChild(P.link("alert.html", A.see_more, { id: a.id }));
        more.className = "button button-secondary button-small news-more";
        more.setAttribute("aria-label", A.see_more + ": " + a.title);
      });
    }
  }

  customElements.define("announced-list", AnnouncedList);
})();
