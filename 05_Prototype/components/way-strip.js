/*
 * Component: <way-strip>
 * Defined in: SPEC-08 (Architecture)
 * Used by: SPEC-08 (in each row of <way-results>, on the time axis, under <way-chain>)
 * Reads: the legs of a way, `[{mode, text, minutes, wait_before}]`, set on `.legs`
 * Reacts to: none
 */
(function () {
  const P = Proto;
  const CLOCK = '<svg viewBox="0 0 24 24" class="wait-icon" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';

  // <way-strip>: the way as one row of segments, one per leg in the colour of its means, each as long as the leg takes,
  // the waits between legs in grey, with a clock and their minutes (06_Design/Style.md, timeline; SPEC-08 rule 10). Legs with no minutes share the row.
  class WayStrip extends HTMLElement {
    connectedCallback() {
      this.setAttribute("role", "list");
      (this.legs || []).forEach(function (l) {
        // A wait: a clock and its minutes, in grey (Marco, 2026-11-30).
        if (l.wait_before) {
          const wait = this.appendChild(P.el("span", "key key-wait"));
          wait.style.flex = l.wait_before + " 1 0";
          wait.setAttribute("aria-hidden", "true");
          wait.innerHTML = CLOCK;
          wait.appendChild(document.createTextNode(P.fill(P.T.ways.wait_min, { n: l.wait_before })));
        }
        const seg = this.appendChild(P.el("span", "key key-" + l.mode, l.text));
        seg.setAttribute("role", "listitem");
        if (l.minutes) seg.style.flex = l.minutes + " 1 0";
      }, this);
    }
  }

  customElements.define("way-strip", WayStrip);
})();
