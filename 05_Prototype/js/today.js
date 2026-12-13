/*
 * Script: today (page PG-01, Today, the start page). Shows SPEC-04, the trip of the day; with nothing set up,
 * the start page of SPEC-01: the map around the commuter with From, To and Search (no trip in progress).
 * Uses the components <home-map> and <quick-search> (nothing set up), <page-head>, <today-trip> (with <share-updates> in the box of the arrival),
 * <trip-list> and <first-trip-cta>.
 * Above the trip, only the day of the next trip on a day with no travel; the news of a run is on its leg.
 */
(function () {
  const P = Proto, TD = P.T.today;

  P.shell();
  const main = document.querySelector("main");
  if (!P.travelDay) document.title = TD.title_off; // the page is the next trip on a day with no travel (SPEC-04)

  // No trip in progress (for now: nothing set up, as at the end of the registration): the map around the commuter,
  // From, To and Search over it, nothing else (Marco, 2026-12-13); the title for screen readers only.
  if (!P.scenario.setup) {
    document.title = TD.home_title;
    main.classList.add("home");
    main.appendChild(P.el("h1", "visually-hidden", TD.home_title));
    main.appendChild(document.createElement("home-map"));
    main.appendChild(document.createElement("quick-search"));
    return;
  }

  // Not a travel day: the trip shown is the next travel day's, headed by when it is (SPEC-04, When things go wrong).
  const next = !P.travelDay ? P.nextTravelDay() : null;
  P.head(main, { title: P.travelDay ? TD.title : TD.title_off,
    notes: next ? [["state", P.fill(TD.next_trip, { weekday: next.weekday, date: next.date, when: next.n === 1 ? TD.tomorrow : P.fill(TD.in_days, next) })]] : [] });

  // Nothing in front of the trip: it comes first, leg by leg; the other trips under it, in a section of their own (SPEC-17).
  const followed = P.followedTrip();
  const trip = document.createElement("today-trip");
  trip.setAttribute("trip", followed.id);
  main.appendChild(trip);
  const others = document.createElement("trip-list");
  others.setAttribute("heading", P.T.run.other_trips);
  others.setAttribute("exclude", followed.id);
  main.appendChild(others);
})();
