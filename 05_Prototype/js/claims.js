/*
 * Script: claims (page PG-08, Claims). Shows SPEC-12: the past trips with a delay; "Ask for compensation" only on those
 * whose delay meets the conditions of their operator; it opens the conditions, and the way to the operator's website.
 * Uses the components <page-head> and <claim-list> (with <claim-conditions>).
 */
(function () {
  const P = Proto, C = P.T.claim;

  P.shell();
  const main = document.querySelector("main");
  P.head(main, { back: ["tickets.html", C.back], title: C.title, intro: C.intro });
  main.appendChild(document.createElement("claim-list"));
})();
