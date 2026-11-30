/*
 * Script: trip (page PG-22, Edit trip). Shows SPEC-17: one trip's name, way and how often, and deleting it.
 * Reached from "Edit" by the name of a trip on Trips; ?trip= chooses the trip. Uses <page-head> and <trip-edit>.
 */
(function () {
  const P = Proto, E = P.T.trip_edit;
  P.shell();
  const main = document.querySelector("main");
  P.head(main, { back: ["trips.html", E.back], title: E.title });
  const edit = document.createElement("trip-edit");
  edit.setAttribute("trip", P.params.get("trip") || "");
  main.appendChild(edit);
})();
