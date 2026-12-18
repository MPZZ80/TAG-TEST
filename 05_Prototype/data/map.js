/*
 * Dataset: map
 * What it holds: the map of the start page (SPEC-01, Today with no trip in progress): its credit, its zoom, and where
 *   the commuter is, the blue dot in its middle. What the map draws and how is in map_style.js, its letters in
 *   map_glyphs.js.
 * Used by: <home-map> (today.html, way.html)
 * Fields: credit (the attribution the map and its data require, behind the "i" of the map), zoom (14 to 18, as raster
 *   maps count it), here{lat, lon, place}, cities{name: {lat, lon}} (where a destination falls, by its city)
 * Source: OpenFreeMap's vector tiles of OpenStreetMap, style Positron, a light grey map (map_style.js), drawn by MapLibre
 *   so that its labels are in the font of the app (Marco, 2026-12-13); free with the attribution, no key. Before, Esri's
 *   Light Gray Canvas as pictures, whose labels could not change font. They need a connection; a real product would use
 *   a map service under its own terms (OQ-36). `here` is mock: Piazza Bra, Verona, near the mock commuter's home.
 * Updated: 2026-12-13
 */
window.DATA = window.DATA || {};
DATA.map = {
  credit: "OpenFreeMap © OpenMapTiles, data © OpenStreetMap contributors",
  zoom: 16,
  here: { lat: 45.4386, lon: 10.9925, place: "Verona, Piazza Bra" },
  // Where a destination falls when the tester's real position is used (Marco, 2026-12-13): the places of places.js have
  // no coordinates, so a place goes to its station when the ways stop there (their route points), else to the middle of
  // its city. Approximate, by the city centres; a real product would ask an address service.
  cities: { Milan: { lat: 45.4642, lon: 9.1900 }, Verona: { lat: 45.4386, lon: 10.9925 }, Brescia: { lat: 45.5398, lon: 10.2200 }, Como: { lat: 45.8081, lon: 9.0852 } }
};
