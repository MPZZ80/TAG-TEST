/*
 * Component: <stop-track>
 * Defined in: SPEC-14 (Architecture), used only there
 * Used by: SPEC-14, on Today, on the leg in progress when it has a run (in place of a page of its own, Marco, 2026-11-29)
 * Reads: the leg set with .leg ({run, from, to}); its run in `DATA.runs` as it stands in the scenario; the hour of the
 *   scenario; `DATA.stop` (minutes before the stop the commuter is told)
 * Reacts to: the chevron of "N stops to <stop>", which opens and closes the stops; a small cursor moves along them on
 *   its own (simulated), and each stop ahead counts down its minutes ("in 5 mins"). The warning itself is only a message
 *   on the lock screen (`notifications.stop`)
 */
(function () {
  const P = Proto, S = P.T.stop;

  function min(t) { const m = /(\d{1,2}):(\d{2})/.exec(t || ""); return m ? Number(m[1]) * 60 + Number(m[2]) : null; }
  function hhmm(v) { return String(Math.floor(v / 60) % 24).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"); }

  // <stop-track>: the stops still to come to the commuter's stop, as a map app shows them: one under the other on the
  // line of the leg, a delay marked on the name of the stop, the minutes to each stop, and a cursor that moves along
  // them (rules 1-3). Closed under a chevron until opened.
  class StopTrack extends HTMLElement {
    connectedCallback() {
      const leg = this.leg, s = leg && P.runState(leg.run);
      if (!s || !s.run.stops || s.state === "cancelled") return;
      const all = s.run.stops, i0 = Math.max(0, all.findIndex(function (x) { return x.name === leg.from || leg.from.indexOf(x.name) === 0; }));
      let i1 = all.findIndex(function (x) { return x.name === leg.to || leg.to.indexOf(x.name) === 0; });
      if (i1 < 0) i1 = all.length - 1;
      const stops = all.slice(i0, i1 + 1), shift = s.facts.length ? min(s.exp_dep) - min(s.run.dep) : 0;
      const times = stops.map(function (x) { return min(x.time) + shift; });

      const box = this.appendChild(P.el("details", "stop-box"));
      box.appendChild(P.el("summary", "", P.fill(S.to_go, { n: stops.length - 1, stop: stops[stops.length - 1].name })));
      const track = box.appendChild(P.el("ol", "stop-track"));
      const rows = stops.map(function (x, n) {
        const li = track.appendChild(P.el("li", n === stops.length - 1 ? "stop-mine" : ""));
        const name = li.appendChild(P.el("span", "stop-name", x.name));
        // A delay is marked on the name of the stop, with the planned time struck through.
        if (shift > 0) name.appendChild(P.el("span", "stop-delay", " " + P.fill(S.delay, { n: shift })));
        const t = li.appendChild(P.el("span", "stop-time"));
        if (shift > 0) { t.appendChild(P.el("s", "muted", x.time)); t.appendChild(document.createTextNode(" ")); }
        t.appendChild(P.el("span", shift > 0 ? "state-late" : "", hhmm(times[n])));
        li.countdown = t.appendChild(P.el("span", "stop-countdown"));
        return li;
      });
      const cursor = track.appendChild(P.el("span", "stop-cursor"));
      cursor.setAttribute("aria-hidden", "true");
      box.appendChild(P.el("p", "meta", P.fill(S.rule, { stop: stops[stops.length - 1].name, before: DATA.stop.warn_before })));

      // Where the cursor is: by the time between two stops; it starts at the hour of the scenario and moves on.
      let now = Math.max(times[0], Math.min(min(P.scenario.now), times[times.length - 1]));
      function place() {
        let k = 0;
        while (k < times.length - 2 && now >= times[k + 1]) k++;
        const span = times[k + 1] - times[k] || 1, f = Math.max(0, Math.min(1, (now - times[k]) / span));
        const a = rows[k].offsetTop + rows[k].offsetHeight / 2, b = rows[k + 1].offsetTop + rows[k + 1].offsetHeight / 2;
        cursor.style.top = (a + (b - a) * f) + "px";
        // The minutes to each stop still ahead; a stop passed has none.
        rows.forEach(function (li, n) {
          const left = times[n] - now;
          li.classList.toggle("stop-passed", left < 0);
          li.countdown.textContent = left < 0 ? "" : left === 0 ? " · " + S.now : " · " + P.fill(S.in_mins, { n: left });
        });
      }
      requestAnimationFrame(place);
      box.addEventListener("toggle", place); // the rows have a place on the page only once opened
      // shortcut: the cursor moves by simulated minutes on a timer, not from the real position of the vehicle (OQ-01)
      // With reduced motion asked, nothing moves on its own: the cursor stays at the hour of the scenario (WCAG 2.2.2;
      // Marco, 2026-11-30, Doubt 11 of the accessibility report).
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const timer = setInterval(function () {
        if (!this.isConnected || now >= times[times.length - 1]) { clearInterval(timer); return; }
        now = Math.min(now + 1, times[times.length - 1]);
        place();
      }.bind(this), 600);
    }
  }

  customElements.define("stop-track", StopTrack);
})();
