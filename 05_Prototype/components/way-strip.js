/*
 * Component: <way-strip>
 * Defined in: SPEC-08 (Architecture)
 * Used by: SPEC-08 (in each row of <way-results>, on the time axis), SPEC-09 (in <way-summary> on Way detail)
 * Reads: the legs of a way, `[{mode, text, minutes, wait_before}]`, set on `.legs`
 * Reacts to: none
 */
(function () {
  const P = Proto;

  // <way-strip>: the way as one row of segments, one per leg in the colour of its means, each as long as the leg takes,
  // the waits between legs in grey (06_Design/Style.md, timeline; SPEC-08 rule 10). Legs with no minutes share the row.
  class WayStrip extends HTMLElement {
    connectedCallback() {
      this.setAttribute("role", "list");
      (this.legs || []).forEach(function (l) {
        if (l.wait_before) {
          const wait = this.appendChild(P.el("span", "key key-wait"));
          wait.style.flex = l.wait_before + " 1 0";
          wait.setAttribute("aria-hidden", "true");
        }
        const seg = this.appendChild(P.el("span", "key key-" + l.mode, l.text));
        seg.setAttribute("role", "listitem");
        if (l.minutes) seg.style.flex = l.minutes + " 1 0";
      }, this);
    }
  }

  customElements.define("way-strip", WayStrip);
})();
