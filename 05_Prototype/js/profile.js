/*
 * Script: profile (page PG-21, Profile). Shows SPEC-01, everything entered at registration and in the set-up.
 * Reached from the profile icon at the top right of every page. Uses the components <page-head>, <saved-trips> and <profile-summary>.
 */
(function () {
  const P = Proto;
  P.shell();
  const main = document.querySelector("main");
  P.head(main, { title: P.T.profile.title, intro: P.T.profile.intro });
  main.appendChild(document.createElement("saved-trips")); // the trips saved from Today, first (Marco, 2026-12-13)
  main.appendChild(document.createElement("profile-summary"));
})();
