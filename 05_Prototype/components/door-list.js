/*
 * Component: <door-list>
 * Defined in: SPEC-01 (Account and first opening, step 5; Initial set-up, Favourite addresses)
 * Used by: SPEC-01, in <account-entry> (step 5 of the registration) and <setup-flow> (Favourite addresses)
 * Reads: the property `.doors` [{name, place}] set before it is added (none: no box, only "Add a favourite address")
 * Reacts to: "Add a favourite address", which opens a dialog with a name (the first hinted "e.g. Home") and an address
 *   (<place-field>; its error goes at the first key typed), under Close (top right), the title and a thin line; "Cancel" (secondary) above "Save"; "Save" adds a box with the two under the others (an empty address shows its error under the field),
 *   "Cancel", "Close" or Esc close it without adding. "Delete" (a bin) on a box removes it (the focus goes to "Add a favourite
 *   address"). The property `.value` gives back the addresses saved, [{name, place}]
 */
(function () {
  const P = Proto, S = P.T.setup;

  // <door-list>: the favourite addresses, one box each, each added in a dialog (Marco, 2026-12-12).
  class DoorList extends HTMLElement {
    connectedCallback() {
      if (this.list) return;
      const list = this.list = this.appendChild(P.el("div", "fields"));
      const doors = [];
      function row(door) {
        const box = list.appendChild(P.el("div", "door-entry"));
        box.appendChild(P.el("p", "door-name", door.name || door.place));
        if (door.name) box.appendChild(P.el("p", "meta", door.place));
        // Delete: the bin and the word, top right of the box (Marco, 2026-12-12; it was Close).
        const close = box.appendChild(P.el("button", "button-tertiary button-small door-close", S.door_remove));
        close.type = "button";
        close.setAttribute("aria-label", P.fill(S.door_remove_label, { name: door.name || door.place }));
        close.insertAdjacentHTML("afterbegin", P.icon("delete"));
        doors.push(door);
        close.addEventListener("click", function () { doors.splice(doors.indexOf(door), 1); box.remove(); add.focus(); });
      }
      const add = this.appendChild(P.el("p")).appendChild(P.el("button", "button-tertiary", S.add_door));
      add.type = "button";
      add.setAttribute("aria-haspopup", "dialog");
      add.insertAdjacentHTML("afterbegin", P.icon("plus"));

      const d = this.appendChild(P.el("dialog", "modal door-dialog"));
      d.setAttribute("aria-labelledby", "door-dialog-title");
      d.addEventListener("close", function () { add.focus(); });
      function open() {
        d.textContent = "";
        // Close alone on the top row, on the right; under it the title, a thin line, the fields, then Cancel (secondary)
        // above Save, each as wide as the dialog (Marco, 2026-12-12).
        const head = d.appendChild(P.el("div", "door-dialog-head"));
        const x = head.appendChild(P.el("button", "button-tertiary button-small", S.door_close));
        x.type = "button";
        x.insertAdjacentHTML("afterbegin", P.icon("close"));
        x.addEventListener("click", function () { d.close(); });
        d.appendChild(P.el("h2", "door-dialog-title", S.add_door)).id = "door-dialog-title";
        const fields = d.appendChild(P.el("div", "fields"));
        const l = fields.appendChild(P.el("label", "", S.door_name));
        const n = l.appendChild(P.el("input"));
        if (!doors.length) n.placeholder = S.door_name_hint;
        const f = document.createElement("place-field");
        f.setAttribute("label", S.door_place);
        f.setAttribute("nofavourites", "");
        fields.appendChild(f);
        const actions = d.appendChild(P.el("div", "actions actions-stack"));
        const cancel = actions.appendChild(P.el("button", "", S.door_cancel));
        cancel.type = "button";
        cancel.addEventListener("click", function () { d.close(); });
        const save = actions.appendChild(P.el("button", "button", S.save));
        save.type = "button";
        // The error goes at the first key typed in the address, as in the steps of the registration (Marco, 2026-12-13).
        function clear() {
          const old = f.nextElementSibling;
          if (old && old.classList.contains("field-error")) old.remove();
          f.input.removeAttribute("aria-invalid");
          f.input.removeAttribute("aria-describedby");
        }
        f.input.addEventListener("input", clear);
        save.addEventListener("click", function () {
          const place = f.input.value.trim();
          clear();
          if (!place) { // the error right under the field (Style.md, AGENTS 58)
            const e = fields.insertBefore(P.el("p", "field-error", S.door_place_error), f.nextSibling);
            e.id = "door-place-error";
            f.input.setAttribute("aria-invalid", "true");
            f.input.setAttribute("aria-describedby", e.id);
            f.input.focus();
            return;
          }
          row({ name: n.value.trim(), place: place });
          d.close();
        });
        d.showModal();
        n.focus();
      }
      add.addEventListener("click", open);
      // On landing with nothing entered, no box: only the button, at the top (Marco, 2026-12-10).
      (this.doors || []).filter(function (x) { return x.place; }).forEach(row);
      this.read = function () { return doors.slice(); };
    }
    get value() { return this.read ? this.read() : []; }
  }
  customElements.define("door-list", DoorList);
})();
