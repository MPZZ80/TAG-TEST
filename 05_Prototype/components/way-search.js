/*
 * Component: <way-search>
 * Defined in: SPEC-08 (Architecture), used only there
 * Used by: SPEC-08, on the Ways page and on Today when nothing is set up
 * Reads: `DATA.ways.search{from, to, day, when, time}`; holds <place-field> for From (at the position) and To,
 *   the search in the address (?from=&to=&when=&time=&exclude=) when it comes back from the ways found; holds <mode-picker>
 * Reacts to: "Search", which opens the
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
      // From and To as in a map app: From starts at the commuter's position; focusing a field shows the favourite places
      // first, typing shows the real places (<place-field>; Marco, 2026-11-30).
      function place(label, value, here) {
        const f = P.el("place-field");
        f.setAttribute("label", label);
        if (value) f.setAttribute("value", value);
        if (here) f.setAttribute("position", "");
        form.appendChild(f);
        return f;
      }
      const from = place(W.from, P.params.get("from"), true), to = place(W.to, P.params.get("to") || (P.scenario.setup ? P.doorName(q.to) : ""));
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
