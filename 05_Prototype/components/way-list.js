/*
 * Component: <way-list>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress), the ways found of SPEC-08 in the drawer of Today
 * Used by: SPEC-01, in <way-drawer>
 * Reads: `DATA.ways.search.ways`: outside the data scenarios, the real ways of the last search for From and To
 *   (`Proto.results`, Marco, 2026-12-14), else the ways of the mock data; the means kept in `.means`
 *   {long[], short[]}, those of the Options of the drawer (none: every way); the destination in the attribute `to`;
 *   holds <way-chain>
 * Holds: every way that fits the means kept, in one list (no tabs, Marco, 2026-12-13), the best for the commuter first:
 *   a card with the time it takes and its price, its times and its chain of means (no walks: they are in the timeline); under them its own timeline, each leg
 *   and wait with its name and minutes always written and the time it starts above it, the arrival at the right end;
 *   the timeline scrolls sideways and stops at its end; under it, when it runs past the card, a small "Swipe to explore
 *   the timeline" (Marco, 2026-12-14), gone once it is moved
 *   With the attribute `way` (an id), that way alone, its card not a link: the top of its detail (<way-drawer> with `way`)
 *   In the search of alternatives (?exclude=), when no way fits the means: "No other way with the means ticked in Options.
 *   Do you want to see every way, by every means?" and "Show all ways", which shows every way, by every means, for this search only (Marco, 2026-12-16)
 * Reacts to: a card, which opens the way divided into legs (way.html?way=&dest=); sends "way-choose" with the first way
 *   (none: null) once drawn, for the map
 */
