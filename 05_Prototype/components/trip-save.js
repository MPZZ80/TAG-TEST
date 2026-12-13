/*
 * Component: <trip-save>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress), "Save to your trips" of a way opened from Today,
 *   and the page of a trip saved
 * Used by: SPEC-01, the page Save a trip (PG-23): save.html?way=&dest= (a way to save) or save.html?trip= (a trip saved,
 *   opened from the saved trips)
 * Reads: the way in the attribute `way` (an id of `DATA.ways.search.ways`) and the destination in `to`, or a trip saved in
 *   `trip` (`Proto.savedTrips()`); holds <way-list> with `way` (the card of the way, as in the results) and <trip-repeat>
 * Holds: "← Back to trip" (or to Profile, for a trip saved) and the profile icon on one row at the top, no band (Marco,
 *   2026-12-13); the title; the card of the way; a name, if the commuter wants one; "Plan this trip", off to start: on,
 *   just once on a day, on set days, some days a week (1 to 7) or some days a month (on a calendar); "Save" at the
 *   bottom, no Skip, no other step. Nothing has to be filled: a trip can be saved as it is, with no name and no day
 * Reacts to: "Plan this trip", which shows when; "Save", which keeps the trip in this browser (`Proto.saveTrips`), with
 *   its name or "To <destination>", and when it is made or no day; then the saved trips, in Profile (profile.html#saved).
 *   A trip saved also has "Delete this trip" and "Start the trip" (today.html?live=&dest=, the live view)
 */
(function () {
  const P = Proto, TD = P.T.today;

  class TripSave extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const saved = P.savedTrips().find(function (t) { return t.id === this.getAttribute("trip"); }, this);
      const id = saved ? saved.way : this.getAttribute("way"), to = saved ? saved.to : this.getAttribute("to") || "";
      const w = DATA.ways.search.ways.find(function (x) { return x.id === id; });
      if (!w) return;
      const top = this.appendChild(P.el("div", "save-top"));
      const back = top.appendChild(saved ? P.link("profile.html", P.fill(P.T.setup.back_to, { name: P.T.profile.title })) : P.link("way.html", TD.back_trip, { way: id, dest: to }));
      back.classList.add("back");
      back.insertBefore(P.el("span", "back-arrow", "←"), back.firstChild).setAttribute("aria-hidden", "true");
      const me = top.appendChild(P.link("profile.html", ""));
      me.classList.add("app-profile");
      me.setAttribute("aria-label", P.T.profile.title);
      me.innerHTML = P.icon("account-circle");
      this.appendChild(P.el("h1", "", saved ? saved.name : TD.save_title));
      this.appendChild(P.el("p", "meta", P.fill(TD.save_intro, { to: to })));
      // The way as one of the results: where it starts, the means it takes, the times (Marco, 2026-12-13).
      const card = document.createElement("way-list");
      card.setAttribute("way", id);
      this.appendChild(card);
      // A name, if the commuter wants one; empty, the trip is called "To <destination>".
      const fields = this.appendChild(P.el("div", "fields"));
      const label = fields.appendChild(P.el("label", "", TD.trip_name_label));
      const name = label.appendChild(P.el("input"));
      name.type = "text";
      name.autocomplete = "off";
      name.placeholder = P.fill(TD.trip_name, { to: to.split(",")[0] });
      name.value = saved && saved.named ? saved.name : "";
      // When: nothing to start; a day, or a repeat, if the commuter wants. A day gone by leaves the trip with no day.
      const r = saved && saved.repeat;
      const toggle = this.appendChild(P.el("label", "check save-plan"));
      const on = toggle.appendChild(P.el("input"));
      on.type = "checkbox";
      on.checked = !!r;
      toggle.appendChild(P.el("span", "", TD.plan_trip));
      const repeat = document.createElement("trip-repeat");
      repeat.setAttribute("calendar", "");
      repeat.repeat = r || { kind: "once", date: DATA.clock.iso };
      this.appendChild(repeat);
      repeat.hidden = !on.checked;
      on.addEventListener("change", function () { repeat.hidden = !on.checked; });
      // A trip saved is deleted from its own page, and started from it like a result (Marco, 2026-12-13).
      if (saved) {
        const del = this.appendChild(P.el("button", "button-tertiary save-delete", TD.delete_this));
        del.type = "button";
        del.addEventListener("click", function () {
          P.saveTrips(P.savedTrips().filter(function (t) { return t.id !== saved.id; }));
          location.href = P.href("profile.html") + "#saved";
        });
      }
      const bar = this.appendChild(P.el("div", "actions actions-stack save-bar"));
      if (saved) bar.appendChild(P.link("today.html", TD.start_trip, { live: id, dest: to })).className = "button button-secondary";
      const save = bar.appendChild(P.el("button", "button", P.T.setup.save));
      save.type = "button";
      save.addEventListener("click", function () {
        if (on.checked && !repeat.check()) return;
        const own = name.value.trim();
        const trip = { id: saved ? saved.id : "S" + Date.now(), way: id, to: to, name: own || name.placeholder, named: !!own, repeat: on.checked ? repeat.value : null };
        P.saveTrips(P.savedTrips().filter(function (t) { return t.id !== trip.id; }).concat([trip]));
        location.href = P.href("profile.html", { saved: "1" }) + "#saved";
      });
    }
  }

  customElements.define("trip-save", TripSave);
})();
