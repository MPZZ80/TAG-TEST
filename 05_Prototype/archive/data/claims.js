/*
 * Dataset: claims
 * What it holds: the commuter's past trips with their real delay, and the compensation conditions of each operator
 *   (SPEC-12). The product is taken to have the conditions of every operator (Marco, 2026-11-29); a trip whose delay
 *   meets its operator's conditions shows "Ask for compensation", which explains the conditions and leads to the
 *   operator's own website, where the request is made.
 * Used by: claims.html (<claim-list>, <claim-conditions>)
 * Fields: operators[{id, name, rules[{from_minutes, share}], conditions[], site}],
 *   trips[{id, date, run, operator, delay, delay_source, ticket, seller, price}]
 * Source: mock; the rules follow the usual ones of rail operators, not a real tariff.
 * Updated: 2026-11-29
 */
window.DATA = window.DATA || {};
DATA.claims = {
  operators: [
    { id: "national", name: "National rail operator", site: "the National rail operator's website",
      rules: [{ from_minutes: 30, share: "25%" }, { from_minutes: 60, share: "50%" }],
      conditions: ["Ask within 12 months of the trip.", "Have the ticket code at hand.", "Not for delays announced before you bought the ticket.",
        "A ticket bought from a seller is claimed from the operator too."] },
    { id: "private", name: "Private rail operator", site: "the Private rail operator's website",
      rules: [{ from_minutes: 60, share: "25%" }, { from_minutes: 120, share: "50%" }],
      conditions: ["Ask within 12 months of the trip.", "Have the ticket code at hand.", "Paid as a voucher, or as money if you ask for it."] }
  ],
  trips: [
    { id: "P1", date: "Thursday 12 Nov", run: "High-speed 9722, 17:35", operator: "national", delay: 34, delay_source: "operator, confirmed",
      ticket: "HS9722-12NOV-3-2A", seller: "Ticket seller", price: 32.90 }, // bought from a seller: claimed from the operator (OQ-27)
    { id: "P2", date: "Wednesday 11 Nov", run: "High-speed 9707, 07:45", operator: "national", delay: 12, delay_source: "operator, confirmed",
      ticket: "HS9707-11NOV-1-8D", seller: "National rail operator", price: 32.90 },
    { id: "P3", date: "Thursday 5 Nov", run: "Italo 8920, 18:40", operator: "private", delay: 42, delay_source: "operator, confirmed",
      ticket: "IT8920-05NOV-7-12", seller: "Private rail operator", price: 29.70 }, // late, but under this operator's 60 minutes
    { id: "P4", date: "Tuesday 3 Nov", run: "High-speed 9707, 07:45", operator: "national", delay: 65, delay_source: "operator, confirmed",
      ticket: "HS9707-03NOV-1-8D", seller: "National rail operator", price: 32.90 }
  ]
};
