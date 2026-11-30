/*
 * Component: <trip-list>
 * Defined in: SPEC-17 (Architecture)
 * Used by: SPEC-04 (the other trips, under the trip of the day), SPEC-17 (the Trips page, with `manage`)
 * Reads: `DATA.profile.trips`; attributes `heading` (a title over the list), `exclude` (a trip left out), `manage`
 * Reacts to: with `manage`, "Edit" by the name of each trip (the trip's doors in the search of Ways), and "Follow today"
 *   on each trip not followed, which moves the mark "Followed today" to it; shown, not kept
 */
(function () {
  const P = Proto, TR = P.T.trips;

  // <trip-list>: the commuter's trips door to door, one <trip-card> each; with `manage`, the controls of SPEC-17.
  class TripList extends HTMLElement {
    connectedCallback() {
      const exclude = this.getAttribute("exclude"), manage = this.hasAttribute("manage");
      const trips = DATA.profile.trips.filter(function (t) { return t.id !== exclude; });
      if (!trips.length) return;
      if (this.getAttribute("heading")) this.appendChild(P.el("h2", "", this.getAttribute("heading")));
      const note = P.el("p", "meta");
      note.setAttribute("role", "status");
      note.tabIndex = -1;
      const box = this.appendChild(P.el("div")); // in the page first, so that each <trip-card> draws itself before its controls
      const badges = [];
      function say(text) { note.textContent = text; }
      trips.forEach(function (t) {
        const card = document.createElement("trip-card");
        card.setAttribute("trip", t.id);
        box.appendChild(card);
        if (!manage) return;
        const title = card.querySelector("h3"), link = title.querySelector("a");
        title.id = "trip-title-" + t.id; // each Edit and Follow names its trip (WCAG 2.4.6)
        // The trip followed today, marked; "Follow today" on the others moves the mark (rule 2).
        title.appendChild(document.createTextNode(" "));
        const badge = title.appendChild(P.el("span", "badge badge-active", TR.monitored));
        // "Edit" by the name: the trip's two doors in the search of Ways (Marco, 2026-11-30).
        const head = P.el("div", "trip-head");
        card.insertBefore(head, title);
        head.appendChild(title);
        const edit = head.appendChild(P.link("ways.html", TR.edit, { from: P.doorName(t.from), to: P.doorName(t.to) }));
        edit.className = "button button-xs button-secondary";
        edit.insertAdjacentHTML("afterbegin", P.icon("pencil"));
        edit.setAttribute("aria-describedby", title.id);
        const follow = card.appendChild(P.el("button", "button button-small", TR.monitor));
        follow.type = "button";
        follow.setAttribute("aria-describedby", title.id);
        const row = { badge: badge, follow: follow };
        badges.push(row);
        function mark(on) { badge.hidden = !on; follow.hidden = on; }
        mark(!!t.monitored);
        follow.addEventListener("click", function () {
          badges.forEach(function (r) { r.badge.hidden = r !== row; r.follow.hidden = r === row; });
          say(P.fill(TR.followed_now, { name: link.textContent }));
          note.focus(); // the button pressed is hidden: focus goes to the message, not lost (WCAG 2.4.3)
        });
      });
      if (!manage) return;
      this.appendChild(note);
    }
  }

  customElements.define("trip-list", TripList);
})();
