/*
 * Script: alerts (page PG-13, Alerts). Shows SPEC-03, alerts on the usual trip.
 * The settings, the alerts sent today and the works and strikes announced; the messages themselves are on the lock screen.
 * Uses the components <page-head>, <first-trip-cta>, <alert-settings>, <alert-log> and <announced-list>.
 */
(function () {
  const P = Proto, A = P.T.alerts;

  P.shell();
  const main = document.querySelector("main");
  // The test: the notifications of the trip under way (Marco, 2026-12-14).
  if (P.test) {
    document.title = A.test_title;
    P.head(main, { title: A.test_title });
    main.appendChild(document.createElement("trip-notices"));
    return;
  }
  const setup = P.scenario.setup;
  P.head(main, { title: A.title, notes: setup ? [
    ["", P.fill(A.for_trip, { trip: P.followedTrip().name, days: P.repeatText(P.followedTrip().repeat) })],
    ["notice", DATA.profile.channels.length ? null : A.no_channel]
  ] : [] });

  // No usual trip or no days of travel: no alert can be sent (SPEC-03, When things go wrong).
  if (!setup) {
    main.appendChild(document.createElement("first-trip-cta")); // to the search: no set-up (Marco, 2026-12-14)
    return;
  }
  ["alert-settings", "alert-log", "announced-list"].forEach(function (tag) {
    main.appendChild(document.createElement(tag));
  });
})();
