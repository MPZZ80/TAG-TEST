/*
 * Script: trips (page PG-16, Trips). Shows SPEC-17, the commuter's trips.
 * The free list of trips door to door; the commuter chooses which one to follow today.
 * Uses the components <page-head>, <trip-list> and <first-trip-cta>.
 */
(function () {
  const P = Proto, TR = P.T.trips;

  P.shell();
  const main = document.querySelector("main");
  // "Add a trip" beside the line under the title, as a small button with a plus (Marco, 2026-11-30), to the search of
  // Trips: a trip is made only by saving a way found (Marco, 2026-12-14, no set-up); doors, rules and
  // channels are on the Profile page.
  P.head(main, { title: TR.title, intro: P.scenario.setup ? TR.intro : null, action: P.scenario.setup ? ["today.html", TR.add, {}, "plus"] : null });

  if (!P.scenario.setup) {
    const cta = document.createElement("first-trip-cta");
    main.appendChild(cta);
    return;
  }
  const list = document.createElement("trip-list");
  list.setAttribute("manage", "");
  main.appendChild(list);
})();
