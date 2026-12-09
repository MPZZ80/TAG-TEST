/*
 * Component: <door-list>
 * Defined in: SPEC-01 (Account and first opening, step 5; Initial set-up, Favourite addresses)
 * Used by: SPEC-01, in <account-entry> (step 5 of the registration) and <setup-flow> (Favourite addresses)
 * Reads: the property `.doors` [{name, place}] set before it is added (none: one empty box)
 * Reacts to: "Add a favourite address", which adds a box; "Close" on a box, which removes it (shown while there are two
 *   boxes or more; the focus goes to "Add a favourite address"). The property `.value` gives back the boxes filled in,
 *   [{name, place}]. Each box: a name (the first hinted "e.g. Home") and an address (<place-field>)
 */
(function () {
  const P = Proto, S = P.T.setup;

  // <door-list>: the favourite addresses, one box each (Marco, 2026-12-10).
  class DoorList extends HTMLElement {
    connectedCallback() {
      if (this.list) return;
      const self = this;
      const list = this.list = this.appendChild(P.el("div", "fields"));
      const rows = [];
      function refresh() { rows.forEach(function (r) { r.close.hidden = rows.length < 2; }); }
      function row(door) {
        const box = list.appendChild(P.el("div", "door-entry"));
        // Close: a smaller Back, the cross and the word, top right of the box.
        const close = box.appendChild(P.el("button", "button-tertiary button-small door-close", S.door_remove));
        close.type = "button";
        close.setAttribute("aria-label", S.door_remove_label);
        close.insertAdjacentHTML("afterbegin", P.icon("close"));
        const l = box.appendChild(P.el("label", "", S.door_name));
        const n = l.appendChild(P.el("input"));
        n.value = door.name || "";
        if (!rows.length) n.placeholder = S.door_name_hint;
        const f = document.createElement("place-field");
        f.setAttribute("label", S.door_place);
        f.setAttribute("nofavourites", "");
        if (door.place) f.setAttribute("value", door.place);
        box.appendChild(f);
        const r = { box: box, name: n, place: f, close: close };
        rows.push(r);
        close.addEventListener("click", function () {
          rows.splice(rows.indexOf(r), 1); box.remove(); refresh(); add.focus();
        });
        refresh();
        return r;
      }
      const add = this.appendChild(P.el("p")).appendChild(P.el("button", "button-tertiary", S.add_door));
      add.type = "button";
      add.insertAdjacentHTML("afterbegin", P.icon("plus"));
      add.addEventListener("click", function () { row({}).name.focus(); });
      const start = (self.doors || []).filter(function (d) { return d.name || d.place; });
      (start.length ? start : [{}]).forEach(row);
      this.read = function () {
        return rows.map(function (r) { return { name: r.name.value.trim(), place: r.place.value.trim() }; })
          .filter(function (x) { return x.name || x.place; });
      };
    }
    get value() { return this.read ? this.read() : []; }
  }
  customElements.define("door-list", DoorList);
})();
