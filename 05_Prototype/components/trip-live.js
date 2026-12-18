/*
 * Component: <trip-live>
 * Defined in: SPEC-01 (Start page: the trip under way), "Start the trip" of a way opened from Today
 * Used by: SPEC-01, Today (PG-01) with ?live=<way>&dest=, over <home-map>, above the tab bar
 * Reads: the way in the attribute `way` (an id of `DATA.ways.search.ways`) and the destination in `to`; where the
 *   commuter is, from the configurator (`Proto.at`: before the trip, on leg n, after it); the runs of the legs that have
 *   one (`DATA.runs`), for their stops (<stop-track>)
 * Holds: the legs as a carousel of cards straight on the map, above the tab bar, no drawer around them, and under them
 *   small dots, one per leg, the one in sight marked (Marco, 2026-12-13); one card each: "Leg n of N" and its
 *   state, the marks of its means (<way-chain> of one leg), its name, from → to, its times; "More details", which opens
 *   the run's departure, arrival, platform and stops with their planned and expected times, where the prototype has
 *   them. The card in sight is the leg where the commuter is (at home, the first); after the last, "You have arrived"
 *   "Report a problem" last in More details, on every leg but those on foot (<leg-report>, Marco, 2026-12-19)
 *   The stops in More details only on a leg that has them: the card grows upwards and its stops, from where
 *   the leg starts to where it ends, scroll inside it, those passed in grey; then "Less details" (Marco, 2026-12-14)
 * Reacts to: swiping, or a dot, which shows its leg, and sends "live-leg" with its number, for the map to zoom on it
 *   (`.legPoints(n)`); "More details"; the phone's position, where the browser already grants it: the legs follow it in
 *   their order, never back, a later leg taken only when the phone is clearly nearer to it than to the leg under way, so
 *   a place passed twice counts first for the earlier leg, then for the later one; within 50 m of the end of the last
 *   leg, "You have arrived" and "End trip" (Marco, 2026-12-14).
 *   Sends "live-at" with the point where the commuter is (the start of their leg, or the door, or the real position
 *   with `real`), for the blue dot of the map
 */
