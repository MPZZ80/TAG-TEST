/*
 * Script: tickets (page PG-07, Tickets). Shows SPEC-10, the tickets held, first: shown in one step, also with no
 * signal, and moved to another run or day up to departure; then adding a ticket bought elsewhere. Below them SPEC-11,
 * the fare that fits the days; with no usual trip, the commuter is led to the set-up.
 * Uses the components <page-head>, <booked-tickets> (the trips booked from Today, SPEC-01), <ticket-list> (with <ticket-card> and <ticket-entry>), <fare-advice> and <missing-setup>.
 */
(function () {
  const P = Proto, K = P.T.tickets;

  P.shell();
  const main = document.querySelector("main");
  P.head(main, { title: K.title, intro: K.intro });
  main.appendChild(document.createElement("booked-tickets")); // booked in the product, from a way of Today
  main.appendChild(document.createElement("ticket-list"));
  if (P.scenario.setup) main.appendChild(document.createElement("fare-advice"));
  else {
    const missing = document.createElement("missing-setup");
    missing.setAttribute("what", "usual_trip"); // set before it is placed: the component reads it when connected
    main.appendChild(missing);
  }
})();
