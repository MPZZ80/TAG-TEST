/*
 * Component: <home-map>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress)
 * Used by: SPEC-01, Today (PG-01) with no trip in progress, under <dest-search>, <trip-ends> and <way-drawer>
 * Reads: `DATA.map` (the tile layers, the tint, their credit, the zoom, the commuter's position); `DATA.ways.lines`, the shapes of the long legs, when loaded
 * Reacts to: dragging, which moves the map; pinching, the wheel and a double click, which zoom; the arrow keys, + and -
 *   when the map has the focus; "Back to your position", the round button at the bottom right, which centres it again on
 *   the blue dot. The map fills the page from the top of the phone to the tab bar, as a map app.
 * Methods: `.route(points)` draws a way on the map, a line per means between its points ({lat, lon, mode, line}), following
 *   the shape of its railway or road (`DATA.ways.lines`) where the point names one, a pin at its
 *   end, and fits it in the part of the map left free (`.free = {top, bottom}`, in pixels); `.route(null)` takes it away
 *   and centres the map on the commuter again; `.place(lat, lon)` moves the blue dot (the trip under way, SPEC-01).
 */
(function () {
  const P = Proto, TD = P.T.today, TILE = 256;

  // Where a place falls on the map of a zoom, in pixels (the Web Mercator of map tiles).
  function px(lat, lon, z) {
    const n = TILE * Math.pow(2, z), s = Math.sin(lat * Math.PI / 180);
    return { x: (lon + 180) / 360 * n, y: (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n };
  }

  // <home-map>: the map around the commuter, a blue dot where they are (Marco, 2026-12-13: "la mappa come su Google Maps").
  class HomeMap extends HTMLElement {
    connectedCallback() {
      if (this.view) return;
      const M = DATA.map;
      const view = this.view = this.appendChild(P.el("div", "map-view"));
      view.tabIndex = 0; // moved with the keys too (WCAG 2.1.1)
      view.setAttribute("role", "region");
      view.setAttribute("aria-roledescription", "map");
      view.setAttribute("aria-label", TD.map_label);
      const layer = view.appendChild(P.el("div", "map-tiles"));
      const urls = [].concat(M.tiles); // one layer or several, drawn in order (the ground, then the names)
      if (M.tint) view.appendChild(P.el("div", "map-tint")).style.background = M.tint;
      const NS = "http://www.w3.org/2000/svg";
      const lines = view.appendChild(document.createElementNS(NS, "svg"));
      lines.setAttribute("class", "map-route");
      lines.setAttribute("aria-hidden", "true");
      const end = view.appendChild(P.el("span", "map-pin"));
      end.hidden = true;
      end.insertAdjacentHTML("afterbegin", P.icon("map-marker"));
      const dot = view.appendChild(P.el("span", "map-here"));
      dot.setAttribute("role", "img");
      dot.setAttribute("aria-label", TD.here);
      this.appendChild(P.el("p", "map-credit", M.credit));
      const recenter = this.appendChild(P.el("button", "map-recenter"));
      recenter.type = "button";
      recenter.setAttribute("aria-label", TD.recenter);
      recenter.insertAdjacentHTML("afterbegin", P.icon("crosshairs-gps"));

      // Where the commuter is: the real position of the tester when allowed (this visit only), else the dataset's; or
      // where the trip under way puts them (`.place`).
      const real = !P.scenario.setup && P.profile.position;
      let here = (real && P.realHere()) || M.here;
      let z = M.zoom, c = px(here.lat, here.lon, z); // the zoom, and the middle of the view in pixels
      const tiles = {}, self = this;
      let way = null, parts = []; // the stops of the way drawn, if any, and its parts between them, each [lat, lon] in order
      // From one stop to the next: along the shape of its railway or road when the data has one (`line`), straight otherwise.
      function shape(points) {
        return points.slice(0, -1).map(function (p, i) {
          const q = points[i + 1], line = p.line && DATA.ways && DATA.ways.lines && DATA.ways.lines[p.line];
          let mid = p.arc ? p.arc.slice() : []; // an arc given point by point (Proto.realRoute)
          if (line) {
            const near = function (t) { let k = 0, d = Infinity; line.forEach(function (l, j) { const e = Math.pow(l[0] - t.lat, 2) + Math.pow(l[1] - t.lon, 2); if (e < d) { d = e; k = j; } }); return k; };
            const a = near(p), b = near(q);
            mid = a <= b ? line.slice(a + 1, b) : line.slice(b + 1, a).reverse();
          }
          return { mode: p.mode, pts: [[p.lat, p.lon]].concat(mid, [[q.lat, q.lon]]) };
        });
      }
      function draw() {
        const W = view.clientWidth, H = view.clientHeight, n = Math.pow(2, z);
        if (!W) return;
        const x0 = c.x - W / 2, y0 = c.y - H / 2, keep = {};
        for (let tx = Math.floor(x0 / TILE); tx <= Math.floor((x0 + W) / TILE); tx++) {
          for (let ty = Math.max(0, Math.floor(y0 / TILE)); ty <= Math.min(n - 1, Math.floor((y0 + H) / TILE)); ty++) {
            const key = z + "/" + tx + "/" + ty;
            let imgs = tiles[key];
            if (!imgs) {
              imgs = tiles[key] = urls.map(function (u) {
                const img = layer.appendChild(P.el("img"));
                img.alt = ""; img.draggable = false;
                img.src = u.replace("{z}", z).replace("{x}", ((tx % n) + n) % n).replace("{y}", ty);
                return img;
              });
            }
            imgs.forEach(function (img) { img.style.transform = "translate(" + Math.round(tx * TILE - x0) + "px," + Math.round(ty * TILE - y0) + "px)"; });
            keep[key] = true;
          }
        }
        Object.keys(tiles).forEach(function (k) { if (!keep[k]) { tiles[k].forEach(function (i) { i.remove(); }); delete tiles[k]; } });
        const h = px(here.lat, here.lon, z);
        dot.style.transform = "translate(" + Math.round(h.x - x0) + "px," + Math.round(h.y - y0) + "px)";
        // The way: a white casing under each line, as in a map app, so that it reads on any colour of the map.
        lines.textContent = "";
        end.hidden = !way;
        if (!way) return;
        const at = way.map(function (p) { const q = px(p.lat, p.lon, z); return [Math.round(q.x - x0), Math.round(q.y - y0)]; });
        ["map-casing", "seg"].forEach(function (cls) {
          parts.forEach(function (part) {
            const l = lines.appendChild(document.createElementNS(NS, "polyline"));
            l.setAttribute("points", part.pts.map(function (p) { const q = px(p[0], p[1], z); return Math.round(q.x - x0) + "," + Math.round(q.y - y0); }).join(" "));
            l.setAttribute("class", cls === "seg" ? "seg seg-" + (part.mode || "walk") : cls);
          });
        });
        at.forEach(function (q, i) {
          if (i === 0 || i === at.length - 1) return;
          const s = lines.appendChild(document.createElementNS(NS, "circle"));
          s.setAttribute("cx", q[0]); s.setAttribute("cy", q[1]); s.setAttribute("r", 4); s.setAttribute("class", "map-stop");
        });
        end.style.transform = "translate(" + at[at.length - 1][0] + "px," + at[at.length - 1][1] + "px)";
      }
      // The largest zoom at which the way fits in the free part of the map, centred in it.
      function fit() {
        const W = view.clientWidth, H = view.clientHeight, f = self.free || { top: 0, bottom: 0 };
        const room = { w: W - 48, h: H - f.top - f.bottom - 48 };
        if (!W || room.h <= 0) return;
        const all = [].concat.apply([], parts.map(function (part) { return part.pts; })).map(function (p) { return { lat: p[0], lon: p[1] }; });
        for (z = 17; z > 4; z--) {
          const a = all.map(function (p) { return px(p.lat, p.lon, z); });
          const xs = a.map(function (q) { return q.x; }), ys = a.map(function (q) { return q.y; });
          if (Math.max.apply(null, xs) - Math.min.apply(null, xs) <= room.w && Math.max.apply(null, ys) - Math.min.apply(null, ys) <= room.h) break;
        }
        const a = all.map(function (p) { return px(p.lat, p.lon, z); });
        const mx = (Math.min.apply(null, a.map(function (q) { return q.x; })) + Math.max.apply(null, a.map(function (q) { return q.x; }))) / 2;
        const my = (Math.min.apply(null, a.map(function (q) { return q.y; })) + Math.max.apply(null, a.map(function (q) { return q.y; }))) / 2;
        c = { x: mx, y: my - (f.top - f.bottom) / 2 }; // the middle of the free part, not of the whole map
        draw();
      }
      this.place = function (lat, lon) { here = { lat: lat, lon: lon }; draw(); };
      // Asked again on opening, so that the dot follows the tester; the map moves to it unless a way is drawn.
      if (real) P.locate(function (h) { here = h; if (!way) c = px(here.lat, here.lon, z); draw(); });
      this.route = function (points) {
        way = points && points.length > 1 ? points : null;
        parts = way ? shape(way) : [];
        if (way) fit(); else { z = M.zoom; c = px(here.lat, here.lon, z); draw(); }
      };
      // One step of zoom, the point under (fx, fy) staying where it is.
      function zoom(dz, fx, fy) {
        const nz = Math.max(4, Math.min(19, z + dz));
        if (nz === z) return;
        const W = view.clientWidth, H = view.clientHeight, k = Math.pow(2, nz - z);
        if (fx == null) { fx = W / 2; fy = H / 2; }
        c = { x: (c.x - W / 2 + fx) * k - fx + W / 2, y: (c.y - H / 2 + fy) * k - fy + H / 2 };
        z = nz;
        draw();
      }
      function at(e) { const r = view.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }

      // One finger or the mouse drags; two fingers pinch, one step of zoom each time they open or close by half.
      const down = {};
      let pinch = 1;
      view.addEventListener("pointerdown", function (e) { view.setPointerCapture(e.pointerId); down[e.pointerId] = { x: e.clientX, y: e.clientY }; });
      view.addEventListener("pointermove", function (e) {
        const p = down[e.pointerId], ids = Object.keys(down);
        if (!p) return;
        if (ids.length === 1) { c = { x: c.x - (e.clientX - p.x), y: c.y - (e.clientY - p.y) }; draw(); }
        else {
          const o = down[ids[0] === String(e.pointerId) ? ids[1] : ids[0]];
          pinch *= Math.hypot(e.clientX - o.x, e.clientY - o.y) / (Math.hypot(p.x - o.x, p.y - o.y) || 1);
          if (pinch > 1.5) { zoom(1); pinch = 1; } else if (pinch < 0.67) { zoom(-1); pinch = 1; }
        }
        p.x = e.clientX; p.y = e.clientY;
      });
      ["pointerup", "pointercancel"].forEach(function (t) { view.addEventListener(t, function (e) { delete down[e.pointerId]; pinch = 1; }); });
      let wheel = 0; // a trackpad sends many small steps: one zoom every 100 of them
      view.addEventListener("wheel", function (e) {
        e.preventDefault();
        wheel += e.deltaY;
        if (Math.abs(wheel) >= 100) { const p = at(e); zoom(wheel < 0 ? 1 : -1, p[0], p[1]); wheel = 0; }
      }, { passive: false });
      view.addEventListener("dblclick", function (e) { const p = at(e); zoom(1, p[0], p[1]); });
      view.addEventListener("keydown", function (e) {
        const step = { ArrowLeft: [-80, 0], ArrowRight: [80, 0], ArrowUp: [0, -80], ArrowDown: [0, 80] }[e.key];
        if (step) { e.preventDefault(); c = { x: c.x + step[0], y: c.y + step[1] }; draw(); }
        else if (e.key === "+" || e.key === "=") zoom(1);
        else if (e.key === "-") zoom(-1);
      });
      recenter.addEventListener("click", function () { c = px(here.lat, here.lon, z); draw(); });
      new ResizeObserver(draw).observe(view);
    }
  }

  customElements.define("home-map", HomeMap);
})();