(function () {
  const P = Proto, W = P.T.ways, TD = P.T.today;
  const SCALE = 0.3125; // rem per minute: 5px a minute at 100% text, a leg never narrower than its words

  function min(t) { const p = t.split(":"); return Number(p[0]) * 60 + Number(p[1]); }
  function hhmm(v) { return String(Math.floor(v / 60) % 24).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"); }
  function duration(m) {
    const h = Math.floor(m / 60);
    return h ? P.fill(P.T.run.alt_duration, { h: h, m: m % 60 }) : P.fill(P.T.run.alt_duration_min, { m: m });
  }
  // The name of a leg without its kilometres or run number: "Car", "High-speed", "M2", "Tram 5" (Marco, 2026-12-13).
  function name(l) { return l.mode === "walk" ? TD.walk : l.text.replace(/\s+[\d.]+\s*km$/, "").replace(/\s+\d{3,}$/, ""); }
  // Whether a way fits the means ticked: its longest ride by a means ticked for long distances, the others by any means
  // ticked (as <way-results>, SPEC-01 Preferences). Walking always fits. Everything is ticked to start (Marco, 2026-12-13).
  // The legs to and from the main ride may also be by local public transport, ticked or not (Marco, 2026-12-16: the app
  // is built on public transport, the car is a workaround; test finding #1: no local bus ticked, the car the only way).
  const FEEDER = ["bus", "tram", "underground"];
  function fits(w, m) {
    const rides = w.legs.filter(function (l) { return l.mode !== "walk"; });
    let k = 0;
    rides.forEach(function (l, i) { if ((l.minutes || 0) > (rides[k].minutes || 0)) k = i; });
    // Inside a city the longest ride is a short-distance means (an underground, a tram): ticked among those, it fits.
    const city = !w.modes.some(function (id) { return P.options.long.indexOf(id) !== -1; });
    return w.modes.every(function (id, i) {
      if (i === k && !city) return m.long.indexOf(id) !== -1;
      return m.short.indexOf(id) !== -1 || m.long.indexOf(id) !== -1 || (i !== k && FEEDER.indexOf(id) !== -1);
    });
  }

  class WayList extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const self = this, means = this.means || { long: P.options.long, short: P.options.short }, only = this.getAttribute("way");
      // The best first: not sold out, not the car the whole way, the shortest; then the others by length; sold out last.
      const found = P.realSearch() ? P.results() : null; // the real ways of the last search, outside the data scenarios
      const exclude = P.params.get("exclude"); // the way being replaced, in the search of alternatives (Marco, 2026-12-14)
      // Nor any way that rides the leg cancelled on it: the same run, or the same service at the same time (Marco,
      // 2026-12-14: bus 56 cancelled, then offered again among the alternatives); a car leg, with no run and no time, is a
      // road closed: no way on that road, at any time (Marco, 2026-12-16, test finding #2: the same car came back).
      const was = exclude && DATA.ways.search.ways.find(function (w) { return w.id === exclude; });
      const gone = was ? was.legs.filter(function (l, i) { const p = P.legProblem(l, i, was.legs); return p && p.state === "cancelled"; }) : [];
      function rides(w) {
        return w.legs.some(function (l) { return gone.some(function (g) { return (g.run && l.run === g.run) || (l.mode === g.mode && l.text === g.text && (g.dep ? l.dep === g.dep : !g.run)); }); });
      }
      const ways = DATA.ways.search.ways.filter(function (w) { return only ? w.id === only : w.id !== exclude && !rides(w) && (found ? found.indexOf(w.id) !== -1 : !w.real && !w.night) && (self.all || fits(w, means)); }).sort(function (a, b) {
        if (!!a.sold_out !== !!b.sold_out) return a.sold_out ? 1 : -1;
        const ca = a.modes.join() === "car", cb = b.modes.join() === "car";
        if (ca !== cb) return ca ? 1 : -1;
        return a.minutes - b.minutes;
      });
      // The search of alternatives with nothing that fits the means ticked: say so and offer every way, by every means, for
      // this search only (Marco, 2026-12-16: "chiedi se vuole ampliare a tutte le alternative e cancellare i filtri").
      if (!ways.length && exclude && !this.all) {
        this.appendChild(P.el("p", "muted", TD.no_ways_alt));
        const all = this.appendChild(P.el("button", "button button-primary", TD.all_ways));
        all.type = "button";
        all.addEventListener("click", function () {
          self.all = true;
          self.replaceChildren();
          self.connectedCallback();
          // The focus to the first way, or to the line that says there is none, not lost with the button.
          const first = self.querySelector("a") || self.querySelector("p");
          if (first) { if (first.tagName === "P") first.tabIndex = -1; first.focus(); }
        });
        this.dispatchEvent(new CustomEvent("way-choose", { bubbles: true, detail: { way: null } }));
        return;
      }
      if (!ways.length) this.appendChild(P.el("p", "muted", TD.no_ways));
      const list = this.appendChild(P.el("ul", "way-rows"));
      ways.forEach(function (w, n) {
        const said = P.fill(W.row, { dep: w.dep, arr: w.arr_door, minutes: duration(w.minutes), fare: P.test ? "" : w.fare || W.fare_unknown }).replace(/ · $/, "");
        // With `way`, the one way at the top of its detail: the same card, not a link, read as it is written.
        const row = list.appendChild(P.el("li")).appendChild(only ? P.el("div") : P.link("way.html", "", P.withSwitch({ way: w.id, dest: self.getAttribute("to") || "" })));
        row.classList.add("way-row");
        if (!only) row.setAttribute("aria-label", w.label + ", " + said + (n === 0 && !w.sold_out ? ", " + W.best : ""));
        const h = Math.floor(w.minutes / 60), m = w.minutes % 60;
        const big = row.appendChild(P.el("p", "way-time"));
        if (h) big.appendChild(P.el("span", "way-h", P.fill(W.dur_h, { h: h })));
        big.appendChild(P.el("span", h ? "way-m" : "way-h", P.fill(W.dur_m, { m: m })));
        if (!P.test) big.appendChild(P.el("span", "way-fare", w.fare || W.fare_unknown)); // no prices in the test (Marco, 2026-12-14)
        const main = row.appendChild(P.el("div", "way-main"));
        const line = main.appendChild(P.el("p", "way-line", P.fill(W.row_times, { dep: w.dep, arr: w.arr_door })));
        if (n === 0 && !w.sold_out && !only) line.appendChild(P.el("span", "badge badge-active", W.best));
        if (w.sold_out) line.appendChild(P.el("span", "badge", W.sold_out));
        const chain = document.createElement("way-chain");
        // Only the means beside the times; the walks stay in the timeline below (Marco, 2026-12-14).
        chain.legs = w.legs.filter(function (l) { return l.mode !== "walk"; });
        main.appendChild(chain);
        // The timeline of this way alone: from its departure to its arrival, nothing before or after.
        const lane = row.appendChild(P.el("div", "way-lane tl-lane"));
        lane.setAttribute("aria-hidden", "true");
        lane.tabIndex = -1;
        const track = lane.appendChild(P.el("div", "tl-track"));
        let t = min(w.dep);
        function part(cls, text, minutes, last) {
          const col = track.appendChild(P.el("div", "tl-part"));
          col.style.width = (minutes * SCALE) + "rem";
          const times = col.appendChild(P.el("p", "tl-times"));
          times.appendChild(P.el("span", "", hhmm(t)));
          t += minutes;
          if (last) times.appendChild(P.el("span", "", w.arr_door)); // the arrival at the door, at the right end
          const bar = col.appendChild(P.el("span", "key " + cls));
          if (cls === "key-wait") bar.insertAdjacentHTML("afterbegin", P.icon("clock-time-four", "wait-icon"));
          bar.appendChild(document.createTextNode(text));
        }
        w.legs.forEach(function (l, i) {
          if (l.wait_before) part("key-wait", duration(l.wait_before), l.wait_before);
          part("key-" + l.mode, name(l) + " " + duration(l.minutes || 0), l.minutes || 0, i === w.legs.length - 1);
        });
        // A small line that invites to explore the timeline (Marco, 2026-12-14), when it runs past the card; gone once
        // it is moved. Hidden from screen readers, as the timeline is: the legs are read in the chain and the detail.
        const hint = row.appendChild(P.el("p", "tl-hint", W.timeline_hint));
        hint.setAttribute("aria-hidden", "true");
        hint.insertAdjacentHTML("beforeend", P.icon("chevron-right"));
        hint.hidden = true;
        requestAnimationFrame(function () { hint.hidden = lane.scrollWidth <= lane.clientWidth + 2; });
        lane.addEventListener("scroll", function () { hint.hidden = true; }, { once: true, passive: true });
      });
      this.dispatchEvent(new CustomEvent("way-choose", { bubbles: true, detail: { way: ways[0] || null } }));
    }
  }

  customElements.define("way-list", WayList);
})();
