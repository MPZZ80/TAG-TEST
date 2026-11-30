/*
 * Component: <trip-list>
 * Defined in: SPEC-17 (Architecture)
 * Used by: SPEC-04 (the other trips, under the trip of the day), SPEC-17 (the Trips page, with `manage`)
 * Reads: `DATA.profile.trips`; attributes `heading` (a title over the list), `exclude` (a trip left out), `manage`
 * Reacts to: with `manage`, choosing the trip followed today (its mark moves), "Rename" (the name in a field), "Change" (the trip's doors
 *   in the search of Ways), "Delete"
 *   (asked first with <confirm-choice>, then the trip leaves the page); all shown, not kept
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
      const box = this.appendChild(P.el(manage ? "form" : "div")); // in the page first, so that each <trip-card> draws itself before its controls
      const confirm = manage ? this.appendChild(document.createElement("confirm-choice")) : null;
      const badges = [];
      function say(text) { note.textContent = text; }
      trips.forEach(function (t) {
        const card = document.createElement("trip-card");
        card.setAttribute("trip", t.id);
        box.appendChild(card);
        if (!manage) return;
        const title = card.querySelector("h3"), link = title.querySelector("a");
        title.id = "trip-title-" + t.id; // each Follow, Rename and Delete names its trip (WCAG 2.4.6)
        // The trip followed today, marked; choosing another moves the mark (rule 2).
        title.appendChild(document.createTextNode(" "));
        const badge = title.appendChild(P.el("span", "badge badge-active", TR.monitored));
        badge.hidden = !t.monitored;
        badges.push(badge);
        const controls = P.el("p", "actions");
        const label = P.el("label", "");
        const radio = P.el("input");
        radio.type = "radio";
        radio.name = "followed";
        radio.value = t.id;
        radio.checked = !!t.monitored;
        radio.setAttribute("aria-describedby", title.id);
        radio.addEventListener("change", function () {
          badges.forEach(function (b) { b.hidden = b !== badge; });
          say(P.fill(TR.followed_now, { name: link.textContent }));
        });
        label.appendChild(radio);
        label.appendChild(document.createTextNode(" " + TR.monitor));
        controls.appendChild(label);
        // Rename: the name in a field, saved on the page (rule 6).
        const rename = controls.appendChild(P.el("button", "", TR.rename));
        rename.type = "button";
        rename.setAttribute("aria-describedby", title.id);
        const edit = P.el("p", "actions");
        edit.hidden = true;
        const field = edit.appendChild(P.el("label", "", TR.name_label + " ")).appendChild(P.el("input"));
        const save = edit.appendChild(P.el("button", "button", TR.save_name));
        save.type = "button";
        const cancel = edit.appendChild(P.el("button", "", TR.cancel));
        cancel.type = "button";
        rename.addEventListener("click", function () { field.value = link.textContent; edit.hidden = false; controls.hidden = true; field.focus(); });
        cancel.addEventListener("click", function () { edit.hidden = true; controls.hidden = false; rename.focus(); });
        save.addEventListener("click", function () {
          if (field.value.trim()) link.textContent = field.value.trim();
          edit.hidden = true; controls.hidden = false; rename.focus();
          say(TR.renamed);
        });
        // Change: the trip's two doors in the search of Ways, to find another way and save it (Marco, 2026-11-30).
        controls.appendChild(P.link("ways.html", TR.change, { from: P.doorName(t.from), to: P.doorName(t.to) })).setAttribute("aria-describedby", title.id);
        // Delete: asked first; a deleted trip leaves the page, and if it was followed, none is (rule 6).
        const del = controls.appendChild(P.el("button", "", TR.delete));
        del.type = "button";
        del.setAttribute("aria-describedby", title.id);
        del.addEventListener("click", function () {
          confirm.ask(P.fill(TR.delete_q, { name: link.textContent }), TR.delete_text, function () {
            const was = radio.checked;
            card.remove();
            say(was ? TR.deleted + " " + TR.none_followed : TR.deleted);
            note.focus(); // the button pressed is gone: focus goes to the message, not lost (WCAG 2.4.3)
          });
        });
        card.appendChild(controls);
        card.appendChild(edit);
      });
      if (!manage) return;
      this.appendChild(note);
      // A new trip through the set-up; the rest of the set-up (doors, own rules, needs, channels, position) from here too.
      const more = this.appendChild(P.el("p", "actions"));
      more.appendChild(P.link("setup.html", TR.add, { step: "trip" }));
      more.appendChild(P.link("setup.html", TR.setup));
    }
  }

  customElements.define("trip-list", TripList);
})();
