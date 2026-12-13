/*
 * Component: <way-legs>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress), a way found opened from the drawer of Today
 * Used by: SPEC-01, on Way detail (PG-06) when opened from Today (way.html?way=&dest=)
 * Reads: one way of `DATA.ways.search.ways[]`, set with `.way`: its legs and the points of its route (the names of the
 *   stops); `DATA.operators`
 * Holds: the way divided into legs as the trip of Today (<today-trip>, Marco, 2026-12-13): each ride in a white card
 *   with a line in the colour of its means, walking between the cards on a dotted line; each leg with its means, from
 *   and to, the time it starts and ends and how long it takes, who runs it; the waits between legs; the arrival at the door
 * Reacts to: none
 */
(function () {
  const P = Proto, TD = P.T.today, R = P.T.run;

  function min(t) { const p = t.split(":"); return Number(p[0]) * 60 + Number(p[1]); }
  function hhmm(v) { return String(Math.floor(v / 60) % 24).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"); }
  function duration(m) {
    const h = Math.floor(m / 60);
    return h ? P.fill(R.alt_duration, { h: h, m: m % 60 }) : P.fill(R.alt_duration_min, { m: m });
  }

  class WayLegs extends HTMLElement {
    connectedCallback() {
      const w = this.way, self = this;
      if (!w || this.firstChild) return;
      // The stops of each leg, from the route: the points between two changes of means are passed through.
      const stops = [];
      w.route.forEach(function (p, i) { if (i === 0 || p.mode !== w.route[i - 1].mode || i === w.route.length - 1) stops.push(p.name); });
      let t = min(w.dep);
      w.legs.forEach(function (l, n) {
        const from = stops[n] || stops[stops.length - 2], to = stops[n + 1] || stops[stops.length - 1];
        if (l.wait_before) {
          self.appendChild(P.el("p", "meta way-legs-wait", P.fill(TD.wait_at, { n: duration(l.wait_before), place: from })));
          t += l.wait_before;
        }
        const mode = l.mode === "walk" ? TD.walk : l.text.replace(/\s+[\d.]+\s*km$/, "");
        const section = self.appendChild(P.el("section", "leg mode-" + l.mode));
        section.appendChild(P.el("h3", "", P.fill(TD.leg_head, { n: n + 1, total: w.legs.length, mode: mode })));
        section.appendChild(P.el("p", "meta", P.fill(R.leg_route, { from: from, to: to })));
        section.appendChild(P.el("p", "", P.fill(TD.leg_times, { dep: hhmm(t), arr: hhmm(t + (l.minutes || 0)), n: duration(l.minutes || 0) })));
        if (l.operator && DATA.operators[l.operator]) section.appendChild(P.el("p", "meta", P.fill(TD.leg_by, { operator: DATA.operators[l.operator].name })));
        t += l.minutes || 0;
      });
      const end = this.appendChild(P.el("div", "card"));
      end.appendChild(P.el("p", "", P.fill(TD.door, { door: stops[stops.length - 1], time: w.arr_door })));
    }
  }

  customElements.define("way-legs", WayLegs);
})();
