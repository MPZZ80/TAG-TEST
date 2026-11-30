/*
 * Component: <way-search>
 * Defined in: SPEC-08 (Architecture), used only there
 * Used by: SPEC-08, on the Ways page and on Today when nothing is set up
 * Reads: `DATA.ways.search{from, to, day, when, time}`, `DATA.profile.doors` (the favourite addresses), `DATA.places`,
 *   the search in the address (?from=&to=&when=&time=&exclude=) when it comes back from the ways found; holds <mode-picker>
 * Reacts to: typing in From and To, which suggests addresses, the favourite ones first; "Search", which opens the
 *   ways found on their own page (results.html) with the search. Attribute `heading`: a title over the search
 */
(function () {
  const P = Proto, W = P.T.ways;

  // <way-search>: two addresses with suggestions as one types, the day, a time to leave after or to arrive by, and the
  // means of transport to use (SPEC-08).
  class WaySearch extends HTMLElement {
    connectedCallback() {
      const q = DATA.ways.search;
      if (this.getAttribute("heading")) this.appendChild(P.el("h2", "", this.getAttribute("heading")));
      const form = P.el("form", "card");
      function field(label, input) {
        const l = P.el("label", "", label + " ");
        l.appendChild(input);
        form.appendChild(P.el("p")).appendChild(l);
        return input;
      }
      function select(options, value) {
        const s = P.el("select");
        options.forEach(function (o) { const opt = P.el("option", "", o[1]); opt.value = o[0]; opt.selected = o[0] === value; s.appendChild(opt); });
        return s;
      }
      // The suggestions: the favourite addresses first (none before the set-up), then the addresses of the search.
      const list = P.el("datalist");
      list.id = "way-places";
      (P.scenario.setup ? DATA.profile.doors : []).forEach(function (d) {
        const o = P.el("option");
        o.value = d.name;
        o.label = P.fill(W.favourite, d);
        list.appendChild(o);
      });
      DATA.places.forEach(function (a) { const o = P.el("option"); o.value = a; list.appendChild(o); });
      form.appendChild(list);
      function place(label, value) {
        const i = P.el("input");
        i.setAttribute("list", list.id);
        i.autocomplete = "off";
        i.placeholder = W.place_hint;
        i.value = value;
        return field(label, i);
      }
      const start = P.scenario.setup ? { from: P.doorName(q.from), to: P.doorName(q.to) } : { from: "", to: "" };
      const from = place(W.from, P.params.get("from") || start.from), to = place(W.to, P.params.get("to") || start.to);
      const day = field(W.day, P.el("input"));
      day.value = q.day;
      const when = field(W.time, select(Object.keys(W.when).map(function (k) { return [k, W.when[k]]; }), P.params.get("when") || q.when));
      const time = P.el("input");
      time.type = "time";
      time.setAttribute("aria-label", W.time); // the label around both names only the select (WCAG 4.1.2)
      time.value = P.params.get("time") || q.time;
      when.parentNode.appendChild(document.createTextNode(" "));
      when.parentNode.appendChild(time);
      const modes = document.createElement("mode-picker");
      if (P.params.get("exclude")) modes.setAttribute("exclude", P.params.get("exclude"));
      form.appendChild(modes);
      const go = P.el("button", "button", W.search);
      go.type = "submit";
      form.appendChild(go);
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        location.href = P.href("results.html", { from: from.value, to: to.value, when: when.value, time: time.value, exclude: modes.excluded.join(",") });
      });
      this.appendChild(form);
    }
  }

  customElements.define("way-search", WaySearch);
})();
