/*
 * Component: <trip-notices>
 * Defined in: SPEC-01 (Architecture, the test prototype)
 * Used by: Notifications (alerts.html) of the test prototype, and Alerts where nothing is set up (`Proto.drill`, 2026-12-18)
 * Reads: the trip under way (`Proto.activeTrip()`) and the leg cancelled on it
 * Reacts to: "trip-problem" (drawn again); tapping a notification, which opens the trip of today on that leg
 *
 * The notifications of the trip under way (Marco, 2026-12-14): "On your trip to <destination>", the time and what
 * happened ("Bus 56 cancelled"), which opens the trip of today scrolled to that leg (save.html?trip=active&on=&leg=).
 * Opening the page reads them: the red dot on the bell goes.
 */
(function () {
  const P = Proto, A = P.T.alerts;

  class TripNotices extends HTMLElement {
    connectedCallback() {
      const self = this;
      function draw() {
        self.textContent = "";
        const act = P.activeTrip();
        const w = act && act.cancelled != null && DATA.ways.search.ways.find(function (x) { return x.id === act.way; });
        const l = w && w.legs[act.cancelled], p = l && P.legProblem(l, act.cancelled, w.legs);
        if (!p) { self.appendChild(P.el("p", "muted", A.none_yet)); return; }
        if (!act.seen) { act.seen = true; P.setActive(act); document.dispatchEvent(new CustomEvent("trip-seen")); }
        const a = self.appendChild(P.link("save.html", "", { trip: "active", on: DATA.clock.iso, leg: act.cancelled }));
        a.className = "card notice-card";
        a.appendChild(P.el("p", "meta", new Date(act.problem_at || Date.now()).toTimeString().slice(0, 5)));
        a.appendChild(P.el("h2", "", P.fill(A.on_trip, { to: act.dest.split(",")[0] })));
        const warn = a.appendChild(P.el("p", "leg-alert"));
        warn.insertAdjacentHTML("afterbegin", P.icon("alert"));
        warn.appendChild(P.el("span", "", p.text));
      }
      draw();
      document.addEventListener("trip-problem", draw);
    }
  }

  customElements.define("trip-notices", TripNotices);
})();
