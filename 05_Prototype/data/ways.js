/*
 * Dataset: ways
 * What it holds: the ways from door to door for a search (SPEC-08) and, for the ways out when the trip breaks (SPEC-05),
 *   the run they replace and the last time any way reaches the door; the ways out themselves are the alternatives of
 *   that run in runs.js, the same the Run page shows, so that both pages agree.
 * Used by: results.html and setup.html (the ways found, <way-results>), way.html (one way), run.html (ways_out)
 * Fields: search{from, to, day, when ("leave_after" or "arrive_by"), time, back_after,
 *   ways[{id, label, modes[], legs[{mode, text}], dep, arr_door, minutes, fare, price, operators, back_home, fullness, sold_out, source,
 *   not_bookable, searched{service, found, pick}, route, tolls[{road, needs, cost}]}]},
 *   modes: the ids of modes.js the way uses (walking left out); fare: the price in short, for the list of ways found;
 *   searched: what the search found inside another service (ride sharing, shared scooters), and the one chosen
 *   route, tolls: for a way the commuter drives, the road it takes and the tolls or stickers it needs, shown by the price
 *   (SPEC-15); tolls [] none needed, null unknown
 *   ways_out{run, last_way}
 *   price or back_home null: unknown, and said so (SPEC-08 rule 5)
 * Source: mock. Times follow runs.js where the run is there (9707, M2); the others are realistic, from public
 *   timetables (regional ~1h50, Italo ~1h12, FlixBus to Lampugnano ~2h10), not real departures.
 * Updated: 2026-11-29
 */
window.DATA = window.DATA || {};
DATA.ways = {
  search: {
    from: "home", to: "apartment", day: "Tuesday 17 Nov", when: "arrive_by", time: "09:30",
    back_after: "18:00", // the end of the working day, for the way back (SPEC-08 rule 4)
    ways: [
      { id: "W1", label: "Car, high-speed train, underground", source: "Schedule",
        modes: ["car", "high_speed", "underground"],
        route: "City roads to Verona Porta Nuova", tolls: [],
        legs: [{ mode: "car", text: "Car 6 km" }, { mode: "train", text: "High-speed 9707" }, { mode: "underground", text: "M2" }, { mode: "walk", text: "5 min" }],
        dep: "07:20", fare: "€ 42.40", arr_door: "09:23", minutes: 123, price: "€ 42.40 (train 32.90, underground 2.20, car park 7.30)",
        operators: "National rail operator, City transport, Car park operator", back_home: "20:05, with the 18:35 from Centrale",
        fullness: "Seats likely" },
      { id: "W2", label: "Bus, regional train, underground", source: "Schedule",
        modes: ["bus", "regional", "underground"],
        legs: [{ mode: "bus", text: "Bus 7 km" }, { mode: "train", text: "Regional 2610" }, { mode: "underground", text: "M2" }, { mode: "walk", text: "5 min" }],
        dep: "07:05", fare: "€ 16.15", arr_door: "09:48", minutes: 163, price: "€ 16.15 (bus 1.70, train 12.25, underground 2.20)",
        operators: "City buses of Verona, Regional rail operator, City transport", back_home: "20:45, with the 18:25 regional",
        fullness: "Busy: standing likely after Brescia" },
      { id: "W3", label: "Car, high-speed train of another operator, underground", source: "Schedule",
        modes: ["car", "high_speed", "underground"],
        route: "City roads to Verona Porta Nuova", tolls: [],
        legs: [{ mode: "car", text: "Car 6 km" }, { mode: "train", text: "Italo 8913" }, { mode: "underground", text: "M2" }, { mode: "walk", text: "5 min" }],
        dep: "07:45", fare: "€ 39.20", arr_door: "09:36", minutes: 111, price: "€ 39.20 (train 29.70, underground 2.20, car park 7.30)",
        operators: "Private rail operator, City transport, Car park operator", back_home: "20:12, with the 18:40 from Centrale",
        sold_out: true },
      { id: "W4", label: "Bus, coach, underground", source: "Schedule",
        modes: ["bus", "coach", "underground"],
        legs: [{ mode: "bus", text: "Bus 6 km" }, { mode: "coach", text: "Coach" }, { mode: "underground", text: "M1" }, { mode: "walk", text: "5 min" }],
        dep: "07:05", fare: "€ 13.89", arr_door: "10:15", minutes: 190, price: "€ 13.89 (bus 1.70, coach from 9.99, underground 2.20)",
        operators: "City buses of Verona, Coach operator, City transport", back_home: "21:35, with the 19:00 coach",
        fullness: "Seats likely" },
      { id: "W5", label: "Bus, shared car, underground", source: "Ride-sharing offer",
        modes: ["bus", "ridesharing", "underground"],
        legs: [{ mode: "bus", text: "Bus 4 km" }, { mode: "car", text: "BlaBlaCar 150 km" }, { mode: "underground", text: "M1" }, { mode: "walk", text: "5 min" }],
        searched: { service: "BlaBlaCar", found: 3, pick: "leaves Verona Sud at 07:40, 1 seat left, driver rated 4.8" },
        dep: "07:15", fare: "€ 17.90", arr_door: "09:50", minutes: 155, price: "€ 17.90 (bus 1.70, shared car 14.00 set by the driver, underground 2.20)",
        operators: "City buses of Verona, a driver on BlaBlaCar, City transport", back_home: null,
        fullness: "1 seat left" },
      // the car between cities is one leg from door to door (SPEC-08 rule 1); which car costs count is OQ-20: provisional, tolls
      { id: "W6", label: "Car the whole way", source: "Third party, with traffic",
        modes: ["car"],
        legs: [{ mode: "car", text: "Car 165 km" }],
        dep: "07:00", fare: "€ 13 + fuel", arr_door: "09:10", minutes: 130, price: "€ 13 toll, approximate, + fuel unknown",
        route: "A4 motorway, Verona – Milan", tolls: [{ road: "A4 Verona Sud – Milano Est", needs: "toll, paid at the exit", cost: "€ 13" }],
        operators: "Motorway operator", back_home: "20:15 to 20:45, with evening traffic",
        not_bookable: "the tolls are paid on the motorway." },
      // a shared e-scooter found inside its own service, to the station: a leg inside the city (e_scooter, modes.js)
      { id: "W7", label: "E-scooter, regional train, tram", source: "Schedule; e-scooter from the sharing service",
        modes: ["e_scooter", "regional", "tram"],
        legs: [{ mode: "scooter", text: "E-scooter 3 km" }, { mode: "train", text: "Regional 2612" }, { mode: "tram", text: "Tram 5" }, { mode: "walk", text: "4 min" }],
        searched: { service: "Lime", found: 4, pick: "an e-scooter 200 m from home, 80% charged" },
        dep: "06:55", arr_door: "09:35", minutes: 160, fare: "€ 17.95", price: "€ 17.95 (shared e-scooter about 3.50, train 12.25, tram 2.20)",
        operators: "E-scooter sharing service, Regional rail operator, City transport", back_home: "20:50, with the 18:25 regional",
        fullness: "Busy: standing likely after Brescia" }
    ]
  },
  ways_out: {
    run: "HS9707",     // the run whose alternatives are the ways out
    last_way: "21:35"  // after this no way reaches the Milan apartment today
  }
};
