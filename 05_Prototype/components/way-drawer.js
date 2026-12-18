/*
 * Component: <way-drawer>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress), the ways found of SPEC-08 in a drawer
 * Used by: SPEC-01, Today (PG-01), from the bottom of the map once a destination is chosen
 * Reads: the destination in the attribute `to`; the commuter's preferences (`Proto.profile.preferences`), the means of the
 *   registration (`Proto.options`); the favourite addresses (`Proto.profile.doors`); holds <way-list>
 * Holds: a handle; the destination with "Save to favourites" (once saved, the label "Already in favourites", Marco,
 *   2026-12-14: deleted in Profile); "Options", a dialog
 *   with the means of the registration in two groups, long and short distances, every means in sight, those preferred
 *   ticked (Marco, 2026-12-13); the ways found, <way-list>
 *   With the attribute `way` (an id), that way in place of the list (Way detail opened from Today): "← Back to results"
 *   above the drawer, the card of the way (<way-list> with `way`), the way step by step (<way-legs>), then "Start the
 *   trip" (the trip under way at once, today.html?live=), "Save to your trips" (save.html; once the way is saved to this destination, "Delete from saved trips", with a
 *   banner, and with ?saved=1 the banner "Trip saved", Marco, 2026-12-14) and "Book for <price>"
 *   (book.html, what is booked leg by leg, then pay)
 *   With ?switch=<trip>&exclude=<way> (the alternatives to a trip of a day): "← Back to trip" above the list, the way
 *   replaced left out, and on a way opened only "Switch to this for <day>" (Marco, 2026-12-14)
 * Reacts to: the handle, tapped or dragged, which raises the drawer or lowers it (two heights); "Save to favourites" and
 *   "Delete from favourites", which add the destination to the favourites or take it away for the visit (with a
 *   registration, in it), with a banner at the top that says so; "Done" of Options, which finds the ways again with the
 *   means ticked (the profile is not changed)
 */
