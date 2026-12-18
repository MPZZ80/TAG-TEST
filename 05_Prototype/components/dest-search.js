/*
 * Component: <dest-search>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress)
 * Used by: SPEC-01, Today (PG-01) with no trip in progress, over <home-map>
 * Reads: the favourite addresses (`Proto.profile.doors`), `DATA.recents` (the last destinations; none for a
 *   tester until the first search, then those of the visit: Marco, 2026-12-18), `DATA.places` (real
 *   places from OpenStreetMap)
 * Holds: "Search destination", a button at the bottom of the map beside the button back to the position, as the address
 *   bar of Safari (Marco, 2026-12-13); the page of the search it opens, growing out of the button: Back to the map, the
 *   field, then the favourites and the recent destinations, or, typing, the favourites and the places that match
 * Reacts to: the button, which opens the page and puts the focus in the field; Enter on a phone, which hides the keyboard; typing, which updates the list; a place
 *   tapped (or chosen with the arrow keys and Enter), which closes the page and sends "destination" {text, kind};
 *   "Back to the map" and Escape, which close it. `.open()` opens it from outside (To of <trip-ends>)
 */
(function () {
  const P = Proto, TD = P.T.today, T = P.T.place;
  let count = 0;

  // The same matching as <place-field>: no accents or case; a word starting with what is typed; a house number at the
  // end kept and added to the street (Marco, 2026-12-12).
  function plain(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function find(q, max) {
    function look(name, number) {
      const words = new RegExp("(^|[\\s'(-])" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), out = [];
      for (let i = 0; i < DATA.places.length && out.length < max; i++) {
        const p = DATA.places[i];
        if (!words.test(plain(p[0])) || (number && p[2] !== "street")) continue;
        out.push({ kind: p[2], text: (number ? p[0] + " " + number : p[0]) + ", " + p[1], sub: T.kinds[p[2]] + " · " + p[1] });
      }
      return out;
    }
    let found = look(q);
    const num = q.match(/^(.*?)[\s,]+(\d+[a-z]?(?:\/\d+)?)$/);
    if (!found.length && num && num[1].length >= 2) found = look(num[1], num[2]);
    return found;
  }

  class DestSearch extends HTMLElement {
    connectedCallback() {
      if (this.cta) return;
      const self = this, id = "dest-" + (++count);
      const cta = this.cta = this.appendChild(P.el("button", "dest-cta"));
      cta.type = "button";
      cta.setAttribute("aria-haspopup", "dialog");
      cta.insertAdjacentHTML("afterbegin", P.icon("magnify"));
      cta.appendChild(P.el("span", "", TD.dest_cta));

      // The page of the search, over the whole screen of the app; the rest is out of reach while it is open.
      const page = this.appendChild(P.el("div", "dest-page"));
      page.hidden = true;
      page.setAttribute("role", "dialog");
      page.setAttribute("aria-modal", "true");
      page.setAttribute("aria-labelledby", id + "-label");
      const back = page.appendChild(P.el("button", "button-tertiary back", P.fill(P.T.setup.back_to, { name: TD.the_map })));
      back.type = "button";
      back.insertBefore(P.el("span", "back-arrow", "←"), back.firstChild).setAttribute("aria-hidden", "true");
      const label = page.appendChild(P.el("label", "dest-label", TD.dest_label));
      label.id = id + "-label";
      label.htmlFor = id + "-input";
      const input = page.appendChild(P.el("input", "dest-input"));
      input.id = id + "-input";
      input.type = "text";
      input.autocomplete = "off";
      input.enterKeyHint = "search";
      input.placeholder = T.hint;
      input.setAttribute("role", "combobox");
      input.setAttribute("aria-autocomplete", "list");
      input.setAttribute("aria-expanded", "true");
      input.setAttribute("aria-controls", id + "-list");
      const lists = page.appendChild(P.el("div", "dest-lists"));
      const credit = page.appendChild(P.el("p", "place-credit", T.credit));
      let items = [], active = -1;

      // Nothing typed: the favourites, then the recent destinations. Typing: the favourites that match, then the places.
      function draw() {
        const q = plain(input.value.trim());
        const favs = P.profile.doors.filter(function (d) { return d.place && (!q || plain(d.name + " " + d.place).indexOf(q) !== -1); })
          .map(function (d) { return { kind: "favourite", text: d.place, name: d.name }; });
        const groups = [[TD.favourites, favs]];
        if (!q) groups.push([TD.recent, DATA.recents.map(function (r) { return { kind: "recent", text: r.text, sub: T.kinds[r.kind] }; })]);
        else if (q.length >= 2) {
          // The real address search first (any city or address), then the places kept here, no name twice.
          const raw = input.value.trim(), remote = P.lookedUp(raw);
          if (remote === undefined && raw.length >= 3) P.lookup(raw).then(function () { if (input.value.trim() === raw) draw(); });
          const own = find(q, 8).filter(function (s) { return !(remote || []).some(function (r) { return r.text === s.text; }); });
          groups.push([TD.places, (remote || []).concat(own).slice(0, 10)]);
        }
        lists.textContent = "";
        items = [];
        active = -1;
        input.removeAttribute("aria-activedescendant");
        const list = lists.appendChild(P.el("ul", "dest-list"));
        list.id = id + "-list";
        list.setAttribute("role", "listbox");
        list.setAttribute("aria-labelledby", id + "-label");
        groups.forEach(function (g) {
          if (!g[1].length) return;
          const head = list.appendChild(P.el("li", "dest-group", g[0]));
          head.setAttribute("role", "presentation");
          g[1].forEach(function (s) {
            const i = items.push(s) - 1;
            const li = list.appendChild(P.el("li", "dest-option"));
            li.id = id + "-opt" + i;
            li.setAttribute("role", "option");
            li.insertAdjacentHTML("afterbegin", P.icon(s.kind === "favourite" ? "star" : s.kind === "recent" ? "history" : "map-marker"));
            const words = li.appendChild(P.el("span", "dest-words"));
            words.appendChild(P.el("span", "place-name", s.name || s.text));
            if (s.name || s.sub) words.appendChild(P.el("span", "place-sub", s.name ? s.text : s.sub));
            li.addEventListener("mousedown", function (e) { e.preventDefault(); pick(i); });
          });
        });
        if (!items.length && q.length >= 2) list.appendChild(P.el("li", "place-none", T.none));
        credit.hidden = !q;
      }
      function mark(i) {
        active = i;
        Array.prototype.forEach.call(lists.querySelectorAll(".dest-option"), function (li, k) { li.setAttribute("aria-selected", String(k === i)); });
        if (i >= 0) { input.setAttribute("aria-activedescendant", id + "-opt" + i); document.getElementById(id + "-opt" + i).scrollIntoView({ block: "nearest" }); }
      }
      function pick(i) {
        const s = items[i];
        if (s.at) P.rememberPlace(s.text, s.at); // found by the address search: its point, not searched again
        // The place chosen first among the recent ones, kept for the visit (Proto.setRecents).
        P.setRecents([{ text: s.text, kind: s.kind === "recent" ? (DATA.recents.find(function (r) { return r.text === s.text; }) || {}).kind || "place" : s.kind === "favourite" ? "place" : s.kind }]
          .concat(DATA.recents.filter(function (r) { return r.text !== s.text; })).slice(0, 6));
        close();
        self.dispatchEvent(new CustomEvent("destination", { bubbles: true, detail: { text: s.text, kind: s.kind, name: s.name } }));
      }

      // The rest of the app out of reach (and of screen readers) while the page is open.
      function others(on) {
        const main = self.closest("main"), frame = main.parentNode;
        Array.prototype.forEach.call(frame.children, function (n) { if (n !== main && n.tagName !== "PHONE-KEYBOARD") n.inert = on; });
        Array.prototype.forEach.call(main.children, function (n) { if (n !== self) n.inert = on; });
        cta.inert = on;
      }
      let opener = cta;
      this.open = function (from) {
        opener = from || cta;
        input.value = "";
        draw();
        page.hidden = false;
        others(true);
        page.offsetWidth; // the start of the growth, then its end (style.css)
        page.classList.add("open");
        input.focus();
      };
      function close() {
        page.classList.remove("open");
        others(false);
        input.blur();
        const done = function () { if (!page.classList.contains("open")) page.hidden = true; };
        matchMedia("(prefers-reduced-motion: reduce)").matches ? done() : setTimeout(done, 200);
        if (opener && opener.isConnected) opener.focus();
      }
      cta.addEventListener("click", function () { self.open(cta); });
      back.addEventListener("click", close);
      input.addEventListener("input", draw);
      page.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { e.preventDefault(); close(); return; }
        if (e.target !== input || !items.length) return;
        if (e.key === "ArrowDown") { e.preventDefault(); mark((active + 1) % items.length); }
        else if (e.key === "ArrowUp") { e.preventDefault(); mark((active - 1 + items.length) % items.length); }
        else if (e.key === "Enter" && active >= 0) { e.preventDefault(); pick(active); }
      });
      // On a phone (or the mobile view), Enter is the key that closes the keyboard: the field lets go of the focus (Marco, 2026-12-18).
      input.addEventListener("keydown", function (e) { if (e.key === "Enter" && active < 0 && (P.view === "mobile" || matchMedia("(hover: none)").matches)) input.blur(); });
    }
  }

  customElements.define("dest-search", DestSearch);
})();
