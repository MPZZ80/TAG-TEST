/*
 * Component: <stop-line>
 * Defined in: SPEC-14 (Architecture)
 * Used by: SPEC-14, on Today, on the leg in progress when it has a run
 * Reads: the trip id and leg number (attributes `trip`, `leg`) and the leg set with .leg; `DATA.stop`
 * Reacts to: tapping the line, which opens the Stop page for that leg
 */
(function () {
  const P = Proto, S = P.T.stop;

  // <stop-line>: while the trip is under way, a line on the leg in progress: where the commuter gets off and when they
  // will be told; it leads to the Stop page.
  class StopLine extends HTMLElement {
    connectedCallback() {
      const leg = this.leg;
      if (!leg) return;
      const p = this.appendChild(P.el("p"));
      p.appendChild(P.link("stop.html", P.fill(S.line, { stop: leg.to, n: DATA.stop.warn_before }), { trip: this.getAttribute("trip"), leg: this.getAttribute("leg") }));
    }
  }

  customElements.define("stop-line", StopLine);
})();
