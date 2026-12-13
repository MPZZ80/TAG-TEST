/*
 * Dataset: ways
 * What it holds: the ways from door to door for a search (SPEC-08) and, for the ways out when the trip breaks (SPEC-05),
 *   the run they replace and the last time any way reaches the door; the ways out themselves are the alternatives of
 *   that run in runs.js, the same the Run page shows, so that both pages agree.
 * Used by: results.html and setup.html (the ways found, <way-results>), way.html (one way), run.html (ways_out)
 * Fields: search{from, to, day, when ("leave_after" or "arrive_by"), time, back_after,
 *   ways[{id, label, modes[], legs[{mode, text, run, operator, line, colour, minutes, wait_before}], route[{name, lat, lon, mode}], dep, arr_door, minutes, fare, price, operators, back_home, fullness, sold_out, source,
 *   not_bookable, searched{service, found, pick}, road, tolls[{road, needs, cost}]}]},
 *   modes: the ids of modes.js the way uses (walking left out); fare: the price in short, for the list of ways found;
 *   searched: what the search found inside another service (ride sharing, shared scooters), and the one chosen
 *   legs minutes and wait_before: each leg's length and the wait before it, for the time axis of the ways found (SPEC-08 rule 10);
 *   legs run: the run of runs.js the leg takes, where the prototype has one (its stops on the trip started, SPEC-01);
 *   legs fare, ticket, item: the estimated price of the leg when booked, and what booking gives: "qr" a ticket with a QR code in
 *   Tickets, "app" a booking confirmed by the service and opened in its own app (ride sharing), "spot" paid on the spot in
 *   the service's app (shared e-scooter); item: what is bought, when it is not a ride (a car park); no fare: nothing to book
 *   legs operator, line, colour: who runs the leg (an id of operators.js), the line name on its badge and the line's colour,
 *   for the chain of means of each way found (SPEC-08 rule 12); a leg with no line shows its minutes instead;
 *   route: approximate points of the way, each with the mode to the next, for its map on Way detail (SPEC-09 rule 6) and on
 *   Today (SPEC-01); line: the shape in `lines` the way follows to the next point;
 *   road and tolls: for a way the commuter drives, the road it takes and the tolls or stickers it needs, shown by the price
 *   (SPEC-15); tolls [] none needed, null unknown
 *   lines{id: [[lat, lon]]}: the shapes of the long legs, railway and motorway
 *   ways_out{run, last_way}
 *   price or back_home null: unknown, and said so (SPEC-08 rule 5)
 * Source: mock. Times follow runs.js where the run is there (9707, M2); the others are realistic, from public
 *   timetables (regional ~1h50, Italo ~1h12, FlixBus to Lampugnano ~2h10), not real departures.
 * Updated: 2026-12-13
 */
