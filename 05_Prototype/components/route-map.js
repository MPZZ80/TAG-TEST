/*
 * Component: <route-map>
 * Defined in: SPEC-02 (Architecture)
 * Used by: SPEC-02, on the page of an alternative; SPEC-09, under the floating card of Way detail (rule 6)
 * Reads: the route of one alternative, `DATA.runs[run].alternatives[].route` (approximate points), or a route set
 *   on `.route` before the element is added (a way of `DATA.ways`)
 * Reacts to: none
 */
(function () {
  const P = Proto, NS = "http://www.w3.org/2000/svg";

  function svg(tag, attrs) {
    const n = document.createElementNS(NS, tag);
    Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }

  // <route-map run="ID" alt="ID">: a sketch of the route, one line per means of transport, from approximate points.
  // shortcut: drawn from mock coordinates, not a real map; a map service is a technology choice still open (OQ-36).
  class RouteMap extends HTMLElement {
    connectedCallback() {
      const r = DATA.runs[this.getAttribute("run")];
      const alt = r && r.alternatives.find(function (a) { return a.id === this.getAttribute("alt"); }, this);
      const pts = this.route || (alt && alt.route), W = 320, pad = 28;
      if (!pts) return;
      const lons = pts.map(function (p) { return p.lon; }), lats = pts.map(function (p) { return p.lat; });
      const minX = Math.min.apply(null, lons), maxX = Math.max.apply(null, lons);
      const minY = Math.min.apply(null, lats), maxY = Math.max.apply(null, lats);
      const s = Math.min((W - 2 * pad) / ((maxX - minX) || 1), (320 - 2 * pad) / (((maxY - minY) || 0.01) * 1.4)); // latitude 1.4 times longitude
      // shortcut: the margin and background follow the same rules as <leg-map>; merge the two if a third map appears.
      const H = Math.max(190, Math.round((maxY - minY) * s * 1.4 + 2 * pad)); // the height follows the shape of the route
      const cLon = (minX + maxX) / 2;
      function x(p) { return W / 2 + (p.lon - cLon) * s; }
      const cLat = (minY + maxY) / 2; // centred, as in <leg-map>
      function y(p) { return H / 2 - (p.lat - cLat) * s * 1.4; }
      const box = svg("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": P.T.alternative.map, class: "route-map" });
      if (window.MapBase) MapBase.draw(box, x, y, W, H, maxX - minX, pts); // the grey background: towns, water, roads, rail
      for (let i = 0; i < pts.length - 1; i++) {
        box.appendChild(svg("line", { x1: x(pts[i]), y1: y(pts[i]), x2: x(pts[i + 1]), y2: y(pts[i + 1]), class: "seg seg-" + pts[i].mode }));
      }
      // Labels never overlap and are left out when every place is taken; the start and the end are placed first.
      // The stops are taken first, so that no label covers a dot; each label tries above, below, then beside its point.
      const boxes = pts.map(function (p) { return [x(p) - 6, x(p) + 6, y(p) - 6, y(p) + 6]; });
      pts.forEach(function (p, i) {
        box.appendChild(svg("circle", { cx: x(p), cy: y(p), r: i === 0 || i === pts.length - 1 ? 4 : 3, class: "stop" }));
      });
      [0, pts.length - 1].concat(pts.map(function (p, i) { return i; }).slice(1, -1)).forEach(function (i) {
        // Width estimated at 7.5 units a letter for 13-unit labels; kept inside the map so that no name is cut.
        const p = pts[i], w = p.name.length * 7.5, px = x(p), py = y(p);
        const tries = [["middle", py - 10], ["middle", py + 21], ["start", py - 8], ["end", py - 8], ["start", py + 19], ["end", py + 19]];
        const pick = tries.map(function (c) {
          const x0 = c[0] === "middle" ? px - w / 2 : c[0] === "start" ? px + 6 : px - 6 - w;
          return { y: c[1], x0: Math.max(2, Math.min(W - 2 - w, x0)) };
        }).find(function (c) {
          return !boxes.some(function (q) { return c.x0 < q[1] && c.x0 + w > q[0] && c.y - 13 < q[3] && c.y + 3 > q[2]; });
        });
        if (!pick) return;
        const x0 = pick.x0, spot = pick.y;
        boxes.push([x0, x0 + w, spot - 13, spot + 3]);
        const label = svg("text", { x: x0, y: spot, class: "stop-label" });
        label.textContent = p.name;
        box.appendChild(label);
      });
      this.appendChild(box);
      const legend = P.el("p", "meta");
      const modes = [];
      pts.slice(0, -1).forEach(function (p) { if (modes.indexOf(p.mode) < 0) modes.push(p.mode); });
      modes.forEach(function (m) {
        const k = P.el("span", "key key-" + m, P.T.modes[m] || m);
        legend.appendChild(k);
        legend.appendChild(document.createTextNode(" "));
      });
      this.appendChild(legend);
      this.appendChild(P.el("p", "meta", P.T.alternative.map_note));
    }
  }

  customElements.define("route-map", RouteMap);
})();
