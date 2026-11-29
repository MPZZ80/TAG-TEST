/*
 * Dataset: modes
 * What it holds: every means of transport the search can use (SPEC-08), all included unless the commuter leaves some out,
 *   as the means chosen in a map app; for the services of others (shared scooters, ride sharing) the search is made inside
 *   that service, and what it found is shown on the way (ways.js, searched). Walking is always included and not listed.
 * Used by: <mode-picker> (ways.html, setup.html), <way-results> (results.html, setup.html)
 * Fields: modes[{id, name, examples}]; examples: services of that kind, named as the commuter knows them
 * Source: mock
 * Updated: 2026-11-29
 */
window.DATA = window.DATA || {};
DATA.modes = [
  { id: "car",           name: "Car" },
  { id: "high_speed",    name: "High-speed train" },
  { id: "regional",      name: "Regional train" },
  { id: "underground",   name: "Underground" },
  { id: "tram",          name: "Tram" },
  { id: "bus",           name: "Local bus" },
  { id: "coach",         name: "Coach",                    examples: "FlixBus, Itabus" },
  { id: "ridesharing",   name: "Ride sharing",             examples: "BlaBlaCar" },
  { id: "carsharing",    name: "Car sharing",              examples: "Enjoy, Share Now" },
  { id: "micromobility", name: "Shared scooter or bike",   examples: "Lime, Dott" },
  { id: "bike",          name: "Own bike" },
  { id: "taxi",          name: "Taxi" }
];
