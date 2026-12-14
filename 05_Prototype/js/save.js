/*
 * Script: save (page PG-23, Save a trip). Shows SPEC-01: "Save to your trips" of a way opened from Today, and the page of
 * a trip saved, opened from the saved trips in Profile.
 * The way: ?way=&dest= (a way of ways.js, to the destination chosen on Today), or ?trip= (a trip saved).
 * Uses the component <trip-save>, which holds <way-list> and <trip-repeat>. No band: Back and the profile on one row.
 */
(function () {
  const P = Proto;
  P.shell();
  const main = document.querySelector("main");
  main.classList.add("bare");
  const save = document.createElement("trip-save");
  ["way", "trip", "on"].forEach(function (k) { if (P.params.get(k)) save.setAttribute(k, P.params.get(k)); });
  save.setAttribute("to", P.params.get("dest") || "");
  main.appendChild(save);
})();
