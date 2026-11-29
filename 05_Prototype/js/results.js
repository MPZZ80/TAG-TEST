/*
 * Script: results (page PG-18, Ways found). Shows SPEC-08: the ways found for the search of the Ways page or of Today,
 * one compact row each, the best for the commuter first; each row opens its Way detail.
 * The search arrives in the address (?from=&to=&when=&time=&exclude=). Uses the components <page-head> and <way-results>.
 */
(function () {
  const P = Proto, W = P.T.ways, q = DATA.ways.search, g = function (k) { return P.params.get(k); };
  const search = { from: g("from") || "", to: g("to") || "", when: g("when") || q.when, time: g("time") || q.time, exclude: g("exclude") || "" };
  const from = search.from || P.doorName(q.from), to = search.to || P.doorName(q.to);

  P.shell();
  const main = document.querySelector("main");
  // Places other than the mock ones are shown in the head, but the ways are those of the mock data (not kept).
  const moved = (search.from && search.from !== P.doorName(q.from)) || (search.to && search.to !== P.doorName(q.to));
  P.head(main, {
    back: ["ways.html", W.change_search, search],
    title: W.results_title,
    intro: P.fill(W.results_head, { from: from, to: to, day: q.day, when: W.when[search.when], time: search.time }),
    notes: moved ? [["meta", W.not_kept]] : []
  });
  main.appendChild(document.createElement("way-results"));
})();
