/*
 * Component: <trip-edit>
 * Defined in: SPEC-17 (Architecture)
 * Used by: SPEC-17, the Edit trip page (PG-22), reached from "Edit" by the name of a trip on Trips
 * Reads: one trip of `DATA.profile.trips` (attribute `trip`); holds <way-chain> for its legs, <trip-repeat> for how often,
 *   <confirm-choice> before it is deleted
 * Reacts to: the name in a field, "Change the way" (the trip's doors in the search of Ways), how often, "Save", and at the
 *   bottom "Delete this trip", asked first; all shown, not kept
 */
(function () {
  const P = Proto, T = P.T, E = P.T.trip_edit;

  // <trip-edit trip="ID">: everything about one trip in one place: its name, its way, how often; deleting it at the
  // bottom, asked first (Marco, 2026-12-01).
  class TripEdit extends HTMLElement {
    connectedCallback() {
      const t = P.trip(this.getAttribute("trip"));
      if (!t) { this.appendChild(P.el("p", "muted", E.none)); return; }
      const note = P.el("p", "meta");
      note.setAttribute("role", "status");
      note.tabIndex = -1;
      function say(text) { note.textContent = text; note.focus(); }

      const form = this.appendChild(P.el("form", "trip-edit"));
      // The name.
      const name = form.appendChild(P.el("label", "field", E.name_label)).appendChild(P.el("input"));
      name.value = t.name;
      name.autocomplete = "off";
      // The way: its legs, as on Trips; changed in the search of Ways with the trip's two doors.
      const way = form.appendChild(P.el("section", "card"));
      way.appendChild(P.el("h2", "", E.way));
      way.appendChild(P.el("p", "meta", P.doorName(t.from) + " → " + P.doorName(t.to)));
      const chain = document.createElement("way-chain");
      chain.legs = t.legs.map(function (l) {
        return { mode: l.mode, text: (T.modes[l.mode] || l.mode) + ", " + l.from + " → " + l.to, operator: l.operator, line: l.line, colour: l.colour, minutes: l.minutes };
      });
      way.appendChild(chain); // the legs set first: <way-chain> draws itself when added
      way.appendChild(P.el("p", "actions")).appendChild(P.link("ways.html", E.change_way, { from: P.doorName(t.from), to: P.doorName(t.to) }));
      // How often it is made.
      const repeat = document.createElement("trip-repeat");
      repeat.repeat = t.repeat;
      form.appendChild(repeat);
      const save = form.appendChild(P.el("p", "actions")).appendChild(P.el("button", "button", E.save));
      save.type = "submit";
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!name.value.trim()) { name.value = t.name; }
        say(P.fill(E.saved, { name: name.value.trim() }));
      });
      this.appendChild(note);

      // At the bottom: deleting the trip, asked first; a deleted trip is no longer followed or shown anywhere.
      const confirm = document.createElement("confirm-choice");
      const danger = this.appendChild(P.el("section", "trip-delete"));
      const del = danger.appendChild(P.el("button", "", E.delete));
      del.type = "button";
      this.appendChild(confirm);
      del.addEventListener("click", function () {
        confirm.ask(P.fill(E.delete_q, { name: name.value.trim() || t.name }), E.delete_text, function () {
          form.hidden = true;
          danger.hidden = true;
          say(t.monitored ? E.deleted + " " + E.none_followed : E.deleted);
          note.after(P.el("p", "actions")); // the way back, now that the trip is gone
          note.nextSibling.appendChild(P.link("trips.html", E.back));
        });
      });
    }
  }

  customElements.define("trip-edit", TripEdit);
})();
