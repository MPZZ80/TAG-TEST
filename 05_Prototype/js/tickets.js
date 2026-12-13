/*
 * Script: tickets (page PG-07, Tickets). Shows SPEC-10, the tickets held, first: shown in one step, also with no
 * signal, and moved to another run or day up to departure; then adding a ticket bought elsewhere. Below them SPEC-11,
 * the fare that fits the days; with no usual trip, the commuter is led to the set-up.
 * Uses the components <page-head>, <booked-tickets> (the trips with tickets: the mock ones and those booked from Today; ?trip= opens one), <ticket-list> (with <ticket-card> and <ticket-entry>), <fare-advice> and <missing-setup>.
 */
(function () {
  const P = Proto, K = P.T.tickets;

  P.shell();
  const main = document.querySelector("main");
  P.head(main, P.params.get("trip") ? { title: K.title } : { title: K.title, intro: K.intro });
  // The trips with tickets first, each opening its tickets (Marco, 2026-12-14); one trip opened (?trip=), only its tickets.
  const booked = document.createElement("booked-tickets");
  if (P.params.get("trip")) booked.setAttribute("trip", P.params.get("trip"));
  main.appendChild(booked);
  if (P.params.get("trip")) return;
  main.appendChild(document.createElement("ticket-list"));
  if (P.scenario.setup) main.appendChild(document.createElement("fare-advice"));
  else {
    const missing = document.createElement("missing-setup");
    missing.setAttribute("what", "usual_trip"); // set before it is placed: the component reads it when connected
    main.appendChild(missing);
  }
})();