(function () {
  const P = Proto, TD = P.T.today, R = P.T.run;

  function min(t) { const p = t.split(":"); return Number(p[0]) * 60 + Number(p[1]); }
  function hhmm(v) { return String(Math.floor(v / 60) % 24).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"); }
  function duration(m) {
    const h = Math.floor(m / 60);
    return h ? P.fill(R.alt_duration, { h: h, m: m % 60 }) : P.fill(R.alt_duration_min, { m: m });
  }
  // Distances in metres, near enough for a city: from a point to another, and to the nearest part of a leg's line.
  function metres(a, b) { const k = Math.cos(a.lat * Math.PI / 180); return Math.hypot((a.lat - b.lat) * 111320, (a.lon - b.lon) * 111320 * k); }
  function far(p, pts) { // pts: [lon, lat], in order along the leg
    let d = Infinity;
    for (let i = 0; i < pts.length; i++) {
      const a = { lat: pts[i][1], lon: pts[i][0] }, b = pts[i + 1] ? { lat: pts[i + 1][1], lon: pts[i + 1][0] } : a;
      const k = Math.cos(p.lat * Math.PI / 180), ax = (a.lon - p.lon) * k, ay = a.lat - p.lat, bx = (b.lon - p.lon) * k, by = b.lat - p.lat;
      const dx = bx - ax, dy = by - ay, len = dx * dx + dy * dy, t = len ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / len)) : 0;
      d = Math.min(d, Math.hypot(ax + t * dx, ay + t * dy) * 111320);
    }
    return d;
  }
  // The leg under way after a new position: never one before `at`; a later one only when the phone is nearer to it than
  // to the leg under way by more than 30 m, the GPS error, so a place that two legs share stays with the earlier one
  // until the phone has moved on. `dist(n)`: metres from the phone to leg n.
  function nextLeg(at, count, dist) {
    let best = at, bestD = dist(at);
    for (let n = at + 1; n < count; n++) { const d = dist(n); if (d < bestD - 30) { best = n; bestD = d; } }
    return best;
  }
  console.assert(nextLeg(1, 4, function (n) { return [0, 0, 0, 500][n]; }) === 1, "a place shared with a later leg stays on the leg under way");
  console.assert(nextLeg(1, 4, function (n) { return [0, 200, 5, 500][n]; }) === 2, "moved on: the next leg");
  console.assert(nextLeg(2, 4, function (n) { return [0, 0, 300, 400][n]; }) === 2, "never back to an earlier leg");
  function name(l) { return l.mode === "walk" ? TD.walk : l.text.replace(/\s+[\d.]+\s*km$/, ""); }

  class TripLive extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const self = this, to = this.getAttribute("to") || "";
      const w = DATA.ways.search.ways.find(function (x) { return x.id === self.getAttribute("way"); });
      if (!w) return;
      // The stops between legs, as in <way-legs>: the points between two changes of means are passed through.
      const stops = [];
      w.route.forEach(function (p, i) { if (i === 0 || p.mode !== w.route[i - 1].mode || i === w.route.length - 1) stops.push(p); });
      let at = P.at === "after" ? w.legs.length : P.at === "before" ? 0 : Math.min(w.legs.length - 1, parseInt(P.at.split("-")[1], 10) - 1);
      this.setAttribute("role", "region");
      this.setAttribute("aria-roledescription", TD.carousel);
      this.setAttribute("aria-label", P.fill(TD.live_label, { to: to }));

      // After the last leg: arrived, as a map app says it, and "End trip", which ends it: no trip under way any more,
      // back to the search (Marco, 2026-12-14).
      function arrive() {
        self.textContent = "";
        const card = self.appendChild(P.el("div", "live-card live-arrived"));
        card.insertAdjacentHTML("afterbegin", P.icon("map-marker", "wl-pin"));
        card.appendChild(P.el("h2", "", TD.arrived));
        card.appendChild(P.el("p", "meta", P.fill(TD.door, { door: to.split(",")[0] || stops[stops.length - 1].name, time: w.arr_door })));
        const done = card.appendChild(P.link("today.html", TD.end_trip));
        done.classList.add("button");
        done.addEventListener("click", function () { P.endTrip(); });
        self.dispatchEvent(new CustomEvent("live-at", { bubbles: true, detail: stops[stops.length - 1] }));
      }
      if (at >= w.legs.length) { arrive(); return; }

      const track = this.appendChild(P.el("div", "live-track"));
      track.tabIndex = 0; // moved with the arrow keys too (a scroller)
      track.setAttribute("role", "group"); // a name needs a role (4.1.2, A11Y-72)
      track.setAttribute("aria-label", TD.live_legs);
      let t = min(w.dep);
      const cards = w.legs.map(function (l, n) {
        t += l.wait_before || 0;
        const dep = t, arr = t + (l.minutes || 0);
        t = arr;
        const from = stops[n] || stops[stops.length - 2], dest = stops[n + 1] || stops[stops.length - 1];
        const state = n < at ? "done" : n === at ? "active" : "todo";
        const card = track.appendChild(P.el("section", "live-card wl-ride mode-" + l.mode + " live-" + state));
        card.leg = l;
        card.setAttribute("role", "group");
        card.setAttribute("aria-roledescription", TD.slide);
        card.setAttribute("aria-label", P.fill(TD.leg_of, { n: n + 1, total: w.legs.length }));
        const head = card.appendChild(P.el("div", "wl-head"));
        head.appendChild(P.el("span", "live-count", P.fill(TD.leg_of, { n: n + 1, total: w.legs.length })));
        card.badge = head.appendChild(P.el("span", "badge badge-" + state, R.leg_states[state]));
        const chain = document.createElement("way-chain");
        chain.legs = [l];
        card.appendChild(chain);
        card.appendChild(P.el("p", "wl-name", name(l)));
        card.appendChild(P.el("p", "meta", P.fill(R.leg_route, { from: from.name, to: dest.name })));
        card.appendChild(P.el("p", "", P.fill(TD.leg_times, { dep: hhmm(dep), arr: hhmm(arr), n: duration(l.minutes || 0) })));
        // More details: the run's times and platform, its stops with planned and expected times (SPEC-14); on a real way,
        // the stops of the leg from the timetable. None on foot or by car, which have no stops (Marco, 2026-12-14).
        const s = l.run && DATA.runs[l.run] ? P.runState(l.run) : null;
        if (!s && !l.stops) return card;
        const more = card.appendChild(P.el("details", "live-more"));
        const sum = more.appendChild(P.el("summary", "", TD.more_details));
        more.addEventListener("toggle", function () { sum.textContent = more.open ? TD.less_details : TD.more_details; });
        if (l.stops) {
          const list = more.appendChild(P.el("ol", "live-stops"));
          [{ name: l.from || from.name, time: l.dep }].concat(l.stops, [{ name: l.to || dest.name, time: l.arr }]).forEach(function (x) {
            const li = list.appendChild(P.el("li"));
            li.appendChild(P.el("span", "", x.name));
            if (x.time) li.appendChild(P.el("span", "meta", x.time));
          });
          card.stopsList = list;
        } else if (s) {
          more.appendChild(P.el("p", "", P.fill(TD.run_times, { from: s.run.from, dep: s.exp_dep || s.run.dep, to: s.run.to, arr: s.exp_arr || s.run.arr })));
          if (s.platform || s.run.platform_dep) more.appendChild(P.el("p", "meta", P.fill(TD.platform, { platform: s.platform || s.run.platform_dep })));
          const stopsOf = document.createElement("stop-track");
          stopsOf.leg = { run: l.run, from: from.name, to: dest.name };
          more.appendChild(stopsOf);
        }
        return card;
      });
      // The leg under way: those before it done, those after it to come.
      function setAt(k) {
        at = k;
        cards.forEach(function (c, n) {
          const st = n < k ? "done" : n === k ? "active" : "todo";
          c.classList.remove("live-done", "live-active", "live-todo");
          c.classList.add("live-" + st);
          c.badge.className = "badge badge-" + st;
          c.badge.textContent = R.leg_states[st];
        });
      }
      // The line of leg n, [lon, lat] in order: its start, its shape where known, its end; with its stops, what the map
      // zooms on.
      function line(n) {
        const a = w.route[n], b = w.route[n + 1];
        if (!a || !b) return [];
        return [[a.lon, a.lat]].concat((a.path || []).map(function (q) { return [q[1], q[0]]; }), [[b.lon, b.lat]]);
      }
      function points(n) { return line(n).concat((w.legs[n].stops || []).map(function (q) { return [q.lon, q.lat]; })); }
      this.legPoints = points;

      // Small dots under the cards, one per leg, the one in sight marked (Marco, 2026-12-13: no big arrows); each a
      // button that shows its leg, for whoever does not swipe (24px to tap, WCAG 2.5.8).
      const nav = this.appendChild(P.el("div", "live-dots"));
      function go(k) {
        track.scrollTo({ left: cards[k].offsetLeft - track.offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      }
      const dots = cards.map(function (c, k) {
        const b = nav.appendChild(P.el("button", "live-dot"));
        b.type = "button";
        b.setAttribute("aria-label", P.fill(TD.leg_of, { n: k + 1, total: cards.length }));
        b.addEventListener("click", function () { go(k); });
        return b;
      });
      let shown = -1;
      function mark() {
        const i = Math.max(0, Math.min(cards.length - 1, Math.round(track.scrollLeft / (cards[0].offsetWidth + 8))));
        dots.forEach(function (d, k) { if (k === i) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
        if (i === shown) return;
        shown = self.current = i;
        self.dispatchEvent(new CustomEvent("live-leg", { bubbles: true, detail: i })); // the map zooms on it
      }
      track.addEventListener("scroll", mark, { passive: true });
      requestAnimationFrame(function () { track.scrollLeft = cards[at].offsetLeft - track.offsetLeft; mark(); });
      this.current = at;
      this.dispatchEvent(new CustomEvent("live-at", { bubbles: true, detail: stops[Math.min(at, stops.length - 1)] }));
      // A leg that can no longer be made (the test): the triangle and what happens on its card (Marco, 2026-12-14).
      function flag() {
        w.legs.forEach(function (l, n) {
          const p = P.legProblem(l, n, w.legs);
          if (!p || cards[n].querySelector(".leg-alert")) return;
          const warn = P.el("p", "leg-alert");
          warn.insertAdjacentHTML("afterbegin", P.icon("alert"));
          warn.appendChild(P.el("span", "", p.text));
          cards[n].querySelector(".wl-name").before(warn);
          // In More details (made for a leg with none): the triangle on it, what happened, and the way out, "Search for
          // alternatives", and for a bus "Take the next <bus>" (Marco, 2026-12-14).
          let more = cards[n].querySelector(".live-more");
          if (!more) {
            more = cards[n].appendChild(P.el("details", "live-more"));
            const s = more.appendChild(P.el("summary", "", TD.more_details));
            more.addEventListener("toggle", function () { s.textContent = more.open ? TD.less_details : TD.more_details; });
          }
          more.querySelector("summary").insertAdjacentHTML("afterbegin", P.icon("alert", "more-alert"));
          more.addEventListener("toggle", function () { const s = more.querySelector("summary"); if (!s.querySelector(".more-alert")) s.insertAdjacentHTML("afterbegin", P.icon("alert", "more-alert")); });
          const box = P.el("div", "live-problem");
          more.querySelector("summary").after(box);
          box.appendChild(P.el("p", "", p.text));
          const alts = { dest: to, exclude: w.id, switch: "active" };
          box.appendChild(P.link("today.html", TD.search_alts, alts)).className = "button button-small button-secondary";
          if (l.mode === "bus" && p.state === "cancelled" && l.dep && P.laterRun(l)) {
            if (!self.ask) self.ask = self.appendChild(document.createElement("confirm-choice"));
            box.appendChild(P.takeNextButton(w, n, "active", DATA.clock.iso, self.ask));
          }
        });
      }
      flag();
      document.addEventListener("trip-problem", flag);
      // "Report a problem", last in More details of every leg but those on foot (made for a leg with none): what was
      // reported is kept with the trip under way and said above the button (Marco, 2026-12-19).
      if (customElements.get("leg-report")) {
        const ask = this.appendChild(document.createElement("leg-report")), RT = P.T.report;
        w.legs.forEach(function (l, n) {
          if (l.mode === "walk") return;
          let more = cards[n].querySelector(".live-more");
          if (!more) {
            more = cards[n].appendChild(P.el("details", "live-more"));
            const s = more.appendChild(P.el("summary", "", TD.more_details));
            more.addEventListener("toggle", function () { s.textContent = more.open ? TD.less_details : TD.more_details; });
          }
          const box = more.appendChild(P.el("div", "live-report"));
          const said = box.appendChild(P.el("p", "meta"));
          said.setAttribute("role", "status");
          const show = function () {
            const r = ((P.activeTrip() || {}).reports || {})[n];
            said.textContent = r ? P.fill(RT.done[r.kind], { time: duration(r.minutes || 0) }) : "";
          };
          show();
          const b = box.appendChild(P.el("button", "button button-small button-secondary", RT.cta));
          b.type = "button";
          b.setAttribute("aria-haspopup", "dialog");
          b.addEventListener("click", function () {
            ask.ask({ leg: name(l), own: l.mode === "scooter" || l.mode === "bike" || (l.mode === "car" && !l.operator),
              alts: { dest: to, exclude: w.id, switch: "active" },
              done: function (r) {
                const a = P.activeTrip();
                if (a) { a.reports = Object.assign({}, a.reports); a.reports[n] = r; P.setActive(a); }
                show();
              } });
          });
        });
      }
      // The test, after the switch (Marco, 2026-12-14): 3 seconds later the dot moves by itself along the way, leg by
      // leg, the card in sight following it, then "You have arrived" and "End trip". No real position then.
      const act = P.activeTrip();
      if (P.drill && act && act.simulate && act.way === w.id) {
        const frames = [];
        w.legs.forEach(function (l, n) {
          const pts = line(n), step = Math.max(1, Math.floor(pts.length / 8)); // about 8 moves a leg
          for (let k = 0; k < pts.length; k += step) frames.push({ n: n, lon: pts[k][0], lat: pts[k][1] });
        });
        const end = w.route[w.route.length - 1];
        frames.push({ n: w.legs.length - 1, lon: end.lon, lat: end.lat });
        let f = 0;
        setTimeout(function tick() {
          if (f >= frames.length) { arrive(); return; }
          const fr = frames[f++];
          if (fr.n !== at) { setAt(fr.n); go(fr.n); }
          self.dispatchEvent(new CustomEvent("live-at", { bubbles: true, detail: { lat: fr.lat, lon: fr.lon, real: true } }));
          setTimeout(tick, 450);
        }, 3000);
        return;
      }
      // The real position, where the browser already grants it (never asked here): the legs follow it in their order, the
      // card in sight with them, the stops passed go grey; at the end of the last leg, arrived (Marco, 2026-12-14).
      if (P.scenario.setup || !navigator.geolocation || !navigator.permissions) return;
      navigator.permissions.query({ name: "geolocation" }).then(function (perm) {
        if (perm.state !== "granted") return;
        const watch = navigator.geolocation.watchPosition(function (pos) {
          const here = { lat: pos.coords.latitude, lon: pos.coords.longitude };
          self.dispatchEvent(new CustomEvent("live-at", { bubbles: true, detail: { lat: here.lat, lon: here.lon, real: true } }));
          const end = w.route[w.route.length - 1];
          if (at === cards.length - 1 && metres(here, end) < 50) { navigator.geolocation.clearWatch(watch); arrive(); return; }
          const best = nextLeg(at, cards.length, function (n) { return far(here, line(n)); });
          if (best !== at) { setAt(best); go(best); }
          const l = cards[best].leg, list = cards[best].stopsList;
          if (list && l.stops) { // the stops before the nearest one are passed
            const all = [l.from_at].concat(l.stops, [l.to_at]);
            let k = 0, kd = Infinity;
            all.forEach(function (q, j) { if (q) { const d = metres(here, q); if (d < kd) { kd = d; k = j; } } });
            Array.prototype.forEach.call(list.children, function (li, j) { li.classList.toggle("stop-passed", j < k); });
          }
        }, function () {}, { enableHighAccuracy: true, maximumAge: 10000 });
      }, function () {});
    }
  }

  customElements.define("trip-live", TripLive);
})();
