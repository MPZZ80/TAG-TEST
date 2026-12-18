/*
 * Component: <place-field>
 * Defined in: SPEC-01 (Architecture)
 * Used by: SPEC-01 (the set-up: the places of the doors, From and To of a trip), SPEC-08 (<way-search>), SPEC-17 (a new trip)
 * Reads: `DATA.profile.doors` once set up (the favourite places), `DATA.places` (real places from OpenStreetMap), the
 *   consent to use position (`DATA.profile.position`, before the set-up asked only as a suggestion)
 * Reacts to: focus, which opens the suggestions: "Your position" (attribute `position`), then the favourite places;
 *   typing, which shows the favourites and the real places that match (a house number at the end keeps the street and
 *   is added to it); the arrow keys, Enter and Escape; tapping a
 *   suggestion, which fills the field and sends "change". Attributes: `label`, `value`, `position` (the field starts at
 *   the commuter's position, as the From of a map app), `nofavourites` (the field where a favourite is named);
 *   the property `.favourites` [{name, place}] in place of the doors of the profile (the doors just typed in the set-up)
 *   In the mobile view, focusing it brings up the simulated keyboard (<phone-keyboard>).
 */
(function () {
  const P = Proto;
  let count = 0;

  // Without accents and case, so that "porta garibaldi" finds "Porta Garibaldi" and "citta" finds "Città".
  function plain(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }

  // <place-field>: a place typed as in the search of a map app (Marco, 2026-11-30).
  class PlaceField extends HTMLElement {
    connectedCallback() {
      if (this.input) return;
      const self = this, T = P.T.place, id = "place-" + (++count);
      const favs = this.favourites || (!this.hasAttribute("nofavourites") ? P.profile.doors : []); // the mock doors, or the registered ones
      const label = this.appendChild(P.el("label", "place-label", this.getAttribute("label") || ""));
      label.htmlFor = id + "-input";
      const input = this.appendChild(P.el("input", "place-input"));
      input.id = id + "-input";
      input.type = "text";
      input.autocomplete = "off";
      input.enterKeyHint = "search";
      input.placeholder = T.hint;
      input.setAttribute("role", "combobox");
      input.setAttribute("aria-autocomplete", "list");
      input.setAttribute("aria-expanded", "false");
      input.setAttribute("aria-controls", id + "-list");
      input.value = this.hasAttribute("value") ? this.getAttribute("value") : this.hasAttribute("position") ? T.position : "";
      const box = this.appendChild(P.el("div", "place-box"));
      box.hidden = true;
      const list = box.appendChild(P.el("ul", "place-list"));
      list.id = id + "-list";
      list.setAttribute("role", "listbox");
      list.setAttribute("aria-label", this.getAttribute("label") || T.hint);
      box.appendChild(P.el("p", "place-credit", T.credit));
      this.input = input;
      let items = [], active = -1;

      // What to suggest: with nothing typed, the position and the favourites; typing, the favourites and the real
      // places whose name has a word starting with what is typed, the stations and places before the streets.
      function suggestions(all) {
        const q = all ? "" : plain(input.value.trim());
        const typed = q && q !== plain(T.position);
        const out = [];
        if (self.hasAttribute("position") && !typed) out.push({ kind: "position", text: T.position });
        favs.forEach(function (d) {
          if (!typed || plain(d.name + " " + d.place).indexOf(q) !== -1) out.push({ kind: "favourite", text: d.name, sub: d.place });
        });
        // A house number at the end ("via isarco 35", "via isarco, 35a"), when the whole text finds nothing, is set aside:
        // the street is found by its name and shown with the number, as in Google Maps (Marco, 2026-12-12).
        function find(name, number) {
          const words = new RegExp("(^|[\\s'(-])" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
          const found = [];
          for (let i = 0; i < DATA.places.length && out.length + found.length < 8; i++) {
            const p = DATA.places[i];
            if (!words.test(plain(p[0])) || (number && p[2] !== "street")) continue; // a number goes only with a street
            found.push({ kind: p[2], text: (number ? p[0] + " " + number : p[0]) + ", " + p[1], sub: T.kinds[p[2]] + " · " + p[1] });
          }
          return found;
        }
        if (typed && q.length >= 2) {
          // The real address search first (Marco, 2026-12-14), then the places kept here.
          const raw = input.value.trim(), remote = P.lookedUp(raw);
          if (remote === undefined && raw.length >= 3) P.lookup(raw).then(function () { if (input.value.trim() === raw && document.activeElement === input) draw(); });
          (remote || []).slice(0, 5).forEach(function (r) { out.push(r); });
          let found = find(q);
          const num = q.match(/^(.*?)[\s,]+(\d+[a-z]?(?:\/\d+)?)$/);
          if (!found.length && num && num[1].length >= 2) found = find(num[1], num[2]);
          out.push.apply(out, found);
        }
        return out;
      }
      function draw(all) {
        items = suggestions(all === true);
        active = -1;
        list.textContent = "";
        items.forEach(function (s, i) {
          const li = list.appendChild(P.el("li", "place-option place-" + s.kind.replace(" ", "-")));
          li.id = id + "-opt" + i;
          li.setAttribute("role", "option");
          li.appendChild(P.el("span", "place-name", s.kind === "favourite" ? "★ " + s.text : s.text));
          if (s.sub) li.appendChild(P.el("span", "place-sub", s.sub));
          // mousedown, not click: the field keeps the focus, and the keyboard stays up until a place is chosen
          li.addEventListener("mousedown", function (e) { e.preventDefault(); pick(i); });
        });
        if (!items.length && input.value.trim().length >= 2) list.appendChild(P.el("li", "place-none", T.none));
        open(true);
        reveal();
      }
      // In a dialog (a favourite address), the suggestions are scrolled into the part of the dialog the commuter sees,
      // above the phone's own keyboard too (visualViewport), the field kept in sight (Marco, 2026-12-18).
      function reveal() {
        const dialog = input.closest("dialog[open]");
        if (!dialog || box.hidden) return;
        const vv = window.visualViewport, seen = vv ? vv.offsetTop + vv.height : innerHeight;
        const ir = input.getBoundingClientRect(), br = box.getBoundingClientRect(), dr = dialog.getBoundingClientRect();
        const down = Math.min(br.bottom + 8 - Math.min(seen, dr.bottom), ir.top - dr.top - 8);
        if (down > 0) dialog.scrollTop += down;
      }
      function open(on) {
        box.hidden = !on;
        input.setAttribute("aria-expanded", String(on));
        if (!on) input.removeAttribute("aria-activedescendant");
      }
      function mark(i) {
        active = i;
        Array.prototype.forEach.call(list.children, function (li, k) { li.setAttribute("aria-selected", String(k === i)); });
        if (i >= 0) { input.setAttribute("aria-activedescendant", id + "-opt" + i); list.children[i].scrollIntoView({ block: "nearest" }); }
      }
      // Chosen with a tap, the field lets go (the drawn keyboard goes down); chosen with Enter, the focus stays in it (A11Y-41).
      function pick(i, key) {
        if (items[i].at) P.rememberPlace(items[i].text, items[i].at); // found by the address search: its point
        input.value = items[i].text;
        open(false);
        if (!key) input.blur();
        else if (P.view === "mobile" && P.keyboard) P.keyboard(input, false);
        self.dispatchEvent(new CustomEvent("change", { bubbles: true, detail: { value: input.value, kind: items[i].kind } }));
      }
      input.addEventListener("focus", function () {
        // Focusing shows every choice, the position and the favourites, the text selected so typing replaces it.
        input.select();
        draw(true);
        if (P.view === "mobile" && P.keyboard) P.keyboard(input, true);
      });
      input.addEventListener("input", function () { draw(); });
      input.addEventListener("blur", function () { open(false); if (P.view === "mobile" && P.keyboard) P.keyboard(input, false); });
      input.addEventListener("keydown", function (e) {
        if (box.hidden && e.key === "ArrowDown") { draw(); return; }
        if (e.key === "ArrowDown" && items.length) { e.preventDefault(); mark((active + 1) % items.length); }
        else if (e.key === "ArrowUp" && items.length) { e.preventDefault(); mark((active - 1 + items.length) % items.length); }
        else if (e.key === "Enter" && active >= 0) { e.preventDefault(); pick(active, true); }
        else if (e.key === "Escape") open(false);
      });
    }
    get value() { return this.input ? this.input.value : this.getAttribute("value") || ""; }
  }

  customElements.define("place-field", PlaceField);
})();
