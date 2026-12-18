/*
 * Component: <home-map>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress)
 * Used by: SPEC-01, Today (PG-01) with no trip in progress, under <dest-search>, <trip-ends> and <way-drawer>; Way detail
 * Reads: `DATA.map` (the credit, the zoom, the commuter's position); `DATA.map_style`, the style of the map, and
 *   `DATA.map_glyphs`, its letters in the font of the app (Marco, 2026-12-13); `DATA.ways.lines`, the shapes of the long
 *   legs, when loaded. Drawn by MapLibre GL JS (assets/vendor/maplibre-gl/), a vector map, so that its labels are text in
 *   Schibsted Grotesk and not pictures
 * Reacts to: dragging, which moves the map; pinching, the wheel and a double click, which zoom; the arrow keys, + and -
 *   when the map has the focus; "Back to your position", the round button at the bottom right, which centres it again on
 *   the blue dot; "i", the small round button just above the one back to the position, which shows the credit of the map and its data (Marco,
 *   2026-12-13: hidden, not removed, since OpenStreetMap's licence asks for it). The map fills the page from the top of
 *   the phone to the tab bar, as a map app.
 * Methods: `.route(points)` draws a way on the map, a line per means between its points ({lat, lon, mode, line, road}),
 *   following the shape of its railway or road (`DATA.ways.lines`) where the point names one, a pin at its end, and fits
 *   it in the part of the map left free (`.free = {top, bottom}`, in pixels); `.route(null)` takes it away and centres
 *   the map on the commuter again; `.route([point])`, the destination alone, its pin; `.place(lat, lon)` moves the blue dot (the trip under way, SPEC-01);
 *   `.fit([[lon, lat], …])` zooms on those points in the free part, the way kept as drawn (the leg in sight of a trip under way, Marco, 2026-12-14).
 */
