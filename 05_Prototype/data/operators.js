/*
 * Dataset: operators
 * What it holds: the operators that run the legs of the ways found, each with a small mark drawn in its brand colours
 *   (a short text on a tile), in place of the real logo, shown before the line badge of a leg (Marco, 2026-11-30, from
 *   the results of Google Maps). Real logos from a client replace `mark`, `bg` and `fg` with an image.
 * Used by: <way-chain> (results.html, way.html), <trip-book> and <booked-tickets> (book.html, tickets.html)
 * Fields: {id: {name, mark, bg, fg, url}}; name: what a screen reader says; mark: the short text on the tile; bg, fg: its colours;
 *   url: where a booking made with the service is opened ("Open in <service>" on Tickets)
 * Source: mock; colours approximate the operators' own, by eye.
 * Updated: 2026-12-14 (GTT and ACTV, for the trip Turin – Venice on Tickets)
 */
window.DATA = window.DATA || {};
DATA.operators = {
  trenitalia: { name: "Trenitalia", mark: "FS",    bg: "#ffffff", fg: "#c8102e" },
  italo:      { name: "Italo",      mark: "italo", bg: "#9b1b30", fg: "#ffffff" },
  atm:        { name: "ATM Milano", mark: "ATM",   bg: "#e3001b", fg: "#ffffff" }, // not "M", read as the underground (Marco, 2026-12-14)
  atv:        { name: "ATV Verona", mark: "ATV",   bg: "#004f9f", fg: "#ffffff" },
  flixbus:    { name: "FlixBus",    mark: "FLIX",  bg: "#73d700", fg: "#1c1c1e" },
  blablacar:  { name: "BlaBlaCar",  mark: "Bla",   bg: "#054752", fg: "#ffffff", url: "https://www.blablacar.it/" },
  lime:       { name: "Lime",       mark: "lime",  bg: "#00c43a", fg: "#1c1c1e" },
  gtt:        { name: "GTT Torino", mark: "GTT",   bg: "#f39200", fg: "#1c1c1e" },
  actv:       { name: "ACTV Venezia", mark: "ACTV", bg: "#00529b", fg: "#ffffff" }
};
