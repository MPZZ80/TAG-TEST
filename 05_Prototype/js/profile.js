/*
 * Script: profile (page PG-21, Profile). Shows SPEC-01, everything entered at registration and the trips saved.
 * Reached from the profile icon at the top right of every page. Uses the components <page-head>, <saved-trips> and <profile-summary>.
 * ?show=trips: the saved trips one by one, from "Manage" of Saved trips (Marco, 2026-12-14), with Back to Profile.
 */
(function () {
  const P = Proto;
  P.shell();
  const main = document.querySelector("main");
  const trips = document.createElement("saved-trips");
  main.classList.add("profile-page"); // no dark line under the title, and room before the first card (Marco, 2026-12-14)
  if (P.params.get("show") === "trips") {
    P.head(main, { back: ["profile.html", P.fill(P.T.setup.back_to, { name: P.T.profile.title })], title: P.T.today.saved_trips });
    trips.setAttribute("list", "");
    main.appendChild(trips);
    return;
  }
  // "← Back" to the page Profile was opened from (Marco, 2026-12-14), kept for the visit while its own pages (Saved
  // trips, a card's Manage) are opened and closed; Plan (the map) when not known.
  const KEY = "commute.profile_from";
  try {
    const ref = document.referrer && new URL(document.referrer);
    const file = ref && ref.origin === location.origin && ref.pathname.split("/").pop();
    if (file && file !== "profile.html" && file !== "welcome.html") sessionStorage.setItem(KEY, JSON.stringify({ file: file, q: Object.fromEntries(ref.searchParams) }));
  } catch (e) {}
  let from = null;
  try { from = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}
  if (!from) from = { file: "today.html", q: {} };
  P.head(main, { back: [from.file, P.T.setup.back, from.q], title: P.T.profile.title }); // no line under the title (Marco, 2026-12-14)
  main.appendChild(trips); // the trips saved from Today, first (Marco, 2026-12-13), as a count with "Manage"
  main.appendChild(document.createElement("profile-summary"));
})();
