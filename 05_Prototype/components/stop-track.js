/*
 * Component: <stop-track>
 * Defined in: SPEC-14 (Architecture), used only there
 * Used by: SPEC-14, on Today, on the leg in progress when it has a run (in place of a page of its own, Marco, 2026-11-29)
 * Reads: the leg set with .leg ({run, from, to}); its run in `DATA.runs` as it stands in the scenario; the hour of the
 *   scenario; `DATA.stop` (minutes before the stop the commuter is told)
 * Reacts to: none; a small cursor moves along the stops on its own (simulated), and the warning shows when it is
 *   `warn_before` minutes from the stop
 */
(function () {
  const P = Proto, S = P.T.stop;

  function min(t) { const m = /(\d{1,2}):(\d{2})/.exec(t || ""); return m ? Number(m[1]) * 60 + Number(m[2]) : null; }
  function hhmm(v) { return String(Math.floor(v / 60) % 24).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"); }

  // <stop-track>: the stops still to come to the commuter's stop, as a map app shows them: one under the other on the
  // line of the leg, a delay marked on the name of the stop, and a cursor that moves along them (rules 1-3).
  class StopTrack extends HTMLElement {
    connectedCallback() {
      const leg = this.leg, s = leg && P.runState(leg.run);
      if (!s || !s.run.stops || s.state === "cancelled") return;
      const all = s.run.stops, i0 = Math.max(0, all.findIndex(function (x) { return x.name === leg.from || leg.from.indexOf(x.name) === 0; }));
      let i1 = all.findIndex(function (x) { return x.name === leg.to || leg.to.indexOf(x.name) === 0; });
      if (i1 < 0) i1 = all.length - 1;
      const stops = all.slice(i0, i1 + 1), shift = s.facts.length ? min(s.exp_dep) - min(s.run.dep) : 0;
      const times = stops.map(function (x) { return min(x.time) + shift; });

      this.appendChild(P.el("h4", "", P.fill(S.to_go, { n: stops.length - 1, stop: stops[stops.length - 1].name })));
      const track = this.appendChild(P.el("ol", "stop-track"));
      const rows = stops.map(function (x, n) {
        const li = track.appendChild(P.el("li", n === stops.length - 1 ? "stop-mine" : ""));
        const name = li.appendChild(P.el("span", "stop-name", x.name));
        // A delay is marked on the name of the stop, with the planned time struck through.
        if (shift > 0) name.appendChild(P.el("span", "stop-delay", " " + P.fill(S.delay, { n: shift })));
        const t = li.appendChild(P.el("span", "stop-time"));
        if (shift > 0) { t.appendChild(P.el("s", "muted", x.time)); t.appendChild(document.createTextNode(" ")); }
        t.appendChild(P.el("span", shift > 0 ? "state-late" : "", hhmm(times[n])));
        return li;
      });
      const cursor = track.appendChild(P.el("span", "stop-cursor"));
      cursor.setAttribute("aria-hidden", "true");
      const told = this.appendChild(P.el("p", "notice"));
      told.setAttribute("role", "status");
      told.hidden = true;
      this.appendChild(P.el("p", "meta", P.fill(S.rule, { stop: stops[stops.length - 1].name, before: DATA.stop.warn_before })));

      // Where the cursor is: by the time between two stops; it starts at the hour of the scenario and moves on.
      let now = Math.max(times[0], Math.min(min(P.scenario.now), times[times.length - 1]));
      function place() {
        let k = 0;
        while (k < times.length - 2 && now >= times[k + 1]) k++;
        const span = times[k + 1] - times[k] || 1, f = Math.max(0, Math.min(1, (now - times[k]) / span));
        const a = rows[k].offsetTop + rows[k].offsetHeight / 2, b = rows[k + 1].offsetTop + rows[k + 1].offsetHeight / 2;
        cursor.style.top = (a + (b - a) * f) + "px";
        if (now >= times[times.length - 1] - DATA.stop.warn_before && told.hidden) {
          told.hidden = false;
          told.textContent = P.fill(S.warning, { stop: stops[stops.length - 1].name, n: DATA.stop.warn_before });
        }
      }
      requestAnimationFrame(place);
      // shortcut: the cursor moves by simulated minutes on a timer, not from the real position of the vehicle (OQ-01)
      const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const timer = setInterval(function () {
        if (!this.isConnected || now >= times[times.length - 1]) { clearInterval(timer); return; }
        now = Math.min(now + (still ? 5 : 1), times[times.length - 1]);
        place();
      }.bind(this), still ? 2000 : 600);
    }
  }

  customElements.define("stop-track", StopTrack);
})();
