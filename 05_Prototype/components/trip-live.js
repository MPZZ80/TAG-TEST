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
 * Reacts to: swiping, or a dot, which shows its leg; "More details". Sends "live-at" with the
 *   point where the commuter is (the start of their leg, or the door), for the blue dot of the map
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

  class TripLive extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const self = this, to = this.getAttribute("to") || "";
      const w = DATA.ways.search.ways.find(function (x) { return x.id === self.getAttribute("way"); });
      if (!w) return;
      // The stops between legs, as in <way-legs>: the points between two changes of means are passed through.
      const stops = [];
      w.route.forEach(function (p, i) { if (i === 0 || p.mode !== w.route[i - 1].mode || i === w.route.length - 1) stops.push(p); });
      const at = P.at === "after" ? w.legs.length : P.at === "before" ? 0 : Math.min(w.legs.length - 1, parseInt(P.at.split("-")[1], 10) - 1);
      this.setAttribute("role", "region");
      this.setAttribute("aria-roledescription", TD.carousel);
      this.setAttribute("aria-label", P.fill(TD.live_label, { to: to }));

      // After the last leg: arrived, as a map app says it, and nothing else.
      if (at >= w.legs.length) {
        const card = this.appendChild(P.el("div", "live-card live-arrived"));
        card.insertAdjacentHTML("afterbegin", P.icon("map-marker", "wl-pin"));
        card.appendChild(P.el("h2", "", TD.arrived));
        card.appendChild(P.el("p", "meta", P.fill(TD.door, { door: to.split(",")[0] || stops[stops.length - 1].name, time: w.arr_door })));
        const done = card.appendChild(P.link("today.html", TD.end_trip));
        done.classList.add("button");
        this.dispatchEvent(new CustomEvent("live-at", { bubbles: true, detail: stops[stops.length - 1] }));
        return;
      }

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
        card.setAttribute("role", "group");
        card.setAttribute("aria-roledescription", TD.slide);
        card.setAttribute("aria-label", P.fill(TD.leg_of, { n: n + 1, total: w.legs.length }));
        const head = card.appendChild(P.el("div", "wl-head"));
        head.appendChild(P.el("span", "live-count", P.fill(TD.leg_of, { n: n + 1, total: w.legs.length })));
        head.appendChild(P.el("span", "badge badge-" + state, R.leg_states[state]));
        const chain = document.createElement("way-chain");
        chain.legs = [l];
        card.appendChild(chain);
        card.appendChild(P.el("p", "wl-name", name(l)));
        card.appendChild(P.el("p", "meta", P.fill(R.leg_route, { from: from.name, to: dest.name })));
        card.appendChild(P.el("p", "", P.fill(TD.leg_times, { dep: hhmm(dep), arr: hhmm(arr), n: duration(l.minutes || 0) })));
        // More details: the run's times and platform, its stops with planned and expected times (SPEC-14).
        const more = card.appendChild(P.el("details", "live-more"));
        more.appendChild(P.el("summary", "", TD.more_details));
        const s = l.run && DATA.runs[l.run] ? P.runState(l.run) : null;
        if (s) {
          more.appendChild(P.el("p", "", P.fill(TD.run_times, { from: s.run.from, dep: s.exp_dep || s.run.dep, to: s.run.to, arr: s.exp_arr || s.run.arr })));
          if (s.platform || s.run.platform_dep) more.appendChild(P.el("p", "meta", P.fill(TD.platform, { platform: s.platform || s.run.platform_dep })));
          const stopsOf = document.createElement("stop-track");
          stopsOf.leg = { run: l.run, from: from.name, to: dest.name };
          more.appendChild(stopsOf);
        } else more.appendChild(P.el("p", "meta", TD.no_stops));
        return card;
      });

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
      function mark() {
        const i = Math.max(0, Math.min(cards.length - 1, Math.round(track.scrollLeft / (cards[0].offsetWidth + 8))));
        dots.forEach(function (d, k) { if (k === i) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
      }
      track.addEventListener("scroll", mark, { passive: true });
      requestAnimationFrame(function () { track.scrollLeft = cards[at].offsetLeft - track.offsetLeft; mark(); });
      this.dispatchEvent(new CustomEvent("live-at", { bubbles: true, detail: stops[Math.min(at, stops.length - 1)] }));
    }
  }

  customElements.define("trip-live", TripLive);
})();
