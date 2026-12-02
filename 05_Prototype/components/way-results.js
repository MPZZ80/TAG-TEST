/*
 * Component: <way-results>
 * Defined in: SPEC-08 (Architecture)
 * Used by: SPEC-08, on the Results page; SPEC-01, in the trip step of the set-up (attribute `choose`)
 * Reads: `DATA.ways.search` (the ways), `DATA.modes` (the three groups, one tab each), `DATA.profile.preferences` once set up, `DATA.profile.own_rules.max_changes` once set up; the search in `.query`
 *   `{when, time, exclude[]}`, by default from the address (?when=&time=&exclude=) or the dataset; holds <way-chain> and <way-strip>;
 *   for a way the commuter drives, its road and tolls by the price (SPEC-15); every strip on one long time axis that scrolls sideways, all rows together (rule 10)
 * Reacts to: the tabs (public transport first; arrow keys move between them); tapping a way, which opens its detail (way.html); with `choose`, tapping selects it and sends "way-choose"
 *   with the way. Attribute `chosen`: the id of the way selected at the start
 */
(function () {
  const P = Proto, W = P.T.ways;
  const SCALE = 0.3125; // rem per minute on the time axis: 5px a minute at 100% text

  function min(t) { const p = t.split(":"); return Number(p[0]) * 60 + Number(p[1]); }
  function hhmm(v) { return String(Math.floor(v / 60)).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"); }
  // The tolls or stickers of a way driven by the commuter: listed, none, or unknown (SPEC-15 rule 3).
  function tollText(w) {
    if (w.tolls === null) return W.toll_unknown;
    return w.tolls.length ? w.tolls.map(function (t) { return P.fill(W.toll, t); }).join("; ") : W.no_toll;
  }
  // Whether a way matches the means the commuter prefers: its longest leg by a means preferred for long legs, the others
  // by means preferred for either (SPEC-01, Initial set-up, Preferences). Walking always fits.
  function matches(w) {
    const pr = P.profile.preferences; // the mock commuter's, or the ones registered
    if (!pr.long.length && !pr.short.length) return false;
    const rides = w.legs.filter(function (l) { return l.mode !== "walk"; });
    let k = 0;
    rides.forEach(function (l, i) { if ((l.minutes || 0) > (rides[k].minutes || 0)) k = i; });
    return w.modes.every(function (m, i) { return i === k ? pr.long.indexOf(m) !== -1 : pr.short.indexOf(m) !== -1 || pr.long.indexOf(m) !== -1; });
  }
  // The tab of a way: public transport or cars by the means of its main leg, the longest ride; bikes and scooters when
  // any leg is made by one, since they make only the short legs (SPEC-08 rule 9). A way can be in two tabs.
  function groupOf(m) { const g = DATA.modes.find(function (x) { return x.modes.some(function (y) { return y.id === m; }); }); return g ? g.id : null; }
  function mainMode(w) {
    const rides = w.legs.filter(function (l) { return l.mode !== "walk"; });
    let k = 0;
    rides.forEach(function (l, i) { if ((l.minutes || 0) > (rides[k].minutes || 0)) k = i; });
    return w.modes[k];
  }
  function inGroup(w, g) { return g === "bikes" ? w.modes.some(function (m) { return groupOf(m) === "bikes"; }) : groupOf(mainMode(w)) === g; }
  function changes(w) { return Math.max(0, w.modes.length - 1); }
  function duration(m) {
    const h = Math.floor(m / 60);
    return h ? P.fill(P.T.run.alt_duration, { h: h, m: m % 60 }) : P.fill(P.T.run.alt_duration_min, { m: m });
  }

  // Leave after: the earliest departure first, from that time on. Arrive by: the arrival closest to the time first,
  // those arriving in time before those arriving late; a sold-out way goes last (SPEC-08 rule 3).
  function order(ways, q) {
    const t = min(q.time);
    return ways.filter(function (w) { return q.when === "arrive_by" || min(w.dep) >= t; }).sort(function (a, b) {
      if (!!a.sold_out !== !!b.sold_out) return a.sold_out ? 1 : -1;
      if (q.when === "leave_after") return min(a.dep) - min(b.dep);
      const da = t - min(a.arr_door), db = t - min(b.arr_door);
      if ((da < 0) !== (db < 0)) return da < 0 ? 1 : -1;
      return Math.abs(da) - Math.abs(db);
    });
  }

  // The best for the commuter: not sold out, in time, within their maximum of changes once set up, then the shortest (rule 12).
  // The car the whole way is shown when cars are included, but is never the best (Marco, 2026-11-29).
  function best(ways, q) {
    const max = P.scenario.setup ? DATA.profile.own_rules.max_changes : null;
    const fit = ways.filter(function (w) {
      return !w.sold_out && w.modes.join() !== "car" && (q.when !== "arrive_by" || min(w.arr_door) <= min(q.time)) && (max == null || changes(w) <= max);
    });
    // Those matching the commuter's preferences first, then the shortest.
    return fit.sort(function (a, b) { return (matches(b) - matches(a)) || (a.minutes - b.minutes); })[0] || null;
  }

  // <way-results>: every way found, one row each: length and price, times, the chain of means, the strip; the best marked.
  class WayResults extends HTMLElement {
    connectedCallback() {
      const self = this, choose = this.hasAttribute("choose");
      const q = this.query || {
        when: P.params.get("when") || DATA.ways.search.when,
        time: P.params.get("time") || DATA.ways.search.time,
        exclude: (P.params.get("exclude") || "").split(",").filter(Boolean)
      };
      // A way is left out when it uses a means the commuter excluded (rule 11).
      const all = order(DATA.ways.search.ways, q);
      const found = all.filter(function (w) { return !w.modes.some(function (m) { return q.exclude.indexOf(m) !== -1; }); });
      const max = P.scenario.setup ? DATA.profile.own_rules.max_changes : null;

      // The ways in three tabs, the groups of means (public transport, cars, bikes and scooters), public transport first;
      // each tab with the time of its fastest way, as in Google Maps (Marco, 2026-11-30).
      const groups = DATA.modes.map(function (g) { return { id: g.id, name: g.name, ways: found.filter(function (w) { return inGroup(w, g.id); }) }; });
      const tabs = this.appendChild(P.el("div", "way-tabs"));
      tabs.setAttribute("role", "tablist");
      tabs.setAttribute("aria-label", W.tabs);
      const panel = this.appendChild(P.el("div", "way-panel"));
      panel.id = "way-panel-" + (choose ? "choose" : "list");
      panel.setAttribute("role", "tabpanel");
      const buttons = groups.map(function (g, i) {
        const b = tabs.appendChild(P.el("button", "way-tab"));
        b.type = "button";
        b.id = panel.id + "-tab-" + g.id;
        b.setAttribute("role", "tab");
        b.setAttribute("aria-controls", panel.id);
        b.appendChild(P.el("span", "way-tab-name", g.name));
        const open = g.ways.filter(function (w) { return !w.sold_out; }); // a sold-out way is not the time of its tab
        const fast = open.length ? Math.min.apply(null, open.map(function (w) { return w.minutes; })) : null;
        b.appendChild(P.el("span", "way-tab-time", fast == null ? "—" : duration(fast)));
        b.addEventListener("click", function () { show(i); });
        b.addEventListener("keydown", function (e) {
          const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
          if (k) { e.preventDefault(); const n = (i + k + groups.length) % groups.length; show(n); buttons[n].focus(); }
        });
        return b;
      });
      function show(i) {
        buttons.forEach(function (b, k) { b.setAttribute("aria-selected", String(k === i)); b.tabIndex = k === i ? 0 : -1; });
        panel.setAttribute("aria-labelledby", buttons[i].id);
        panel.textContent = "";
        render(groups[i].ways);
      }

      function render(ways) {
        const top = best(ways, q);
        // The best first, then those made by the means the commuter prefers (the short legs too), then the rest.
        // A sold-out way stays last (rule 8).
        const rest = ways.filter(function (w) { return w !== top; });
        ways = (top ? [top] : []).concat(rest.filter(function (w) { return !w.sold_out && matches(w); }),
          rest.filter(function (w) { return !w.sold_out && !matches(w); }), rest.filter(function (w) { return w.sold_out; }));
        if (!ways.length) { panel.appendChild(P.el("p", "muted", found.length ? W.none_tab : W.none)); return; }
        if (top) {
          const why = max == null ? W.best_why_none : q.when === "arrive_by" ? W.best_why : W.best_why_after;
          panel.appendChild(P.el("p", "meta", P.fill(why, { time: q.time, changes: changes(top), max: max }) + (matches(top) ? " " + W.best_prefs : "")));
        } else panel.appendChild(P.el("p", "notice", W.best_none));

        // One time axis for every row: from the earliest departure to the latest arrival at the door (rule 10).
        const t0 = Math.min.apply(null, ways.map(function (w) { return min(w.dep); }));
        const t1 = Math.max.apply(null, ways.map(function (w) { return min(w.arr_door); }));
        const span = (t1 - t0) || 1;
        // The axis is long, at a fixed scale, and scrolls sideways; every row's strip scrolls with it, as in Transit
        // (Marco, 2026-11-30). In rem, so it grows with the text.
        const rem = function (minutes) { return (minutes * SCALE) + "rem"; };
        const scrollers = [];
        function scroller(node) {
          scrollers.push(node);
          node.addEventListener("scroll", function () {
            scrollers.forEach(function (o) { if (o !== node && o.scrollLeft !== node.scrollLeft) o.scrollLeft = node.scrollLeft; });
          }, { passive: true });
          return node;
        }
        if (ways.length) {
          const axis = scroller(panel.appendChild(P.el("div", "way-axis")));
          axis.tabIndex = 0;
          axis.setAttribute("role", "region");
          axis.setAttribute("aria-label", W.axis);
          const ticks = axis.appendChild(P.el("div", "way-track"));
          ticks.style.width = rem(span);
          // A time every half hour, from the first after the earliest departure.
          for (let t = Math.ceil(t0 / 30) * 30; t <= t1; t += 30) {
            ticks.appendChild(P.el("span", "way-tick", hhmm(t))).style.left = rem(t - t0);
          }
        }
        const list = panel.appendChild(P.el("ul", "way-rows"));
        // The best first, then the order of the search.
        (top ? [top].concat(ways.filter(function (w) { return w !== top; })) : ways).forEach(function (w) {
          const li = list.appendChild(P.el("li"));
          const said = P.fill(W.row, { dep: w.dep, arr: w.arr_door, minutes: duration(w.minutes), fare: w.fare || W.fare_unknown });
          let row;
          if (choose) {
            row = li.appendChild(P.el("label", "way-row"));
            const radio = row.appendChild(P.el("input"));
            radio.type = "radio";
            radio.name = "way-choice";
            radio.disabled = !!w.sold_out;
            radio.checked = self.getAttribute("chosen") === w.id;
            radio.setAttribute("aria-label", W.choose + ": " + w.label + ", " + said);
            radio.addEventListener("change", function () { self.dispatchEvent(new CustomEvent("way-choose", { bubbles: true, detail: { way: w } })); });
          } else {
            row = li.appendChild(P.link("way.html", "", { way: w.id, from: P.params.get("from") || "", to: P.params.get("to") || "",
              when: q.when, time: q.time, exclude: q.exclude.join(",") }));
            row.classList.add("way-row");
            row.setAttribute("aria-label", w.label + ", " + said);
          }
          // Left: the time the way takes, large, and its price under it; right: the times, the chain of means with the
          // operators and lines, then the way on the shared time axis (Marco, 2026-11-30, from the results of Google Maps).
          const h = Math.floor(w.minutes / 60), m = w.minutes % 60;
          const big = row.appendChild(P.el("p", "way-time"));
          if (h) big.appendChild(P.el("span", "way-h", P.fill(W.dur_h, { h: h })));
          big.appendChild(P.el("span", h ? "way-m" : "way-h", P.fill(W.dur_m, { m: m })));
          big.appendChild(P.el("span", "way-fare", w.fare || W.fare_unknown));
          const main = row.appendChild(P.el("div", "way-main"));
          // The name of the row says the way, times and price; the badges, operators, lines and road are read after it (A11Y-37).
          main.id = "way-" + (choose ? "choose-" : "row-") + w.id;
          (choose ? row.querySelector("input") : row).setAttribute("aria-describedby", main.id);
          const line = main.appendChild(P.el("p", "way-line", P.fill(W.row_times, { dep: w.dep, arr: w.arr_door })));
          if (w === top) line.appendChild(P.el("span", "badge badge-active", W.best));
          if (w.sold_out) line.appendChild(P.el("span", "badge", W.sold_out));
          else if (q.when === "arrive_by" && min(w.arr_door) > min(q.time)) line.appendChild(P.el("span", "badge", P.fill(W.late, q)));
          const chain = document.createElement("way-chain");
          chain.legs = w.legs;
          main.appendChild(chain);
          // The strip across the whole row, on the long axis, a dotted lead-in up to its departure.
          const lane = scroller(row.appendChild(P.el("div", "way-lane")));
          lane.setAttribute("aria-hidden", "true");
          lane.tabIndex = -1; // a scroller is a tab stop by default; this one is hidden and moved by the axis (A11Y-39)
          const track = lane.appendChild(P.el("div", "way-track"));
          track.style.width = rem(span);
          track.style.setProperty("--lead", rem(min(w.dep) - t0));
          const strip = document.createElement("way-strip");
          strip.legs = w.legs;
          strip.style.marginLeft = rem(min(w.dep) - t0);
          strip.style.width = rem(w.minutes);
          track.appendChild(strip);
          // The road a driven way takes and its tolls or stickers, by the price (SPEC-15).
          // Under the strip, in the right column; read with the row too (A11Y-37).
          const notes = [];
          if (w.tolls !== undefined) notes.push(P.fill(W.road, { road: w.road }) + " · " + tollText(w));
          if (w.searched) notes.push(P.fill(W.searched, w.searched));
          notes.forEach(function (text, i) {
            const note = row.appendChild(P.el("p", "meta way-note", text));
            note.id = main.id + "-note" + i;
            const target = choose ? row.querySelector("input") : row;
            target.setAttribute("aria-describedby", target.getAttribute("aria-describedby") + " " + note.id);
          });
        });
      }
      show(0);
      const hidden = all.length - found.length;
      if (hidden) this.appendChild(P.el("p", "meta", P.fill(W.hidden, { n: hidden })));
    }
  }

  customElements.define("way-results", WayResults);
})();
