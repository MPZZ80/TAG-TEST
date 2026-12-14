/*
 * Component: <saved-trips>
 * Defined in: SPEC-01 (Information architecture, Profile), the trips saved from a way found on Today
 * Used by: SPEC-01, the Profile page (PG-21), first, under the anchor #saved (Marco, 2026-12-13: "al momento mettilo
 *   dentro il profilo")
 * Reads: the trips saved in this browser (`Proto.savedTrips()`), their ways in `DATA.ways.search.ways`
 * Holds: on Profile, the count only ("2 trips saved") and "Manage" (profile.html?show=trips, Marco, 2026-12-14); with the
 *   attribute `list`, one row per trip: its name, how often it is made and the next day, or "No day set" (saved with no day, or once
 *   on a day gone by); "Open", which opens the trip (save.html?trip=), and "Delete"; no banner;
 *   then History, the trips started and not saved (`Proto.history()`), each with "Open" (the way) and "Save"
 * Reacts to: "Delete", which takes the trip away (the focus to the title)
 */
(function () {
  const P = Proto, TD = P.T.today;

  class SavedTrips extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const self = this;
      this.id = "saved";
      const card = this.appendChild(P.el("section", "card profile-card"));
      if (!this.hasAttribute("list")) {
        const PF = P.T.profile, n = P.savedTrips().length;
        const head = card.appendChild(P.el("div", "profile-head"));
        head.appendChild(P.el("h2", "", TD.saved_trips));
        head.appendChild(P.link("profile.html", PF.manage, { show: "trips" })).setAttribute("aria-label", PF.manage + ": " + TD.saved_trips);
        card.appendChild(P.el("ul", "profile-values")).appendChild(P.el("li", n ? "" : "muted", !n ? PF.trips_none : n === 1 ? PF.trips_one : P.fill(PF.trips_many, { n: n })));
        return;
      }
      const h = card.appendChild(P.el("h2", "visually-hidden", TD.saved_trips)); // the page has the title already
      h.tabIndex = -1;
      const list = card.appendChild(P.el("ul", "profile-values saved-list"));
      function draw() {
        list.textContent = "";
        const trips = P.savedTrips();
        if (!trips.length) list.appendChild(P.el("li", "muted", TD.saved_none));
        trips.forEach(function (t) {
          const li = list.appendChild(P.el("li", "saved-trip"));
          li.appendChild(P.el("p", "saved-name", t.name));
          // Once on a day gone by, the trip stays saved with no day (Marco, 2026-12-13).
          const next = P.nextDay(t.repeat), gone = t.repeat && t.repeat.kind === "once" && !next;
          li.appendChild(P.el("p", "meta", !t.repeat || gone ? TD.no_day : P.repeatText(t.repeat) + (next ? " · " + P.fill(TD.next_on, { day: P.dayName(next) }) : "")));
          const row = li.appendChild(P.el("div", "saved-actions"));
          const open = row.appendChild(P.link("save.html", TD.open_trip, { trip: t.id }));
          open.classList.add("button", "button-small", "button-secondary");
          const del = row.appendChild(P.el("button", "button-tertiary button-small", TD.delete_trip));
          del.type = "button";
          del.setAttribute("aria-label", TD.delete_trip + ": " + t.name);
          del.addEventListener("click", function () {
            P.saveTrips(P.savedTrips().filter(function (x) { return x.id !== t.id; }));
            draw();
            h.focus();
          });
        });
      }
      draw();
      // The trips started and not saved, to find them again: open the way, or save it.
      const past = P.history();
      if (past.length) {
        const hc = this.appendChild(P.el("section", "card profile-card"));
        hc.appendChild(P.el("h2", "", TD.history));
        const ul = hc.appendChild(P.el("ul", "profile-values saved-list"));
        past.forEach(function (t) {
          const li = ul.appendChild(P.el("li", "saved-trip"));
          li.appendChild(P.el("p", "saved-name", P.fill(TD.trip_name, { to: t.to.split(",")[0] })));
          li.appendChild(P.el("p", "meta", P.fill(TD.started_on, { day: P.dayName(new Date(t.day + "T12:00:00")) })));
          const row = li.appendChild(P.el("div", "saved-actions"));
          const open = row.appendChild(P.link("way.html", TD.open_trip, { way: t.way, dest: t.to }));
          open.classList.add("button", "button-small", "button-secondary");
          const keep = row.appendChild(P.link("save.html", TD.save_short, { way: t.way, dest: t.to }));
          keep.classList.add("button", "button-small", "button-secondary");
        });
      }
      if (location.hash === "#saved") setTimeout(function () { self.scrollIntoView(); }, 0);
    }
  }

  customElements.define("saved-trips", SavedTrips);
})();
