/*
 * Script: tickets (page PG-07, Tickets). Shows SPEC-10, the trips with their tickets, first: each ticket shown in one
 * step, also with no signal. Nothing else (Marco, 2026-12-14): no moving or entering tickets, no "find a way and book
 * it", no claims link, no fare that fits the days, no "Missing: usual trip".
 * Uses the components <page-head> and <booked-tickets> (the trips with tickets: the mock ones and those booked from Today; ?trip= opens one).
 */
(function () {
  const P = Proto, K = P.T.tickets;

  P.shell();
  const main = document.querySelector("main");
  P.head(main, { title: K.title }); // no subtitle (Marco, 2026-12-14)
  // The trips with tickets first, each opening its tickets (Marco, 2026-12-14), under no other title, or how to have one (2026-12-19); one trip opened (?trip=), only its tickets.
  const booked = document.createElement("booked-tickets");
  if (P.params.get("trip")) booked.setAttribute("trip", P.params.get("trip"));
  main.appendChild(booked);
})();
