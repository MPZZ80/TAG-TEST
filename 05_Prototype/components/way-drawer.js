/*
 * Component: <way-drawer>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress), the ways found of SPEC-08 in a drawer
 * Used by: SPEC-01, Today (PG-01), from the bottom of the map once a destination is chosen
 * Reads: the destination in the attribute `to`; `DATA.ways.search` through <way-results> (the ways of the mock data,
 *   whatever the places), the commuter's preferences through it; the favourite addresses (`Proto.profile.doors`)
 * Holds: a handle; the destination with "Save to favourites"; "Options", a dialog with <mode-picker>, the means to keep
 *   or leave out; the ways found, <way-results> in its `choose` form, the best for the commuter first and chosen
 * Reacts to: the handle, tapped or dragged, which raises the drawer or lowers it (two heights); "Save to favourites",
 *   which adds the destination to the favourites for the visit (with a registration, to it); "Options" and "Done", which
 *   find the ways again without the means left out; a way chosen, which sends "way-choose" with the way (from <way-results>)
 */
(function () {
  const P = Proto, TD = P.T.today, W = P.T.ways;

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
      const head = body.appendChild(P.el("div", "drawer-head"));
      head.appendChild(P.el("h2", "drawer-title", to));
      const actions = body.appendChild(P.el("div", "drawer-actions"));
      const save = actions.appendChild(P.el("button", "drawer-action"));
      save.type = "button";
      const fav = function () { return P.profile.doors.some(function (d) { return d.place === to; }); };
      function saved() {
        save.textContent = "";
        save.insertAdjacentHTML("afterbegin", P.icon(fav() ? "star" : "star-plus"));
        save.appendChild(P.el("span", "", fav() ? TD.saved : TD.save));
        save.setAttribute("aria-pressed", String(fav()));
      }
      saved();
      save.addEventListener("click", function () {
        if (fav()) return;
        const door = { name: to.split(",")[0], place: to };
        P.profile.doors.push(door); // for the visit; with a registration, kept with it (SPEC-01, Account and first opening)
        if (P.registered) { P.registered.doors = (P.registered.doors || []).concat([door]); P.saveRegistration(P.registered); }
        saved();
      });
      const opts = actions.appendChild(P.el("button", "drawer-action"));
      opts.type = "button";
      opts.setAttribute("aria-haspopup", "dialog");
      opts.insertAdjacentHTML("afterbegin", P.icon("tune-variant"));
      opts.appendChild(P.el("span", "", TD.options));

      // The means to keep or leave out, in a dialog; the ways are found again when it closes.
      const dialog = this.appendChild(P.el("dialog", "modal drawer-options"));
      dialog.setAttribute("aria-labelledby", "drawer-options-title");
      dialog.appendChild(P.el("h2", "", TD.options)).id = "drawer-options-title";
      const picker = dialog.appendChild(document.createElement("mode-picker"));
      const done = dialog.appendChild(P.el("button", "button", W.modes_done));
      done.type = "button";
      done.addEventListener("click", function () { dialog.close(); });
      opts.addEventListener("click", function () { dialog.showModal(); });
      let exclude = [];
      dialog.addEventListener("close", function () {
        opts.focus();
        const now = picker.excluded;
        if (now.join() !== exclude.join()) { exclude = now; find(); }
      });

      body.appendChild(P.el("p", "meta", TD.mock_ways));
      let results = null;
      function find() {
        if (results) results.remove();
        results = document.createElement("way-results");
        results.setAttribute("choose", "");
        results.query = { when: DATA.ways.search.when, time: DATA.ways.search.time, exclude: exclude };
        body.appendChild(results);
        // The first way of the list, the best for the commuter, is chosen at the start (its line on the map).
        const first = results.querySelector("input[type=radio]:not(:disabled)");
        if (first) { first.checked = true; first.dispatchEvent(new Event("change", { bubbles: true })); }
        else self.dispatchEvent(new CustomEvent("way-choose", { bubbles: true, detail: { way: null } }));
      }
      find();
      // A new tab of means chooses its first way too.
      body.addEventListener("click", function (e) {
        if (e.target.closest && e.target.closest(".way-tab")) {
          const first = results.querySelector("input[type=radio]:not(:disabled)");
          if (first && !results.querySelector("input[type=radio]:checked")) { first.checked = true; first.dispatchEvent(new Event("change", { bubbles: true })); }
        }
      });

      // Two heights: low, the first way in sight and the map above it; high, the list, the map still at the top.
      function raise(on) {
        self.classList.toggle("high", on);
        handle.setAttribute("aria-expanded", String(on));
        handle.setAttribute("aria-label", on ? TD.drawer_less : TD.drawer_more);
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
    // The height the drawer covers, for the map to fit the way above it.
    get covers() { return this.offsetHeight; }
  }

  customElements.define("way-drawer", WayDrawer);
})();
