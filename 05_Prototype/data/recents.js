/*
 * Dataset: recents
 * What it holds: the places the commuter searched for last, as destinations, newest first: shown by the search of a
 *   destination on Today (SPEC-01, Start page, no trip in progress) under the favourites, as the recent searches of
 *   Google Maps (Marco, 2026-12-13).
 * Used by: <dest-search> (today.html)
 * Fields: recents[{text, kind}]; text as the search writes a place ("name, city"), kind as in places.js ("street",
 *   "station", "bus station", "area", "place")
 * Source: mock; the places are real ones of places.js. Shown only with the commuter set up; a tester starts
 *   with none and finds the searches of the visit (common.js, Marco, 2026-12-18). A destination chosen is put first.
 * Updated: 2026-12-18
 */
window.DATA = window.DATA || {};
DATA.recents = [
  { text: "Milano Centrale, Milan", kind: "station" },
  { text: "Via Isarco 35, Verona", kind: "street" },
  { text: "Arena di Verona, Verona", kind: "place" },
  { text: "Brescia, Brescia", kind: "station" }
];
