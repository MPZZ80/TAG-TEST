/*
 * Dataset: map
 * What it holds: the map of the start page (SPEC-01, Today with no trip in progress): where its tiles come from, its
 *   zoom, and where the commuter is, the blue dot in its middle.
 * Used by: <home-map> (today.html)
 * Fields: tiles (the addresses of the tile layers, drawn one over the other, with {z}, {x}, {y}), tint (the colour the
 *   map takes, as a CSS colour, for a map of one colour; "" leaves it grey), credit (the attribution the tiles require),
 *   zoom (14 to 18), here{lat, lon, place}, cities{name: {lat, lon}} (where a destination falls, by its city)
 * Source: Esri's Light Gray Canvas, a grey map with few icons, chosen by Marco for a minimal map "alla Google" without the
 *   colours of the OpenStreetMap style (2026-12-13); drawn from OpenStreetMap and other data (HERE, Garmin), free with
 *   the attribution, no key. They need a connection; a real product would use a map service under its own terms
 *   (OQ-36). `here` is mock: Piazza Bra, Verona, near the mock commuter's home.
 * Updated: 2026-12-13
 */
window.DATA = window.DATA || {};
DATA.map = {
  // The ground, then the names of streets and places. Tried on 2026-12-13: the main OpenStreetMap server refused pages
  // opened from a file (403), CARTO's Positron asks for a key, the OpenStreetMap style of openstreetmap.de had too many
  // colours for Marco. To go back to it: ["https://tile.openstreetmap.de/{z}/{x}/{y}.png"], credit "© OpenStreetMap contributors".
  tiles: [
    "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
    "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}"
  ],
  // The hue of the whole map, its light and dark kept (CSS mix-blend-mode: color). For example "#3b6ea8" for blue.
  tint: "",
  credit: "© Esri, HERE, Garmin, © OpenStreetMap contributors",
  zoom: 16,
  here: { lat: 45.4386, lon: 10.9925, place: "Verona, Piazza Bra" },
  // Where a destination falls when the tester's real position is used (Marco, 2026-12-13): the places of places.js have
  // no coordinates, so a place goes to its station when the ways stop there (their route points), else to the middle of
  // its city. Approximate, by the city centres; a real product would ask an address service.
  cities: { Milan: { lat: 45.4642, lon: 9.1900 }, Verona: { lat: 45.4386, lon: 10.9925 }, Brescia: { lat: 45.5398, lon: 10.2200 }, Como: { lat: 45.8081, lon: 9.0852 } }
};
