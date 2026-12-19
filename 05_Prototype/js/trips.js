/*
 * Script: trips (page PG-16, Trips). Shows SPEC-17, the commuter's trips.
 * The free list of trips door to door; the commuter chooses which one to follow today.
 * Uses the components <page-head>, <next-trip> (the trip under way, only while there is one), <saved-trips> (the trips saved in this browser, first), <trip-list> and <first-trip-cta>;
 *   in the test prototype <saved-trips> alone.
 */
(function () {
  const P = Proto, TR = P.T.trips;

  P.shell();
  const main = document.querySelector("main");
  // The test: the trips saved in this browser, as the saved trips of Profile (Marco, 2026-12-16: "al momento come in saved
  // trips"); Trips is a tab of its own, after Plan.
  if (P.test) {
    main.classList.add("profile-page"); // the look of the saved trips in Profile
    P.head(main, { title: TR.title });
    const saved = document.createElement("saved-trips");
    saved.setAttribute("list", "");
    main.appendChild(saved);
    return;
  }
  // "Add a trip" beside the line under the title, as a small button with a plus (Marco, 2026-11-30), to the search of
  // Trips: a trip is made only by saving a way found (Marco, 2026-12-14, no set-up); doors, rules and
  // channels are on the Profile page.
  // The trips saved in this browser (Search a destination, "Save to your trips"), first: they were only in Profile (Marco, 2026-12-18).
  // With the mock trips listed (scenarios set up), the saved copy of the usual one is left out: it is in the list already.
  const skip = P.scenario.setup ? DATA.profile.trips.map(function (t) { return t.id; }) : [];
  const mine = P.savedTrips().some(function (t) { return skip.indexOf(t.id) === -1; });
  const active = P.travelDay && P.activeTrip();
  const any = P.scenario.setup || mine || active;
  P.head(main, { title: TR.title, intro: any ? TR.intro : null, action: any ? ["today.html", TR.add, {}, "plus"] : null });
  // The trip under way, first, as on the map of Plan: the way back into it (Marco, 2026-12-19).
  if (active) main.appendChild(document.createElement("next-trip"));
  if (mine) {
    const saved = document.createElement("saved-trips");
    saved.setAttribute("list", "");
    saved.skip = skip;
    main.appendChild(saved);
  }

  if (!P.scenario.setup) {
    if (mine || active) return;
    const cta = document.createElement("first-trip-cta");
    main.appendChild(cta);
    return;
  }
  const list = document.createElement("trip-list");
  list.setAttribute("manage", "");
  main.appendChild(list);
})();