(function () {
  const P = Proto, TD = P.T.today, S = P.T.setup, W = P.T.ways;

  // Two heights: low, the first ways in sight and the map above them; high, the list, the map still at the top.
  // The handle raises or lowers the drawer, tapped or dragged.
  function grip(self, handle) {
    function raise(up) {
      self.classList.toggle("high", up);
      handle.setAttribute("aria-expanded", String(up));
      handle.setAttribute("aria-label", up ? TD.drawer_less : TD.drawer_more);
      self.style.transform = "";
    }
    let start = null, moved = false;
    handle.addEventListener("pointerdown", function (e) { start = e.clientY; moved = false; handle.setPointerCapture(e.pointerId); });
    handle.addEventListener("pointermove", function (e) {
      if (start == null) return;
      const d = e.clientY - start;
      if (Math.abs(d) > 6) moved = true;
      if (moved) self.style.transform = "translateY(" + d + "px)";
    });
    handle.addEventListener("pointerup", function (e) {
      const d = e.clientY - start;
      start = null;
      if (moved) raise(d < -40 ? true : d > 40 ? false : self.classList.contains("high"));
    });
    handle.addEventListener("click", function () { if (!moved) raise(!self.classList.contains("high")); moved = false; });
  }

  // The way opened from the list, at the top of the drawer and step by step under it, then what can be done with it:
  // start the trip, save it among the trips, book it (Marco, 2026-12-13). "Back to results" sits above the drawer.
  // A banner at the top of the map that says what was done, then goes (role status, read aloud).
  function tell(self, text) {
    let banner = self.parentNode.querySelector(".map-banner");
    if (!banner) {
      banner = self.parentNode.appendChild(P.el("p", "map-banner"));
      banner.setAttribute("role", "status");
    }
    banner.textContent = text;
    banner.hidden = false;
    clearTimeout(banner.timer);
    banner.timer = setTimeout(function () { banner.hidden = true; }, 3000);
  }

  function detail(self, body, w, to) {
    const back = self.insertBefore(P.link("today.html", TD.back_results, P.withSwitch({ dest: to })), self.firstChild);
    back.classList.add("back", "drawer-back");
    back.insertBefore(P.el("span", "back-arrow", "←"), back.firstChild).setAttribute("aria-hidden", "true");
    const top = document.createElement("way-list");
    top.setAttribute("way", w.id); // before it is added: it reads the attribute when it is drawn
    body.appendChild(top);
    const legs = document.createElement("way-legs");
    legs.way = w;
    body.appendChild(legs);
    const ctas = body.appendChild(P.el("div", "actions actions-stack drawer-ctas"));
    // An alternative to a trip of a day (?switch=<trip>): only "Switch to this for <day>", which makes it the way of that
    // trip on that day, then the trip of that day (Marco, 2026-12-14).
    const sw = P.params.get("switch") && P.tripById(P.params.get("switch")); // a saved trip, or the trip under way
    const swDay = sw && (sw.id === "active" ? new Date(DATA.clock.iso + "T12:00:00") : P.nextDay(sw.repeat, sw.done));
    if (swDay && !w.sold_out) {
      const iso = swDay.toISOString().slice(0, 10);
      const label = sw.id === "active" ? TD.day_today : P.dayName(swDay); // the trip under way: "today", not the mock date
      // At the end of the legs, where Save and Book are on the other ways (Marco, 2026-12-18; pinned over the tab bar before).
      const b = ctas.appendChild(P.el("button", "button", P.fill(TD.switch_today, { day: label })));
      b.type = "button";
      // Asked first, in a dialog (Marco, 2026-12-14).
      const ask = self.appendChild(document.createElement("confirm-choice"));
      b.addEventListener("click", function () {
        const day = label;
        ask.ask(P.fill(TD.switch_q, { day: day }), P.fill(sw.id === "active" ? TD.switch_text_live : TD.switch_text, { trip: sw.name, day: day }), function () {
          // The trip under way goes on by this way, from now: its live view, the dot moving along it (the test).
          if (sw.id === "active") {
            const a = P.activeTrip();
            P.setActive({ way: w.id, dest: to, from: a ? a.from : "", started: Date.now(), simulate: P.drill });
            location.href = P.href("today.html", { live: w.id, dest: to });
            return;
          }
          P.saveTrips(P.savedTrips().map(function (t) { return t.id === sw.id ? Object.assign(t, { switch: { day: iso, way: w.id } }) : t; }));
          location.href = P.href("save.html", { trip: sw.id, on: iso, from: "map" });
        }, { yes: TD.switch_yes, no: TD.cancel_switch, yesRight: true });
      });
      return;
    }
    const price = w.price ? w.price.split(" (")[0] : null;
    if (!w.sold_out) {
      // Start the trip: no question, the trip under way at once (Marco, 2026-12-13); kept in the history if not saved.
      const start = ctas.appendChild(P.link("today.html", TD.start_trip, { live: w.id, dest: to, from: "way" }));
      start.classList.add("button");
      start.addEventListener("click", function () { P.addHistory({ way: w.id, to: to, day: DATA.clock.iso }); });
      // Save, or, once saved, delete from the saved trips (Marco, 2026-12-14).
      const mine = function () { return P.savedLike(w, to, P.start() || P.T.place.position, P.start() ? P.placeOf(P.start()) : P.realHere()); }; // the same trip, also found by another search
      let save = null;
      const draw = function () {
        const fresh = mine().length ? P.el("button", "button button-secondary", TD.unsave_trip) : P.link("save.html", W.save, { way: w.id, dest: to });
        fresh.classList.add("button", "button-secondary");
        if (fresh.tagName === "BUTTON") {
          fresh.type = "button";
          fresh.addEventListener("click", function () {
            const gone = mine().map(function (t) { return t.id; });
            P.saveTrips(P.savedTrips().filter(function (t) { return gone.indexOf(t.id) === -1; }));
            draw();
            save.focus();
            tell(self, TD.unsaved_banner_trip);
          });
        }
        if (save) save.replaceWith(fresh); else ctas.appendChild(fresh);
        save = fresh;
      };
      draw();
      if (P.params.get("saved")) {
        history.replaceState(null, "", P.href("way.html", { way: w.id, dest: to })); // not again on reload
        setTimeout(function () { tell(self, TD.saved_banner_trip); }, 0); // once the drawer is on the page
      }
    }
    if (!w.sold_out && !w.not_bookable && price && !P.test) { // nothing to buy in the test (Marco, 2026-12-14)
      // Book: a page of its own, what is booked leg by leg, then pay (Marco, 2026-12-13).
      const book = ctas.appendChild(P.link("book.html", P.fill(P.T.tickets.book_button, { price: price }), { way: w.id, dest: to }));
      book.classList.add("button", "button-secondary");
    }
  }

  class WayDrawer extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const self = this, to = this.getAttribute("to") || "";
      this.setAttribute("role", "region");
      this.setAttribute("aria-label", TD.drawer);
      const handle = this.appendChild(P.el("button", "drawer-handle"));
      handle.type = "button";
      handle.setAttribute("aria-label", TD.drawer_more);
      handle.setAttribute("aria-expanded", "false");
      const body = this.appendChild(P.el("div", "drawer-body"));
      grip(self, handle);
      const way = DATA.ways.search.ways.find(function (w) { return w.id === self.getAttribute("way"); });
      if (way) { this.setAttribute("aria-label", way.label); detail(self, body, way, to); return; }
      // The alternatives to a trip of a day: "← Back to trip" above the drawer, to the trip of that day (Marco, 2026-12-14).
      const sw = P.params.get("switch") && P.tripById(P.params.get("switch")); // a saved trip, or the trip under way
      const swDay = sw && (sw.id === "active" ? new Date(DATA.clock.iso + "T12:00:00") : P.nextDay(sw.repeat, sw.done));
      if (swDay) {
        const back = self.insertBefore(P.link("save.html", TD.back_trip, Object.assign({ trip: sw.id, on: swDay.toISOString().slice(0, 10) }, sw.id === "active" ? {} : { from: "map" })), self.firstChild);
        back.classList.add("back", "drawer-back");
        back.insertBefore(P.el("span", "back-arrow", "←"), back.firstChild).setAttribute("aria-hidden", "true");
      } else {
        // The results: "← Back to search" above the drawer, to the map with the search, the only way back there
        // (Marco, 2026-12-14).
        const back = self.insertBefore(P.link("today.html", TD.back_search), self.firstChild);
        back.classList.add("back", "drawer-back");
        back.insertBefore(P.el("span", "back-arrow", "←"), back.firstChild).setAttribute("aria-hidden", "true");
      }
      body.appendChild(P.el("h2", "drawer-title", to));
      // The day and time chosen in <trip-ends>, said under the destination (`.when()`); the ways are the mock ones.
      const actions = body.appendChild(P.el("div", "drawer-actions"));

      // Save to favourites, with a banner at the top that says so (role status, read aloud); once saved, a label
      // "Already in favourites" in its place: an address is deleted in Profile, Favourite addresses (Marco, 2026-12-14).
      const save = actions.appendChild(P.el("button", "drawer-action"));
      save.type = "button";
      const fav = function () { return P.profile.doors.find(function (d) { return d.place === to; }); };
      function label() {
        if (!fav()) {
          save.insertAdjacentHTML("afterbegin", P.icon("star-plus"));
          save.appendChild(P.el("span", "", TD.save));
          return;
        }
        const tag = P.el("span", "drawer-action drawer-fav");
        tag.insertAdjacentHTML("afterbegin", P.icon("star"));
        tag.appendChild(P.el("span", "", TD.already_fav));
        save.replaceWith(tag);
      }
      label();
      function keep(doors) {
        P.profile.doors = doors; // kept in this browser with the registration, or alone if there is none (Marco, 2026-12-13)
        if (!P.scenario.setup) P.saveRegistration(Object.assign({}, P.registered || {}, { doors: doors.slice() }));
      }
      save.addEventListener("click", function () {
        keep(P.profile.doors.concat([{ name: to.split(",")[0], place: to }]));
        tell(self, TD.saved_banner);
        const focus = document.activeElement === save;
        label();
        if (focus) self.querySelector(".drawer-actions button").focus(); // the focus not lost with the button: on Options
      });

      // Options: the means of the registration, long and short distances, each means a chip in sight.
      const opts = actions.appendChild(P.el("button", "drawer-action"));
      opts.type = "button";
      opts.setAttribute("aria-haspopup", "dialog");
      opts.insertAdjacentHTML("afterbegin", P.icon("tune-variant"));
      opts.appendChild(P.el("span", "", TD.options));
      const dialog = this.appendChild(P.el("dialog", "modal drawer-options"));
      dialog.setAttribute("aria-labelledby", "drawer-options-title");
      const head = dialog.appendChild(P.el("div", "door-dialog-head"));
      const x = head.appendChild(P.el("button", "button-tertiary button-small", S.door_close));
      x.type = "button";
      x.addEventListener("click", function () { dialog.close(); });
      dialog.appendChild(P.el("h2", "", TD.options)).id = "drawer-options-title";
      // Every means ticked to start; a tap leaves one out. On foot is not offered: every way has some (Marco, 2026-12-13).
      const LONG = P.options.long, SHORT = P.options.short.filter(function (id) { return id !== "walk"; });
      let means = { long: LONG.slice(), short: SHORT.slice() };
      function group(title, ids, chosen) {
        const box = dialog.appendChild(P.el("fieldset", "account-group"));
        box.appendChild(P.el("legend", "", title));
        const chips = box.appendChild(P.el("div", "chips"));
        return ids.map(function (id) {
          const l = chips.appendChild(P.el("label", "chip"));
          const i = l.appendChild(P.el("input"));
          i.type = "checkbox"; i.value = id; i.checked = chosen.indexOf(id) !== -1;
          l.appendChild(P.el("span", "", P.modeName(id)));
          return i;
        });
      }
      const long = group(S.prefs_long, LONG, means.long);
      const short = group(S.prefs_short, SHORT, means.short);
      // "Update results" finds the ways again with the means ticked; Close and Escape leave them as they were.
      const done = dialog.appendChild(P.el("button", "button", TD.update));
      done.type = "button";
      function on(list) { return list.filter(function (i) { return i.checked; }).map(function (i) { return i.value; }); }
      done.addEventListener("click", function () {
        const now = { long: on(long), short: on(short) };
        if (JSON.stringify(now) !== JSON.stringify(means)) { means = now; find(); }
        dialog.close();
      });
      opts.addEventListener("click", function () {
        long.concat(short).forEach(function (i) { i.checked = (long.indexOf(i) !== -1 ? means.long : means.short).indexOf(i.value) !== -1; }); // as last applied
        dialog.showModal();
      });
      dialog.addEventListener("close", function () { opts.focus(); });

      // No start known (no position, nothing in From): asked here in place of the ways, which cannot be found without it
      // (Marco, 2026-12-14). "Use my position" asks the browser; then, or once From is filled, "start-change" finds them.
      if (P.needStart()) {
        const ask = body.appendChild(P.el("div", "drawer-start"));
        ask.appendChild(P.el("h3", "", TD.start_title));
        const say = ask.appendChild(P.el("p", "meta", TD.start_text));
        say.setAttribute("role", "status");
        const use = ask.appendChild(P.el("button", "button button-secondary"));
        use.type = "button";
        use.insertAdjacentHTML("afterbegin", P.icon("crosshairs-gps"));
        use.appendChild(P.el("span", "", TD.start_use));
        use.addEventListener("click", function () {
          P.locate(function () { self.dispatchEvent(new CustomEvent("start-change", { bubbles: true })); }, function () { say.textContent = TD.start_fail; });
        });
        return;
      }
      // When the commuter leaves, right above the results it changes (Marco, 2026-12-13); with a day or hour chosen, a
      // note that the ways are the mock ones moved to it.
      body.appendChild(document.createElement("when-pick"));
      if (P.when().when !== "now" && !P.realSearch()) body.appendChild(P.el("p", "meta drawer-when", TD.when_note)); // the mock ways moved
      let results = null, ready = !P.realSearch();
      function find() {
        if (!ready) return;
        if (results) results.remove();
        results = document.createElement("way-list");
        results.means = means;
        results.setAttribute("to", to);
        body.appendChild(results);
      }
      // Outside the data scenarios, the real ways from the start to the destination, found first (Marco, 2026-12-14).
      if (!ready) {
        const wait = body.appendChild(P.el("p", "meta drawer-finding", TD.finding));
        wait.setAttribute("role", "status");
        P.findWays(to).then(function () { wait.remove(); ready = true; find(); }, function () { wait.textContent = TD.find_fail; });
      }
      find();

    }
  }

  customElements.define("way-drawer", WayDrawer);
})();
