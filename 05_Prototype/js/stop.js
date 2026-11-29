/*
 * Script: stop (page PG-10, Stop). Shows SPEC-14: told when the stop is approaching. The leg is ?trip=&leg=, or the leg
 * in progress of the trip of today, or the next leg with a run; its stop to get off comes from the trip.
 * Uses the components <page-head>, <stop-watch> and <first-trip-cta>.
 */
(function () {
  const P = Proto, S = P.T.stop;

  P.shell();
  const main = document.querySelector("main");
  P.head(main, { back: ["today.html", P.T.run.back_today], title: S.title, intro: S.intro });
  if (!P.scenario.setup) { main.appendChild(document.createElement("first-trip-cta")); return; }
  const trip = P.trip(P.params.get("trip")) || P.followedTrip();
  const states = P.legStates(trip.legs);
  let n = parseInt(P.params.get("leg"), 10) - 1;
  if (!(n >= 0 && trip.legs[n] && trip.legs[n].run)) {
    // the leg in progress if it has a run, otherwise the next leg with a run
    n = trip.legs.findIndex(function (l, i) { return l.run && states[i] !== "done"; });
  }
  const watch = document.createElement("stop-watch");
  watch.leg = trip.legs[n];
  if (n >= 0 && states[n] !== "active") main.appendChild(P.el("p", "meta", S.not_yet));
  main.appendChild(watch);
})();
