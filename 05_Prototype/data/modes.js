/*
 * Dataset: modes
 * What it holds: every means of transport the search can use (SPEC-08), in three groups: public transport, cars and
 *   scooters, bikes and e-scooters; all included unless the commuter leaves some out, as the means chosen in a map app.
 *   For the services of others (ride sharing, car sharing, shared bikes and e-scooters) the search is made inside that
 *   service, and what it found is shown on the way (ways.js, searched). Bikes and e-scooters are for the legs inside a
 *   city (first and last mile), not the main leg between cities. Walking is always included and not listed.
 * Used by: <mode-picker> (ways.html, setup.html), <way-results> (results.html, setup.html)
 * Fields: groups[{id, name, note, modes[{id, name, examples}]}]; examples: services of that kind, named as the commuter knows them
 * Source: mock; the groups are Marco's, 2026-11-29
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
  { id: "cars", name: "Cars and scooters", modes: [
    { id: "car",         name: "Own car" },
    { id: "ridesharing", name: "Ride sharing", examples: "BlaBlaCar" },
    { id: "carsharing",  name: "Car sharing",  examples: "Enjoy, Share Now" },
    { id: "scooter",     name: "Scooter, own or shared", examples: "Cooltra, Acciona" },
    { id: "taxi",        name: "Taxi" }
  ] },
  { id: "bikes", name: "Bikes and e-scooters", note: "For the legs inside a city, not the main leg.", modes: [
    { id: "bike",        name: "Own bike" },
    { id: "bikesharing", name: "Shared bike",  examples: "Lime, BikeMi" },
    { id: "e_scooter",   name: "E-scooter",    examples: "Lime, Dott" }
  ] }
];
