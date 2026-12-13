/*
 * Dataset: tickets
 * What it holds: the tickets the commuter holds (SPEC-10), bought in the product or entered after buying elsewhere,
 *   and the runs or days a ticket can be moved to, with what moving costs; an empty moves[] with no_move: the
 *   seller does not allow moving.
 *   Also the trips planned with their tickets (`ticket_trips`, Marco, 2026-12-14): two trips on two days, each leg with
 *   its own ticket, shown on Tickets with the trips booked in this browser.
 * Used by: tickets.html
 * Fields: tickets[{id, title, covers, seller, entered, state, code, moves[{to, cost}], no_move}];
 *   ticket_trips[{id, from, to, day, total, pay, legs[{text, mode, operator, line, colour, fare, ticket, dep, arr, from, to, code}]}],
 *   as the trips booked (`Proto.booked()`); ticket: qr (a QR code) or app (confirmed in the service's own app)
 * Source: mock; the conditions of moving follow the usual ones of the operators, not a real fare.
 * Updated: 2026-12-14
 */
window.DATA = window.DATA || {};
DATA.tickets = [
  { id: "TK1", title: "High-speed 9707, Verona Porta Nuova – Milano Centrale", covers: "Tuesday 17 Nov, 07:45, coach 1 seat 8D",
    seller: "National rail operator", entered: false, state: "held", code: "HS9707-17NOV-1-8D",
    moves: [{ to: "08:15, high-speed 9715", cost: "€ 0" }, { to: "09:15, high-speed 9723", cost: "€ 0" }, { to: "Wednesday 18 Nov, 07:45", cost: "€ 4.50" }] },
  { id: "TK2", title: "Carnet of 10 underground rides, Milan", covers: "6 rides left, valid until 31 Dec",
    seller: "City transport, bought at a kiosk", entered: true, state: "held", code: "MI-CARNET-0042-6", moves: [] }, // entered by the commuter; any run, nothing to move
  { id: "TK3", title: "High-speed 9722, Milano Centrale – Verona Porta Nuova", covers: "Tuesday 17 Nov, 17:35, coach 3 seat 2A",
    seller: "Ticket seller", entered: false, state: "held", code: "HS9722-17NOV-3-2A",
    moves: [], no_move: true } // an economy fare: this seller does not allow moving it
];

// The trips planned, with a ticket for each leg: the bus to the station, the train between the cities, the local transport
// at the destination (Marco, 2026-12-14). Mock: lines and stops real, prices close to the real fares, codes invented.
DATA.ticket_trips = [
  { id: "TT1", from: "Verona", to: "Milan", day: "2026-11-19", total: "€ 31.80", pay: "Visa ending 4242",
    legs: [
      { text: "Bus 11", mode: "bus", operator: "atv", line: "11", colour: "#295f84", fare: "€ 1.70", ticket: "qr",
        dep: "07:12", arr: "07:31", from: "Via Isarco", to: "Verona Porta Nuova", code: "ATV-261119-11-0381" },
      { text: "High-speed 9707", mode: "train", operator: "trenitalia", line: "FR", colour: "#c8102e", fare: "€ 27.90", ticket: "qr",
        dep: "07:45", arr: "08:58", from: "Verona Porta Nuova", to: "Milano Centrale", code: "FS-261119-9707-1-8D" },
      { text: "M2", mode: "underground", operator: "atm", line: "2", colour: "#1a7f3c", fare: "€ 2.20", ticket: "qr",
        dep: "09:12", arr: "09:15", from: "Milano Centrale", to: "Garibaldi FS", code: "ATM-261119-M2-7724" }] },
  { id: "TT2", from: "Turin", to: "Venice", day: "2026-11-24", total: "€ 46.80", pay: "Visa ending 4242",
    legs: [
      { text: "Bus 68", mode: "bus", operator: "gtt", line: "68", colour: "#b35c00", fare: "€ 1.90", ticket: "qr",
        dep: "08:05", arr: "08:22", from: "Corso Vittorio Emanuele II", to: "Torino Porta Nuova", code: "GTT-261124-68-1150" },
      { text: "High-speed 9420", mode: "train", operator: "trenitalia", line: "FR", colour: "#c8102e", fare: "€ 39.90", ticket: "qr",
        dep: "08:50", arr: "12:15", from: "Torino Porta Nuova", to: "Venezia Mestre", code: "FS-261124-9420-6-3A" },
      { text: "Tram T1", mode: "tram", operator: "actv", line: "T1", colour: "#d6001c", fare: "€ 5.00", ticket: "qr",
        dep: "12:30", arr: "12:50", from: "Venezia Mestre", to: "Venezia Piazzale Roma", code: "ACTV-261124-T1-0907" }] }
];
