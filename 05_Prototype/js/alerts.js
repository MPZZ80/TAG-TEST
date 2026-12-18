/*
 * Script: alerts (page PG-13, Alerts). Shows SPEC-03, alerts on the usual trip.
 * Only the news, one card each (Marco, 2026-12-18); the settings are on Profile, Notifications (welcome.html?edit=notify).
 * Uses the components <page-head>, <first-trip-cta> and <announced-list>.
 */
(function () {
  const P = Proto, A = P.T.alerts;

  P.shell();
  const main = document.querySelector("main");
  // The test: the notifications of the trip under way (Marco, 2026-12-14).
  // Also where nothing is set up (the drill, Marco, 2026-12-18), under the title Alerts.
  if (P.drill) {
    const title = P.test ? A.test_title : A.title;
    document.title = title;
    P.head(main, { title: title });
    main.appendChild(document.createElement("trip-notices"));
    return;
  }
  const setup = P.scenario.setup;
  P.head(main, { title: A.title });

  // No usual trip or no days of travel: no alert can be sent (SPEC-03, When things go wrong).
  if (!setup) {
    main.appendChild(document.createElement("first-trip-cta")); // to the search: no set-up (Marco, 2026-12-14)
    return;
  }
  main.appendChild(document.createElement("announced-list"));
})();
