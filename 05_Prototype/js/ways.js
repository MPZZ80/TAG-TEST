/*
 * Script: ways (page PG-05, Ways). Shows SPEC-08: the search for every way door to door: two addresses, the day, leave
 * after or arrive by, and the means of transport, all included unless some are left out. "Search" opens the ways found
 * on their own page (PG-18, results.html).
 * Uses the components <page-head> and <way-search> (with <mode-picker>).
 */
(function () {
  const P = Proto, W = P.T.ways;

  P.shell();
  const main = document.querySelector("main");
  P.head(main, { back: ["trips.html", P.T.trips.title], title: W.title, intro: W.intro }); // Ways is reached from Trips
  main.appendChild(document.createElement("way-search"));
})();
