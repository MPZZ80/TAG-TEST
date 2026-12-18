/*
 * Component: <trip-save>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress), "Save to your trips" of a way opened from Today,
 *   and the page of a trip saved
 * Used by: SPEC-01, the page Save a trip (PG-23): save.html?way=&dest= (a way to save) or save.html?trip= (a trip saved,
 *   opened from the saved trips)
 * Reads: the way in the attribute `way` (an id of `DATA.ways.search.ways`) and the destination in `to`, or a trip saved in
 *   `trip` (`Proto.savedTrips()`); holds <way-list> with `way` (the card of the way, as in the results) and <repeat-pick>
 * With `on` (a day) and a trip saved: the trip of that day (Marco, 2026-12-14): title, From and To, the card of its way
 *   that day (the one switched to, if any), a yellow triangle by each leg with a problem and, under the card, what it is
 *   ("High-speed 9707 late 18 min"); switched for that day, "Switch back to original trip"; the legs one after the other (<way-legs>), "Search for alternatives" by the leg with
 *   the problem (today.html?dest=&exclude=&switch=); "Start the trip", not when a leg is cancelled. No name, date or repeat
 * Holds: "← Back to trip" (for a trip saved, "← Back to Saved trips", or "← Back" to the map when opened from Next trip) and the profile icon on one row at the top, no band (Marco,
 *   2026-12-13); the title; From (the start typed, or "Your position") and To (Marco, 2026-12-14); the card of the way; a
 *   name, if the commuter wants one; "Repeat", "Does not repeat ⌄" to start, as in a calendar app (<repeat-pick>); "Save" at the
 *   bottom, no Skip, no other step. Nothing has to be filled: a trip can be saved as it is, with no name and no day
 * Reacts to: "Save", which keeps the trip in this browser (`Proto.saveTrips`), with its start: from "Your position",
 *   the address of the position, shown in From as soon as it is found (Marco, 2026-12-14), and with
 *   its name or "To <destination>" ("… alternative 1" when the same name already goes from there to the same place; the
 *   same legs twice are not saved, and the page says which trip it is: Marco, 2026-12-18), and when it is made or no day; then back to the way it was saved from, with a banner
 *   "Trip saved" (way.html?way=&dest=&saved=1, Marco, 2026-12-14), or, for a trip saved, to the saved trips of Profile
 *   (profile.html?show=trips). A trip saved has no Save: "Start the trip" (today.html?live=&dest=, the live view), then
 *   "Delete this trip", red, with a bin, asked first in a dialog (<confirm-choice>); planned on a day or repeated, "The
 *   trip will start automatically on <next day>" above them; what is changed on it is kept at each change (Marco, 2026-12-14)
 */
