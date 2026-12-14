/*
 * Component: <way-legs>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress), a way found opened from the drawer of Today
 * Used by: SPEC-01, in <way-drawer> with `way`, on Way detail (PG-06) opened from Today (way.html?way=&dest=)
 * Reads: one way of `DATA.ways.search.ways[]`, set with `.way`: its legs and the points of its route (the names of the
 *   stops); holds a <way-chain> of one leg for the marks of each
 * Holds: the way step by step as in Google Maps (Marco, 2026-12-13): a dot at the start of each ride, joined to the next
 *   by a line in the colour of its means; each ride with the icon of its means, its operator and line, its minutes, from
 *   → to, its times, and "Leg n of N" on the right; between rides, on a dotted line, the minutes on foot to the platform or
 *   the stop and the wait for the next ride; the walk at the end; a pin with the arrival at the door
 *   A leg with `problem` (the trip of a day): a yellow triangle and what happens; with `.alternatives`, "Search for
 *   alternatives" by it, to the results without that way (Marco, 2026-12-14)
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
  function name(l) { return l.mode === "walk" ? TD.walk : l.text.replace(/\s+[\d.]+\s*km$/, ""); }

  class WayLegs extends HTMLElement {
    connectedCallback() {
      const w = this.way, self = this;
      if (!w || this.firstChild) return;
      // The stops of each leg, from the route: the points between two changes of means are passed through.
      const stops = [];
      w.route.forEach(function (p, i) { if (i === 0 || p.mode !== w.route[i - 1].mode || i === w.route.length - 1) stops.push(p.name); });
      const list = this.appendChild(P.el("ol", "wl"));
      let t = min(w.dep);
      function step(cls, icon, text) {
        const li = list.appendChild(P.el("li", "wl-step " + cls));
        li.insertAdjacentHTML("afterbegin", P.icon(icon, "wl-icon"));
        li.appendChild(P.el("span", "", text));
        return li;
      }
      w.legs.forEach(function (l, n) {
        const from = stops[n] || stops[stops.length - 2], to = stops[n + 1] || stops[stops.length - 1];
        // Between two rides: on foot to the next one, then the wait. How much of the time between them is walking is
        // not in the data: shortcut: estimated, up to 5 minutes of it; the operators' station data would give it.
        if (l.wait_before) {
          const prev = w.legs[n - 1], walk = l.mode === "walk" || (prev && prev.mode === "walk") ? 0 : Math.min(5, l.wait_before);
          if (walk) step("wl-walk", "walk", P.fill(prev && prev.mode === "car" ? TD.walk_from_car : TD.walk_to, { n: duration(walk), to: TD.walk_place[l.mode] || TD.walk_place.stop }));
          if (l.wait_before - walk) {
            if (l.mode === "walk") step("wl-walk", "walk", P.fill(TD.leave_station, { n: duration(l.wait_before) })); // out of the station, before the last walk
            else step("wl-wait", "clock-time-four", P.fill(TD.wait_for, { n: duration(l.wait_before - walk), means: name(l) }));
          }
          t += l.wait_before;
        }
        const times = P.fill(TD.leg_times, { dep: hhmm(t), arr: hhmm(t + (l.minutes || 0)), n: duration(l.minutes || 0) });
        t += l.minutes || 0;
        if (l.mode === "walk") { // the walk at the end: on a dotted line, no card
          step("wl-walk", "walk", P.fill(TD.walk_last, { n: duration(l.minutes || 0), to: to }));
          return;
        }
        const li = list.appendChild(P.el("li", "wl-ride mode-" + l.mode));
        li.dataset.leg = n; // the trip of a day opened on this leg (?leg=, from a notification)
        const head = li.appendChild(P.el("div", "wl-head"));
        const chain = document.createElement("way-chain"); // the icon of the means, its operator and line, its minutes
        chain.legs = [l];
        head.appendChild(chain);
        head.appendChild(P.el("span", "wl-count", P.fill(TD.leg_of, { n: n + 1, total: w.legs.length })));
        li.appendChild(P.el("p", "wl-name", name(l)));
        li.appendChild(P.el("p", "meta", P.fill(R.leg_route, { from: from, to: to })));
        li.appendChild(P.el("p", "", times));
        // A leg with a problem on the trip of a day: the triangle and what happens, and, with `.alternatives` (the
        // address of the search), "Search for alternatives" by it (Marco, 2026-12-14).
        if (l.problem) {
          const warn = li.appendChild(P.el("p", "leg-alert"));
          warn.insertAdjacentHTML("afterbegin", P.icon("alert"));
          warn.appendChild(P.el("span", "", l.problem.text));
          if (self.alternatives) li.appendChild(P.link("today.html", TD.search_alts, self.alternatives)).className = "button button-small button-secondary leg-alts";
          // A bus cancelled: the next run of the same line is soon, so "Take the next <bus>" too, to the ways that ride
          // it; not for a train or a coach, whose next run may be hours away (Marco, 2026-12-14). Only when one is found.
          // Asked first, then the same trip on the next run, its times moved (Marco, 2026-12-14).
          if (self.alternatives && l.mode === "bus" && l.problem.state === "cancelled" && l.dep && P.laterRun(l)) {
            if (!self.ask) self.ask = self.appendChild(document.createElement("confirm-choice"));
            li.appendChild(P.takeNextButton(w, n, self.alternatives.switch, P.params.get("on") || DATA.clock.iso, self.ask));
          }
        }
      });
      const end = list.appendChild(P.el("li", "wl-end"));
      end.insertAdjacentHTML("afterbegin", P.icon("map-marker", "wl-pin"));
      end.appendChild(P.el("span", "", P.fill(TD.door, { door: stops[stops.length - 1], time: w.arr_door })));
    }
  }

  customElements.define("way-legs", WayLegs);
})();
