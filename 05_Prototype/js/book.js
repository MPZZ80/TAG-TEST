/*
 * Script: book (page PG-24, Book a trip). Shows SPEC-01: "Book for <price>" of a way opened from Today: what is booked,
 * leg by leg, with its estimated price, the payment method, "Confirm and pay"; then booked, and the tickets in Tickets.
 * The way: ?way=&dest= (a way of ways.js, to the destination chosen on Today).
 * Uses the component <trip-book>, which holds <way-list>. No band: Back and the profile on one row.
 */
(function () {
  const P = Proto;
  P.shell();
  const main = document.querySelector("main");
  main.classList.add("bare");
  const book = document.createElement("trip-book");
  book.setAttribute("way", P.params.get("way") || "");
  book.setAttribute("to", P.params.get("dest") || "");
  main.appendChild(book);
})();
