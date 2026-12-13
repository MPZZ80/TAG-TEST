/*
 * Dataset: map
 * What it holds: the map of the start page (SPEC-01, Today with no trip in progress): where its tiles come from, its
 *   zoom, and where the commuter is, the blue dot in its middle.
 * Used by: <home-map> (today.html)
 * Fields: tiles (the address of a tile, {z}/{x}/{y}), credit (the attribution the tiles require), zoom (14 to 18),
 *   here{lat, lon, place}
 * Source: tiles from the OpenStreetMap tile server, the same open data as the places of places.js (Marco, 2026-12-13:
 *   "lo stesso servizio che è usato per la ricerca degli indirizzi"); © OpenStreetMap contributors, ODbL 1.0. They need a
 *   connection; a real product would use a map service under its own terms (OQ-36). `here` is mock: Piazza Bra, Verona,
 *   near the mock commuter's home.
 * Updated: 2026-12-13
 */
window.DATA = window.DATA || {};
DATA.map = {
  tiles: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  credit: "© OpenStreetMap contributors",
  zoom: 16,
  here: { lat: 45.4386, lon: 10.9925, place: "Verona, Piazza Bra" }
};
