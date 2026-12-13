/*
 * Component: <way-drawer>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress), the ways found of SPEC-08 in a drawer
 * Used by: SPEC-01, Today (PG-01), from the bottom of the map once a destination is chosen
 * Reads: the destination in the attribute `to`; the commuter's preferences (`Proto.profile.preferences`), the means of the
 *   registration (`Proto.options`); the favourite addresses (`Proto.profile.doors`); holds <way-list>
 * Holds: a handle; the destination with "Save to favourites" (once saved, "Delete from favourites"); "Options", a dialog
 *   with the means of the registration in two groups, long and short distances, every means in sight, those preferred
 *   ticked (Marco, 2026-12-13); the ways found, <way-list>
 * Reacts to: the handle, tapped or dragged, which raises the drawer or lowers it (two heights); "Save to favourites" and
 *   "Delete from favourites", which add the destination to the favourites or take it away for the visit (with a
 *   registration, in it), with a banner at the top that says so; "Done" of Options, which finds the ways again with the
 *   means ticked (the profile is not changed)
 */
(function () {
  const P = Proto, TD = P.T.today, S = P.T.setup, W = P.T.ways;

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
      body.appendChild(P.el("h2", "drawer-title", to));
      const actions = body.appendChild(P.el("div", "drawer-actions"));

      // Save to favourites, or take away; a banner at the top says what was done, then goes (role status, read aloud).
      const save = actions.appendChild(P.el("button", "drawer-action"));
      save.type = "button";
      const fav = function () { return P.profile.doors.find(function (d) { return d.place === to; }); };
      function label() {
        save.textContent = "";
        save.insertAdjacentHTML("afterbegin", P.icon(fav() ? "delete" : "star-plus"));
        save.appendChild(P.el("span", "", fav() ? TD.unsave : TD.save));
      }
      label();
      let banner = null, timer = 0;
      function tell(text) {
        if (!banner) {
          banner = self.parentNode.appendChild(P.el("p", "map-banner"));
          banner.setAttribute("role", "status");
        }
        banner.textContent = text;
        banner.hidden = false;
        clearTimeout(timer);
        timer = setTimeout(function () { banner.hidden = true; }, 3000);
      }
      function keep(doors) {
        P.profile.doors = doors; // for the visit; with a registration, kept with it (SPEC-01, Account and first opening)
        if (P.registered) { P.registered.doors = doors.slice(); P.saveRegistration(P.registered); }
      }
      save.addEventListener("click", function () {
        const d = fav();
        if (d) { keep(P.profile.doors.filter(function (x) { return x !== d; })); tell(TD.unsaved_banner); }
        else { keep(P.profile.doors.concat([{ name: to.split(",")[0], place: to }])); tell(TD.saved_banner); }
        label();
      });

      // Options: the means of the registration, long and short distances, each means a chip in sight.
      const opts = actions.appendChild(P.el("button", "drawer-action"));
      opts.type = "button";
      opts.setAttribute("aria-haspopup", "dialog");
      opts.insertAdjacentHTML("afterbegin", P.icon("tune-variant"));
      opts.appendChild(P.el("span", "", TD.options));
      const dialog = this.appendChild(P.el("dialog", "modal drawer-options"));
      dialog.setAttribute("aria-labelledby", "drawer-options-title");
      dialog.appendChild(P.el("h2", "", TD.options)).id = "drawer-options-title";
      dialog.appendChild(P.el("p", "meta", TD.options_hint));
      let means = { long: P.profile.preferences.long.slice(), short: P.profile.preferences.short.slice() };
      function group(title, hint, ids, chosen) {
        const box = dialog.appendChild(P.el("fieldset", "account-group"));
        box.appendChild(P.el("legend", "", title));
        box.appendChild(P.el("p", "meta", hint));
        const chips = box.appendChild(P.el("div", "chips"));
        return ids.map(function (id) {
          const l = chips.appendChild(P.el("label", "chip"));
          const i = l.appendChild(P.el("input"));
          i.type = "checkbox"; i.value = id; i.checked = chosen.indexOf(id) !== -1;
          l.appendChild(P.el("span", "", P.modeName(id)));
          return i;
        });
      }
      const long = group(S.prefs_long, S.prefs_long_hint, P.options.long, means.long);
      const short = group(S.prefs_short, S.prefs_short_hint, P.options.short, means.short);
      const done = dialog.appendChild(P.el("button", "button", W.modes_done));
      done.type = "button";
      done.addEventListener("click", function () { dialog.close(); });
      opts.addEventListener("click", function () { dialog.showModal(); });
      function on(list) { return list.filter(function (i) { return i.checked; }).map(function (i) { return i.value; }); }
      dialog.addEventListener("close", function () {
        opts.focus();
        const now = { long: on(long), short: on(short) };
        if (JSON.stringify(now) !== JSON.stringify(means)) { means = now; find(); }
      });

      let results = null;
      function find() {
        if (results) results.remove();
        results = document.createElement("way-list");
        results.means = means;
        results.setAttribute("to", to);
        body.appendChild(results);
      }
      find();

      // Two heights: low, the first ways in sight and the map above them; high, the list, the map still at the top.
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
  }

  customElements.define("way-drawer", WayDrawer);
})();
