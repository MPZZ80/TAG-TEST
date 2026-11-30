/*
 * Script: trips (page PG-16, Trips). Shows SPEC-17, the commuter's trips.
 * The free list of trips door to door; the commuter chooses which one to follow today.
 * Uses the components <page-head>, <trip-list> and <first-trip-cta>.
 */
(function () {
  const P = Proto, TR = P.T.trips;

  P.shell();
  const main = document.querySelector("main");
  P.head(main, { title: TR.title, intro: P.scenario.setup ? TR.intro : null });

  if (!P.scenario.setup) {
    const cta = document.createElement("first-trip-cta");
    main.appendChild(cta);
    return;
  }
  // "Add a trip" first, at the top (Marco, 2026-11-30); doors, rules and channels are on the Profile page.
  const add = main.appendChild(P.el("p", "actions"));
  add.appendChild(P.link("setup.html", P.T.trips.add, { step: "trip" })).classList.add("button");
  const list = document.createElement("trip-list");
  list.setAttribute("manage", "");
  main.appendChild(list);
})();
