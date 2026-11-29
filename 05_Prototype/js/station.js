/*
 * Script: station (page PG-09, Station). Shows SPEC-13: the state of a station at the hour the commuter will be there:
 * parking and bike places, staff, light on the walk, lifts. ?station=ID, by default the first station of the trip.
 * Uses the components <page-head>, <station-state> (with <fact-line>) and <station-lines> (the other stations).
 */
(function () {
  const P = Proto, S = P.T.station;
  const st = DATA.stations.find(function (s) { return s.id === P.params.get("station"); }) || DATA.stations[0];

  P.shell();
  const main = document.querySelector("main");
  P.head(main, { back: ["today.html", S.back], title: st.name, intro: P.fill(S.at_hour, st) });
  const state = document.createElement("station-state");
  state.setAttribute("station", st.id);
  main.appendChild(state);
  const others = document.createElement("station-lines");
  others.setAttribute("exclude", st.id);
  others.setAttribute("heading", S.other_stations);
  main.appendChild(others);
})();