(function () {
  const P = Proto, TD = P.T.today;

  // The letters of the labels come from the page itself (data/map_glyphs.js), so that the map works opened from a file.
  let glyphs = false;
  function useGlyphs() {
    if (glyphs) return;
    glyphs = true;
    maplibregl.addProtocol("glyphs", function (params) {
      const m = params.url.match(/^glyphs:\/\/(.+)\/(\d+-\d+)\.pbf$/);
      const b64 = m && DATA.map_glyphs[decodeURIComponent(m[1])] && DATA.map_glyphs[decodeURIComponent(m[1])][m[2]];
      // A range the font does not cover (another script) is empty: those letters are not drawn.
      const bytes = b64 ? Uint8Array.from(atob(b64), function (c) { return c.charCodeAt(0); }) : new Uint8Array(0);
      return Promise.resolve({ data: bytes.buffer });
    });
  }
  const COLOUR = { train: "--colour-train", coach: "--colour-coach", bus: "--colour-coach", underground: "--colour-underground", car: "--colour-car", walk: "--colour-muted" };

  // <home-map>: the map around the commuter, a blue dot where they are (Marco, 2026-12-13: "la mappa come su Google Maps").
  class HomeMap extends HTMLElement {
    connectedCallback() {
      if (this.view) return;
      const M = DATA.map, self = this;
      const view = this.view = this.appendChild(P.el("div", "map-view"));
      useGlyphs();
      // Where the commuter is: the real position of the tester when allowed (this visit only), else the dataset's; or
      // where the trip under way puts them (`.place`).
      const real = !P.scenario.setup && (P.profile.position || P.realHere());
      let here = (!P.scenario.setup && P.realHere()) || M.here, way = null;
      const map = new maplibregl.Map({
        container: view, style: DATA.map_style, center: [here.lon, here.lat], zoom: M.zoom - 1, // MapLibre's tiles are 512px: one zoom less is the same scale
        attributionControl: false, pitchWithRotate: false, dragRotate: false, touchPitch: false, maxZoom: 19
      });
      map.touchZoomRotate.disableRotation();
      // The map follows its box, not only the window: the box ends where the tab bar starts, measured after the map is
      // drawn (--tab-h), and a strip of white page showed between them (Marco, 2026-12-18).
      if (window.ResizeObserver) new ResizeObserver(function () { map.resize(); }).observe(view);
      const canvas = map.getCanvas(); // moved with the keys too (WCAG 2.1.1), by MapLibre's keyboard handler
      canvas.setAttribute("role", "region");
      canvas.setAttribute("aria-roledescription", "map");
      canvas.setAttribute("aria-label", TD.map_label);

      function marker(cls, iconName, anchor) {
        const box = P.el("span", "map-marker-box"), m = box.appendChild(P.el("span", cls));
        if (iconName) m.insertAdjacentHTML("afterbegin", P.icon(iconName));
        return { el: m, mk: new maplibregl.Marker({ element: box, anchor: anchor || "center" }) };
      }
      const dot = marker("map-here");
      dot.el.setAttribute("role", "img");
      dot.el.setAttribute("aria-label", TD.here);
      dot.mk.setLngLat([here.lon, here.lat]);
      if (P.scenario.setup || P.realHere()) dot.mk.addTo(map); // no dot in Verona for a tester whose position is not known (Marco, 2026-12-14)
      const end = marker("map-pin", "map-marker");

      // The credit, behind a small button (Marco, 2026-12-13).
      const credit = this.appendChild(P.el("details", "map-credit"));
      const sum = credit.appendChild(P.el("summary", "", "i"));
      sum.setAttribute("aria-label", TD.map_credit);
      credit.appendChild(P.el("span", "", M.credit));
      const recenter = this.appendChild(P.el("button", "map-recenter"));
      recenter.type = "button";
      recenter.setAttribute("aria-label", TD.recenter);
      recenter.insertAdjacentHTML("afterbegin", P.icon("crosshairs-gps"));
      recenter.addEventListener("click", function () { map.easeTo({ center: [here.lon, here.lat] }); });

      // From one stop to the next: along the shape of its railway or road when the data has one (`line`), along the roads
      // found by OSRM (`road`, Proto.realRoute), straight otherwise. Each part as [lon, lat], as GeoJSON has it.
      function shape(points) {
        return points.slice(0, -1).map(function (p, i) {
          const q = points[i + 1], line = p.line && DATA.ways && DATA.ways.lines && DATA.ways.lines[p.line];
          if (p.road) { const r = roads[key(p, q)]; return { mode: p.mode, pts: r || null }; } // along the roads, once found
          let mid = p.path ? p.path.slice(1, -1) : []; // the shape of a real leg (Proto.findWays)
          if (line) {
            const near = function (t) { let k = 0, d = Infinity; line.forEach(function (l, j) { const e = Math.pow(l[0] - t.lat, 2) + Math.pow(l[1] - t.lon, 2); if (e < d) { d = e; k = j; } }); return k; };
            const a = near(p), b = near(q);
            mid = a <= b ? line.slice(a + 1, b) : line.slice(b + 1, a).reverse();
          }
          return { mode: p.mode || "walk", pts: [[p.lat, p.lon]].concat(mid, [[q.lat, q.lon]]).map(function (x) { return [x[1], x[0]]; }) };
        });
      }
      // The roads between two points, from OSRM's public router on OpenStreetMap (Marco, 2026-12-14), kept for the visit.
      // shortcut: OSRM's demo server, free with no key and for light use only; a real product would use its own router.
      const roads = (function () { try { return JSON.parse(sessionStorage.getItem("commute.roads")) || {}; } catch (e) { return {}; } })();
      function key(p, q) { return [p.lon, p.lat, q.lon, q.lat].map(function (v) { return v.toFixed(4); }).join(","); }
      function findRoads(points) {
        points.slice(0, -1).forEach(function (p, i) {
          const q = points[i + 1], k = key(p, q);
          if (!p.road || roads[k]) return;
          fetch("https://router.project-osrm.org/route/v1/driving/" + p.lon + "," + p.lat + ";" + q.lon + "," + q.lat + "?overview=full&geometries=geojson")
            .then(function (r) { return r.json(); })
            .then(function (j) {
              if (!j.routes || !j.routes[0]) return;
              roads[k] = j.routes[0].geometry.coordinates;
              try { sessionStorage.setItem("commute.roads", JSON.stringify(roads)); } catch (e) {}
              if (way === points) self.route(points); // drawn now that its road is known
            })
            .catch(function () {}); // offline: the pins alone
        });
      }
      const css = getComputedStyle(document.documentElement);
      let ready = false, pending = null;
      map.on("load", function () {
        map.addSource("way", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
        map.addSource("stops", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
        map.addLayer({ id: "way-casing", type: "line", source: "way", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#ffffff", "line-width": 8 } });
        Object.keys(COLOUR).forEach(function (mode) {
          map.addLayer({ id: "way-" + mode, type: "line", source: "way", filter: ["==", ["get", "mode"], mode], layout: { "line-cap": "round", "line-join": "round" },
            paint: { "line-color": css.getPropertyValue(COLOUR[mode]).trim() || "#6d6d72", "line-width": 4.5, "line-dasharray": mode === "walk" ? [0.5, 1.5] : [1, 0] } });
        });
        map.addLayer({ id: "way-stops", type: "circle", source: "stops", paint: { "circle-radius": 4, "circle-color": "#ffffff", "circle-stroke-color": "#1a1a1a", "circle-stroke-width": 2 } });
        ready = true;
        if (pending) { self.route(pending.p); }
        if (fitLater) { self.fit(fitLater); }
      });

      let fitLater = null;
      this.fit = function (pts) {
        if (!pts || !pts.length) return;
        if (!ready) { fitLater = pts; return; }
        fitLater = null;
        const b = new maplibregl.LngLatBounds();
        pts.forEach(function (x) { b.extend(x); });
        const f = self.free || { top: 0, bottom: 0 };
        map.fitBounds(b, { padding: { top: f.top + 24, bottom: f.bottom + 24, left: 32, right: 32 }, maxZoom: 17,
          duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 600 });
      };
      this.place = function (lat, lon) { here = { lat: lat, lon: lon }; dot.mk.setLngLat([lon, lat]).addTo(map); };
      // Asked again on opening, so that the dot follows the tester; the map moves to it unless a way is drawn.
      if (real) P.locate(function (h) { self.place(h.lat, h.lon); if (!way) map.jumpTo({ center: [h.lon, h.lat] }); });
      this.route = function (points) {
        way = points && points.length ? points : null; // one point: the destination alone, its pin
        if (!ready) { pending = { p: points }; return; }
        pending = null;
        const parts = way ? shape(way).filter(function (part) { return part.pts; }) : [];
        if (way) findRoads(way);
        map.getSource("way").setData({ type: "FeatureCollection", features: parts.map(function (part) { return { type: "Feature", properties: { mode: part.mode }, geometry: { type: "LineString", coordinates: part.pts } }; }) });
        map.getSource("stops").setData({ type: "FeatureCollection", features: (way || []).slice(1, -1).map(function (p) { return { type: "Feature", properties: {}, geometry: { type: "Point", coordinates: [p.lon, p.lat] } }; }) });
        if (!way) { end.mk.remove(); map.jumpTo({ center: [here.lon, here.lat], zoom: M.zoom - 1 }); return; }
        const last = way[way.length - 1];
        end.mk.setLngLat([last.lon, last.lat]).addTo(map);
        // The largest zoom at which the way fits in the free part of the map, centred in it.
        const b = new maplibregl.LngLatBounds();
        parts.forEach(function (part) { part.pts.forEach(function (x) { b.extend(x); }); });
        way.forEach(function (p) { b.extend([p.lon, p.lat]); }); // the ends too, while a road is being found
        const f = self.free || { top: 0, bottom: 0 };
        if (way.length === 1) { map.easeTo({ center: [last.lon, last.lat], zoom: 13, offset: [0, (f.top - f.bottom) / 2], duration: 0 }); return; } // offset, not padding, which the map would keep
        map.fitBounds(b, { padding: { top: f.top + 24, bottom: f.bottom + 24, left: 24, right: 24 }, maxZoom: 16, animate: false });
      };
    }
  }

  customElements.define("home-map", HomeMap);
})();
