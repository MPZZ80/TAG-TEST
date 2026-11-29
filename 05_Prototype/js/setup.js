/*
 * Script: setup (page PG-15, Set-up). Shows SPEC-01, the initial set-up: doors, trip (means, search, the way chosen),
 * how often it is made, own rules, needs, channels, position, and what was set. Every step can be skipped.
 * Uses the components <page-head> and <setup-flow> (with <mode-picker>, <way-results> and <trip-repeat>).
 */
(function () {
  const P = Proto, S = P.T.setup;

  P.shell();
  const main = document.querySelector("main");
  P.head(main, { title: S.title, intro: S.intro });
  main.appendChild(document.createElement("setup-flow"));
})();
