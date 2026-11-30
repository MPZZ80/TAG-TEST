/*
 * Component: <way-facts>
 * Defined in: SPEC-08 (Architecture)
 * Used by: SPEC-08, on the Way detail page (way.html), for a way found: what the compact row of the Results page leaves out
 * Reads: one way of `DATA.ways.search.ways[]`, set with .way; `DATA.ways.search` for the doors and the way back;
 *   for a way the commuter drives, its road and tolls (SPEC-15)
 * Reacts to: none
 */
(function () {
  const P = Proto, W = P.T.ways;

  // <way-facts>: departure, arrival at the door, time, full price, who runs it, how full, the way back, the source.
  class WayFacts extends HTMLElement {
    connectedCallback() {
      const w = this.way, q = DATA.ways.search;
      if (!w) return;
      this.className = "card";
      const h = Math.floor(w.minutes / 60), m = w.minutes % 60;
      this.appendChild(P.el("p", "", P.fill(W.times, { dep: w.dep, arr: w.arr_door,
        minutes: h ? P.fill(P.T.run.alt_duration, { h: h, m: m }) : P.fill(P.T.run.alt_duration_min, { m: m }) })));
      this.appendChild(P.el("p", "", w.price ? P.fill(W.price, w) : W.price_unknown)); // unknown is said so (rule 5)
      // The road a driven way takes and the tolls or stickers it needs, by the price (SPEC-15 rule 3).
      if (w.tolls !== undefined) this.appendChild(P.el("p", "way-toll", P.fill(W.road, { road: w.road }) + " · " + (w.tolls === null ? W.toll_unknown
        : w.tolls.length ? w.tolls.map(function (t) { return P.fill(W.toll, t); }).join("; ") : W.no_toll)));
      if (w.searched) this.appendChild(P.el("p", "meta", P.fill(W.searched, w.searched)));
      this.appendChild(P.el("p", "meta", P.fill(W.operators, w)));
      this.appendChild(P.el("p", "meta", w.fullness ? P.fill(W.fullness, w) : W.fullness_unknown));
      const back = { door: P.doorName(q.from), after: q.back_after, time: w.back_home };
      this.appendChild(P.el("p", "meta", w.back_home ? P.fill(W.back_home, back) : P.fill(W.back_unknown, back))); // rule 4
      this.appendChild(P.el("p", "meta", P.fill(W.source, w)));
    }
  }

  customElements.define("way-facts", WayFacts);
})();
