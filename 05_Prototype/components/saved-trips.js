/*
 * Component: <saved-trips>
 * Defined in: SPEC-01 (Information architecture, Profile), the trips saved from a way found on Today
 * Used by: SPEC-01, the Profile page (PG-21), first, under the anchor #saved (Marco, 2026-12-13: "al momento mettilo
 *   dentro il profilo")
 * Reads: the trips saved in this browser (`Proto.savedTrips()`), their ways in `DATA.ways.search.ways`
 * Holds: on Profile, the count only ("2 trips saved") and "Manage" (profile.html?show=trips, Marco, 2026-12-14; in the
 *   test, the page Trips, trips.html, Marco, 2026-12-16, and "See more" opens the trip with from=trips); with the
 *   attribute `list`, one row per trip: its name, "From <start> to <destination>" under it, and on the right "See more"
 *   with an eye, which opens the trip (save.html?trip=); no day and no Delete there: it is deleted on its own page
 *   (Marco, 2026-12-14); no banner;
 *   then History, the trips started and not saved (`Proto.history()`), each with "Open" (the way) and "Save"
 * Reacts to: "See more"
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
        const m = head.appendChild(P.test ? P.link("trips.html", PF.manage) : P.link("profile.html", PF.manage, { show: "trips" }));
        m.className = "button button-small button-secondary"; // as "See more" (Marco, 2026-12-18)
        m.insertAdjacentHTML("afterbegin", P.icon("pencil"));
        m.setAttribute("aria-label", PF.manage + ": " + TD.saved_trips);
        card.appendChild(P.el("ul", "profile-values")).appendChild(P.el("li", n ? "" : "muted", !n ? PF.trips_none : n === 1 ? PF.trips_one : P.fill(PF.trips_many, { n: n })));
        return;
      }
      const h = card.appendChild(P.el("h2", "visually-hidden", TD.saved_trips)); // the page has the title already
      h.tabIndex = -1;
      const list = card.appendChild(P.el("ul", "profile-values saved-list"));
      function draw() {
        list.textContent = "";
        const skip = self.skip || [], trips = P.savedTrips().filter(function (t) { return skip.indexOf(t.id) === -1; }); // .skip: ids listed elsewhere on the page (Trips)
        if (!trips.length) list.appendChild(P.el("li", "muted", TD.saved_none));
        trips.forEach(function (t) {
          // The name, then where it goes, as a name chosen may not say it (Marco, 2026-12-14); "See more" on the right.
          const li = list.appendChild(P.el("li", "saved-trip saved-row"));
          const text = li.appendChild(P.el("div", "saved-text"));
          text.appendChild(P.el("p", "saved-name", t.name));
          text.appendChild(P.el("p", "meta", P.fill(TD.from_to, { from: (t.from || P.T.place.position).split(",")[0], to: t.to.split(",")[0] })));
          const open = li.appendChild(P.link("save.html", "", P.test ? { trip: t.id, from: "trips" } : { trip: t.id }));
          open.classList.add("button", "button-small", "button-secondary");
          open.innerHTML = P.icon("eye");
          open.appendChild(P.el("span", "", TD.see_more));
          open.setAttribute("aria-label", TD.see_more + ": " + t.name);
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
