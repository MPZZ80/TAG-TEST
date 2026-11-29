/*
 * Dataset: modes
 * What it holds: every means of transport the search can use (SPEC-08), in three groups as Citymapper has them (Marco,
 *   2026-11-29): public transport; cars (own car, car sharing, ride sharing, taxi); bikes and scooters (bike, e-scooter,
 *   moped), the vehicles that are picked up and left in the street. Whether a bike or a scooter is the commuter's own or
 *   a shared one is not told apart here: OQ-39. All included unless the commuter leaves some out. For the services of
 *   others (ride sharing, sharing) the search is made inside that service, and what it found is shown on the way
 *   (ways.js, searched). Bikes and scooters are for the legs inside a city, not the main leg. Walking is always
 *   included and not listed.
 * Used by: <mode-picker> (ways.html, setup.html, today.html), <way-results> (results.html, setup.html)
 * Fields: groups[{id, name, note, modes[{id, name, examples}]}]; examples: services of that kind, named as the commuter knows them
 * Source: mock
 * Updated: 2026-11-29
 */
window.DATA = window.DATA || {};
DATA.modes = [
  { id: "public", name: "Public transport", modes: [
    { id: "high_speed",  name: "High-speed train" },
    { id: "regional",    name: "Regional train" },
    { id: "underground", name: "Underground" },
    { id: "tram",        name: "Tram" },
    { id: "bus",         name: "Local bus" },
    { id: "coach",       name: "Coach", examples: "FlixBus, Itabus" }
  ] },
  { id: "cars", name: "Cars", modes: [
    { id: "car",         name: "Car" },
    { id: "carsharing",  name: "Car sharing",  examples: "Enjoy, Share Now" },
    { id: "ridesharing", name: "Ride sharing", examples: "BlaBlaCar" },
    { id: "taxi",        name: "Taxi" }
  ] },
  { id: "bikes", name: "Bikes and scooters", note: "For the legs inside a city, not the main leg.", modes: [
    { id: "bike",        name: "Bike",      examples: "own, or Lime, BikeMi" },
    { id: "e_scooter",   name: "E-scooter", examples: "Lime, Dott" },
    { id: "scooter",     name: "Moped",     examples: "own, or Cooltra, Acciona" }
  ] }
];