(function () {
  const P = Proto, TD = P.T.today;

  class TripSave extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const saved = P.tripById(this.getAttribute("trip")); // a saved trip, or "active", the trip under way (the test)
      const active = saved && saved.id === "active";
      // ?on=<day>: the trip of that day (Marco, 2026-12-14): its way that day, with its problems, no name, day or repeat.
      const on = saved && this.getAttribute("on");
      const id = saved ? (on ? P.tripWay(saved, on) : saved.way) : this.getAttribute("way"), to = saved ? saved.to : this.getAttribute("to") || "";
      const w = DATA.ways.search.ways.find(function (x) { return x.id === id; });
      if (!w) return;
      const top = this.appendChild(P.el("div", "save-top"));
      // A trip saved goes back to where it was opened from: the map ("Back", from Next trip) or the saved trips (Marco, 2026-12-14).
      const map = saved && P.params.get("from") === "map";
      const fromTrips = saved && P.params.get("from") === "trips"; // from the page Trips, in the test (Marco, 2026-12-16)
      const fromAlerts = saved && P.params.get("from") === "alerts"; // from a notification of Alerts (Marco, 2026-12-18)
      const back = top.appendChild(fromAlerts ? P.link("alerts.html", P.T.alerts.back_alerts) : active ? P.link("today.html", TD.back_trip, { live: saved.way, dest: saved.to }) : map ? P.link("today.html", P.T.setup.back) : fromTrips ? P.link("trips.html", P.fill(P.T.setup.back_to, { name: P.T.trips.title })) : saved ? P.link("profile.html", P.fill(P.T.setup.back_to, { name: TD.saved_trips }), { show: "trips" }) : P.link("way.html", TD.back_trip, { way: id, dest: to }));
      back.classList.add("back");
      back.insertBefore(P.el("span", "back-arrow", "←"), back.firstChild).setAttribute("aria-hidden", "true");
      const me = top.appendChild(P.link("profile.html", ""));
      me.classList.add("app-profile");
      me.setAttribute("aria-label", P.T.profile.title);
      P.avatar(me);
      this.appendChild(P.el("h1", "", saved ? saved.name : TD.save_title));
      // From and To under the title, the start as typed or "Your position" (Marco, 2026-12-14); kept with the trip.
      let from = saved ? saved.from || P.T.place.position : P.start() || P.T.place.position;
      let fromAt = saved ? saved.from_at : P.start() ? P.placeOf(P.start()) : null;
      const ends = this.appendChild(P.el("dl", "save-ends"));
      const dds = [[TD.from, from], [TD.to, to]].map(function (e) { ends.appendChild(P.el("dt", "", e[0])); return ends.appendChild(P.el("dd", "", e[1])); });
      // From "Your position": the address where the commuter is now, kept with the trip, so that it starts from there when
      // opened again, wherever the commuter is then (Marco, 2026-12-14).
      const here = !saved && !P.start() && P.realHere();
      const ready = here ? P.addressOf(here).then(function (a) { if (a) { from = a; fromAt = here; dds[0].textContent = a; } }) : Promise.resolve();
      // The way as one of the results: where it starts, the means it takes, the times (Marco, 2026-12-13).
      if (on) w.legs.forEach(function (l, i, legs) { l.problem = P.legProblem(l, i, legs); }); // the triangles of the card and of the legs
      const card = document.createElement("way-list");
      card.setAttribute("way", id);
      this.appendChild(card);
      if (on) {
        // Under the card, what is wrong, leg by leg; then the legs one after the other, as on a way found, "Search for
        // alternatives" by the leg with the problem: the results without this way, a way chosen there switched to for
        // that day only. Late, the trip can still be started; cancelled, only another way (Marco, 2026-12-14).
        const problems = w.legs.filter(function (l) { return l.problem; });
        const list = this.appendChild(P.el("ul", "day-alerts"));
        problems.forEach(function (l) {
          const li = list.appendChild(P.el("li", "leg-alert"));
          li.insertAdjacentHTML("afterbegin", P.icon("alert"));
          li.appendChild(P.el("span", "", l.problem.text));
        });
        const switched = saved.switch && saved.switch.day === on;
        if (switched) this.appendChild(P.el("p", "meta", P.fill(TD.switched, { day: P.dayName(new Date(on + "T12:00:00")) })));
        const legs = document.createElement("way-legs");
        legs.way = w;
        legs.alternatives = { dest: to, exclude: id, switch: saved.id };
        this.appendChild(legs);
        // From a notification (?leg=): the page scrolled to that leg (Marco, 2026-12-14).
        const leg = P.params.get("leg");
        if (leg !== null) setTimeout(function () { const li = legs.querySelector('[data-leg="' + leg + '"]'); if (li) li.scrollIntoView({ block: "center" }); }, 300);
        if (!active && !problems.some(function (l) { return l.problem.state === "cancelled"; })) {
          const bar = this.appendChild(P.el("div", "actions actions-stack save-bar"));
          bar.appendChild(P.link("today.html", TD.start_trip, Object.assign({ live: id, dest: to, from: "trip", trip: saved.id }, map ? { via: "map" } : {}))).className = "button";
        }
        // Switched for that day: back to the way saved, the switch undone (Marco, 2026-12-14).
        if (switched) {
          const box = this.querySelector(".save-bar") || this.appendChild(P.el("div", "actions actions-stack save-bar"));
          const undo = box.appendChild(P.el("button", "button button-secondary", TD.switch_back));
          undo.type = "button";
          // Asked first, as the switch (Marco, 2026-12-14).
          const ask = this.appendChild(document.createElement("confirm-choice"));
          const day = P.dayName(new Date(on + "T12:00:00"));
          undo.addEventListener("click", function () {
            ask.ask(P.fill(TD.switch_back_q, { day: day }), P.fill(TD.switch_back_text, { trip: saved.name, day: day }), function () {
              P.saveTrips(P.savedTrips().map(function (t) { if (t.id === saved.id) delete t.switch; return t; }));
              location.replace(P.href("save.html", { trip: saved.id, on: on, from: P.params.get("from") || "" }));
            }, { yes: TD.switch_back_yes, no: TD.cancel_switch, yesRight: true });
          });
        }
        return;
      }
      // A trip saved, opened again (Next trip, Saved trips): its details as a way found, the legs one after the other, no
      // name, day or repeat to fill: those are asked only on Save (Marco, 2026-12-14). Then "Start the trip" and "Delete
      // this trip", red with a bin; planned on a day or repeated, "The trip will start automatically on <day>" above them.
      if (saved) {
        const legs = document.createElement("way-legs");
        legs.way = w;
        this.appendChild(legs);
        const bar = this.appendChild(P.el("div", "actions actions-stack save-bar"));
        // Planned on a day or repeated: it starts by itself on the next one; it can still be started now (Marco, 2026-12-14).
        const next = P.nextDay(saved.repeat, saved.done);
        if (next) bar.appendChild(P.el("p", "meta save-auto", P.fill(TD.auto_start, { day: P.dayName(next) })));
        const go = bar.appendChild(P.link("today.html", TD.start_trip, Object.assign({ live: id, dest: to, from: "trip", trip: saved.id }, map ? { via: "map" } : {})));
        go.className = "button";
        // From the start it was saved with, not from where the commuter is now (Marco, 2026-12-14).
        go.addEventListener("click", function () { if (saved.from && saved.from !== P.T.place.position) { P.rememberPlace(saved.from, saved.from_at); P.setStart(saved.from); } });
        const del = bar.appendChild(P.el("button", "button button-danger"));
        del.type = "button";
        del.innerHTML = P.icon("delete");
        del.appendChild(P.el("span", "", TD.delete_this));
        // Asked first, in a dialog (Marco, 2026-12-14).
        const ask = this.appendChild(document.createElement("confirm-choice"));
        del.addEventListener("click", function () {
          ask.ask(P.fill(TD.delete_this_q, { name: saved.name }), TD.delete_this_text, function () {
            P.saveTrips(P.savedTrips().filter(function (t) { return t.id !== saved.id; }));
            location.href = P.href("profile.html", { show: "trips" });
          }, { yes: TD.delete_trip, no: TD.cancel, yesRight: true });
        });
        return;
      }
      // A name, if the commuter wants one; empty, the trip is called "To <destination>".
      const fields = this.appendChild(P.el("div", "fields"));
      const label = fields.appendChild(P.el("label", "", TD.trip_name_label));
      const name = label.appendChild(P.el("input"));
      name.type = "text";
      name.autocomplete = "off";
      name.placeholder = P.fill(TD.trip_name, { to: to.split(",")[0] });
      name.value = saved && saved.named ? saved.name : "";
      // The day of the trip, right under the name, with its calendar (Marco, 2026-12-14): the day of the search to start
      // (today with Leave now); without a repeat, the trip is on that day; with one, it starts from it.
      const r = saved && saved.repeat;
      const dateLabel = fields.appendChild(P.el("label", "", TD.trip_date));
      const date = dateLabel.appendChild(P.el("input"));
      date.type = "date";
      date.value = r ? r.start || r.date || DATA.clock.iso : P.whenDay();
      // How often: "Does not repeat ⌄" to start, as in a calendar app (Marco, 2026-12-14): a repeat chosen in its menu,
      // or Custom… in a dialog.
      const repeat = document.createElement("repeat-pick");
      repeat.repeat = r && r.kind === "rule" ? r : null;
      repeat.start = date.value;
      this.appendChild(repeat);
      date.addEventListener("change", function () { if (date.value) repeat.start = date.value; });
      repeat.addEventListener("change", function () { if (repeat.value) date.value = repeat.value.start; }); // Start of Custom
      function keep() {
        const own = name.value.trim();
        const trip = { id: saved ? saved.id : "S" + Date.now(), way: id, from: from, from_at: fromAt || null, to: to, name: P.freeName(own || name.placeholder, to, from, fromAt), named: !!own, repeat: repeat.value || (date.value ? { kind: "once", date: date.value } : null) };
        P.saveTrips(P.savedTrips().filter(function (t) { return t.id !== trip.id; }).concat([trip]));
      }
      const bar = this.appendChild(P.el("div", "actions actions-stack save-bar"));
      const twice = bar.appendChild(P.el("p", "field-error"));
      twice.setAttribute("role", "alert");
      const save = bar.appendChild(P.el("button", "button", P.T.setup.save));
      save.type = "button";
      save.addEventListener("click", function () {
        save.setAttribute("aria-disabled", "true"); // the address of the position may still be on its way
        ready.then(function () {
          // The same trip, by the same legs, is not saved twice (Marco, 2026-12-18): which one it is, above Save.
          const twin = P.savedLike(w, to, from, fromAt)[0];
          if (twin) {
            twice.textContent = P.fill(TD.trip_twice, { name: twin.name });
            save.removeAttribute("aria-disabled");
            return;
          }
          keep();
          // A way just saved: back to it, in place of this page in the history (Marco, 2026-12-14).
          location.replace(P.href("way.html", { way: id, dest: to, saved: "1" }));
        });
      });
    }
  }

  customElements.define("trip-save", TripSave);
})();