window.DATA = window.DATA || {};
DATA.ways = {
  search: {
    from: "home", to: "apartment", day: "Tuesday 17 Nov", when: "arrive_by", time: "09:30",
    back_after: "18:00", // the end of the working day, for the way back (SPEC-08 rule 4)
    ways: [
      { id: "W1", label: "Car, high-speed train, underground", source: "Schedule",
        modes: ["car", "high_speed", "underground"],
        road: "City roads to Verona Porta Nuova", tolls: [],
        legs: [{ mode: "car", text: "Car 6 km", minutes: 15, fare: "€ 7.30", ticket: "qr", item: "Car park, Verona Porta Nuova, all day" }, { mode: "train", text: "High-speed 9707", run: "HS9707", operator: "trenitalia", line: "FR", colour: "#c8102e", minutes: 73, wait_before: 10, fare: "€ 32.90", ticket: "qr" },
               { mode: "underground", text: "M2", run: "M2-0912", operator: "atm", line: "2", colour: "#1a7f3c", minutes: 3, wait_before: 14, fare: "€ 2.20", ticket: "qr" }, { mode: "walk", text: "5 min", minutes: 5, wait_before: 3 }],
        route: [{ name: "Home", lat: 45.4378, lon: 10.9403, mode: "car" }, { name: "Verona Porta Nuova", lat: 45.4290, lon: 10.9825, mode: "train", line: "rail_vr_mi" }, { name: "Milano Centrale", lat: 45.4862, lon: 9.2040, mode: "underground" }, { name: "Loreto", lat: 45.4858, lon: 9.2160, mode: "walk" }, { name: "Milan apartment", lat: 45.4889, lon: 9.2205 }],
        dep: "07:20", fare: "€ 42.40", arr_door: "09:23", minutes: 123, price: "€ 42.40 (train 32.90, underground 2.20, car park 7.30)",
        operators: "National rail operator, City transport, Car park operator", back_home: "20:05, with the 18:35 from Centrale",
        fullness: "Seats likely" },
      { id: "W2", label: "Bus, regional train, underground", source: "Schedule",
        modes: ["bus", "regional", "underground"],
        legs: [{ mode: "bus", text: "Bus 7 km", operator: "atv", line: "11", colour: "#295f84", minutes: 25, fare: "€ 1.70", ticket: "qr" }, { mode: "train", text: "Regional 2610", operator: "trenitalia", line: "RV", colour: "#1a6e3a", minutes: 110, wait_before: 10, fare: "€ 12.25", ticket: "qr" },
               { mode: "underground", text: "M2", operator: "atm", line: "2", colour: "#1a7f3c", minutes: 3, wait_before: 7, fare: "€ 2.20", ticket: "qr" }, { mode: "walk", text: "5 min", minutes: 5, wait_before: 3 }],
        route: [{ name: "Home", lat: 45.4378, lon: 10.9403, mode: "bus" }, { name: "Verona Porta Nuova", lat: 45.4290, lon: 10.9825, mode: "train", line: "rail_vr_mi" }, { name: "Brescia", lat: 45.5329, lon: 10.2129, mode: "train", line: "rail_vr_mi" }, { name: "Milano Centrale", lat: 45.4862, lon: 9.2040, mode: "underground" }, { name: "Loreto", lat: 45.4858, lon: 9.2160, mode: "walk" }, { name: "Milan apartment", lat: 45.4889, lon: 9.2205 }],
        dep: "07:05", fare: "€ 16.15", arr_door: "09:48", minutes: 163, price: "€ 16.15 (bus 1.70, train 12.25, underground 2.20)",
        operators: "City buses of Verona, Regional rail operator, City transport", back_home: "20:45, with the 18:25 regional",
        fullness: "Busy: standing likely after Brescia" },
      { id: "W3", label: "Car, high-speed train of another operator, underground", source: "Schedule",
        modes: ["car", "high_speed", "underground"],
        road: "City roads to Verona Porta Nuova", tolls: [],
        legs: [{ mode: "car", text: "Car 6 km", minutes: 15 }, { mode: "train", text: "Italo 8913", operator: "italo", line: "AV", colour: "#9b1b30", minutes: 72, wait_before: 10 },
               { mode: "underground", text: "M2", operator: "atm", line: "2", colour: "#1a7f3c", minutes: 3, wait_before: 6 }, { mode: "walk", text: "5 min", minutes: 5 }],
        route: [{ name: "Home", lat: 45.4378, lon: 10.9403, mode: "car" }, { name: "Verona Porta Nuova", lat: 45.4290, lon: 10.9825, mode: "train", line: "rail_vr_mi" }, { name: "Milano Centrale", lat: 45.4862, lon: 9.2040, mode: "underground" }, { name: "Loreto", lat: 45.4858, lon: 9.2160, mode: "walk" }, { name: "Milan apartment", lat: 45.4889, lon: 9.2205 }],
        dep: "07:45", fare: "€ 39.20", arr_door: "09:36", minutes: 111, price: "€ 39.20 (train 29.70, underground 2.20, car park 7.30)",
        operators: "Private rail operator, City transport, Car park operator", back_home: "20:12, with the 18:40 from Centrale",
        sold_out: true },
      { id: "W4", label: "Bus, coach, underground", source: "Schedule",
        modes: ["bus", "coach", "underground"],
        legs: [{ mode: "bus", text: "Bus 6 km", operator: "atv", line: "13", colour: "#295f84", minutes: 20, fare: "€ 1.70", ticket: "qr" }, { mode: "coach", text: "Coach", operator: "flixbus", minutes: 130, wait_before: 15, fare: "€ 9.99", ticket: "qr" },
               { mode: "underground", text: "M1", operator: "atm", line: "1", colour: "#c8102e", minutes: 10, wait_before: 10, fare: "€ 2.20", ticket: "qr" }, { mode: "walk", text: "5 min", minutes: 5 }],
        route: [{ name: "Home", lat: 45.4378, lon: 10.9403, mode: "bus" }, { name: "Verona Porta Nuova", lat: 45.4290, lon: 10.9825, mode: "coach", line: "a4" }, { name: "Brescia", lat: 45.5329, lon: 10.2129, mode: "coach", line: "a4" }, { name: "Lampugnano", lat: 45.4893, lon: 9.1265, mode: "underground" }, { name: "Loreto", lat: 45.4858, lon: 9.2160, mode: "walk" }, { name: "Milan apartment", lat: 45.4889, lon: 9.2205 }],
        dep: "07:05", fare: "€ 13.89", arr_door: "10:15", minutes: 190, price: "€ 13.89 (bus 1.70, coach from 9.99, underground 2.20)",
        operators: "City buses of Verona, Coach operator, City transport", back_home: "21:35, with the 19:00 coach",
        fullness: "Seats likely" },
      { id: "W5", label: "Bus, shared car, underground", source: "Ride-sharing offer",
        modes: ["bus", "ridesharing", "underground"],
        legs: [{ mode: "bus", text: "Bus 4 km", operator: "atv", line: "21", colour: "#295f84", minutes: 15, fare: "€ 1.70", ticket: "qr" }, { mode: "car", text: "BlaBlaCar 150 km", operator: "blablacar", minutes: 110, wait_before: 10, fare: "€ 14.00", ticket: "app" },
               { mode: "underground", text: "M1", operator: "atm", line: "1", colour: "#c8102e", minutes: 8, wait_before: 7, fare: "€ 2.20", ticket: "qr" }, { mode: "walk", text: "5 min", minutes: 5 }],
        route: [{ name: "Home", lat: 45.4378, lon: 10.9403, mode: "bus" }, { name: "Verona Sud", lat: 45.4140, lon: 10.9750, mode: "car", line: "a4" }, { name: "Brescia", lat: 45.5329, lon: 10.2129, mode: "car", line: "a4" }, { name: "Lampugnano", lat: 45.4893, lon: 9.1265, mode: "underground" }, { name: "Loreto", lat: 45.4858, lon: 9.2160, mode: "walk" }, { name: "Milan apartment", lat: 45.4889, lon: 9.2205 }],
        searched: { service: "BlaBlaCar", found: 3, pick: "leaves Verona Sud at 07:40, 1 seat left, driver rated 4.8" },
        dep: "07:15", fare: "€ 17.90", arr_door: "09:50", minutes: 155, price: "€ 17.90 (bus 1.70, shared car 14.00 set by the driver, underground 2.20)",
        operators: "City buses of Verona, a driver on BlaBlaCar, City transport", back_home: null,
        fullness: "1 seat left" },
      // the car between cities is one leg from door to door (SPEC-08 rule 1); which car costs count is OQ-20: provisional, tolls
      { id: "W6", label: "Car the whole way", source: "Third party, with traffic",
        modes: ["car"],
        legs: [{ mode: "car", text: "Car 165 km", minutes: 130 }],
        route: [{ name: "Home", lat: 45.4378, lon: 10.9403, mode: "car", line: "a4" }, { name: "Brescia", lat: 45.5329, lon: 10.2129, mode: "car", line: "a4" }, { name: "Milan apartment", lat: 45.4889, lon: 9.2205 }],
        dep: "07:00", fare: "€ 13 + fuel", arr_door: "09:10", minutes: 130, price: "€ 13 toll, approximate, + fuel unknown",
        road: "A4 motorway, Verona – Milan", tolls: [{ road: "A4 Verona Sud – Milano Est", needs: "toll, paid at the exit", cost: "€ 13" }],
        operators: "Motorway operator", back_home: "20:15 to 20:45, with evening traffic",
        not_bookable: "the tolls are paid on the motorway." },
      // a shared e-scooter found inside its own service, to the station: a leg inside the city (e_scooter, modes.js)
      { id: "W7", label: "E-scooter, regional train, tram", source: "Schedule; e-scooter from the sharing service",
        modes: ["e_scooter", "regional", "tram"],
        legs: [{ mode: "scooter", text: "E-scooter 3 km", operator: "lime", minutes: 12, fare: "about € 3.50", ticket: "spot" }, { mode: "train", text: "Regional 2612", operator: "trenitalia", line: "RV", colour: "#1a6e3a", minutes: 110, wait_before: 8, fare: "€ 12.25", ticket: "qr" },
               { mode: "tram", text: "Tram 5", operator: "atm", line: "5", colour: "#b35f0b", minutes: 15, wait_before: 10, fare: "€ 2.20", ticket: "qr" }, { mode: "walk", text: "4 min", minutes: 5 }],
        route: [{ name: "Home", lat: 45.4378, lon: 10.9403, mode: "scooter" }, { name: "Verona Porta Nuova", lat: 45.4290, lon: 10.9825, mode: "train", line: "rail_vr_mi" }, { name: "Brescia", lat: 45.5329, lon: 10.2129, mode: "train", line: "rail_vr_mi" }, { name: "Milano Centrale", lat: 45.4862, lon: 9.2040, mode: "tram" }, { name: "Milan apartment", lat: 45.4889, lon: 9.2205 }],
        searched: { service: "Lime", found: 4, pick: "an e-scooter 200 m from home, 80% charged" },
        dep: "06:55", arr_door: "09:35", minutes: 160, fare: "€ 17.95", price: "€ 17.95 (shared e-scooter about 3.50, train 12.25, tram 2.20)",
        operators: "E-scooter sharing service, Regional rail operator, City transport", back_home: "20:50, with the 18:25 regional",
        fullness: "Busy: standing likely after Brescia" }
    ]
  },
  // The shapes of the long legs, so that a way drawn on a map follows its railway or road and not a straight line
  // (Marco, 2026-12-13): points [lat, lon] in order; a route point with `line` follows it to the next point.
  // Approximate, by the stations and junctions on the way; a real product takes the shapes from the operators' data.
  lines: {
    // The railway Verona – Milan: Verona Porta Nuova, Peschiera, Desenzano, Brescia, Rovato, Chiari, Treviglio, Milano Lambrate, Milano Centrale
    rail_vr_mi: [[45.4290, 10.9825], [45.4270, 10.9500], [45.4120, 10.8900], [45.4180, 10.8200], [45.4330, 10.7500], [45.4386, 10.6946],
      [45.4520, 10.6000], [45.4610, 10.5370], [45.4660, 10.4800], [45.4900, 10.3700], [45.5150, 10.2800], [45.5329, 10.2129],
      [45.5450, 10.1300], [45.5600, 10.0500], [45.5650, 9.9990], [45.5360, 9.9300], [45.5300, 9.8200], [45.5240, 9.7000],
      [45.5205, 9.5870], [45.5110, 9.4700], [45.4970, 9.3300], [45.4880, 9.2700], [45.4847, 9.2367], [45.4862, 9.2040]],
    // The A4 motorway Verona – Milan, by Peschiera, Desenzano, Brescia, Bergamo and Milano Est, then the ring road to Lampugnano
    a4: [[45.4378, 10.9403], [45.4140, 10.9000], [45.4200, 10.8000], [45.4330, 10.7000], [45.4450, 10.6000], [45.4550, 10.5300],
      [45.4700, 10.4300], [45.4950, 10.3300], [45.5150, 10.2500], [45.5329, 10.2129], [45.5350, 10.1500], [45.5550, 10.0500],
      [45.5750, 9.9500], [45.6200, 9.8000], [45.6450, 9.7000], [45.6150, 9.5600], [45.5900, 9.4600], [45.5600, 9.3600],
      [45.5300, 9.3000], [45.5050, 9.2550], [45.4889, 9.2205], [45.5100, 9.2000], [45.5150, 9.1500], [45.4893, 9.1265]]
  },
  ways_out: {
    run: "HS9707",     // the run whose alternatives are the ways out
    last_way: "21:35"  // after this no way reaches the Milan apartment today
  }
};
