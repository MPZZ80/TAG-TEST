/*
 * Component: <way-summary>
 * Defined in: SPEC-09 (Architecture), used only there
 * Used by: SPEC-09, on Way detail, floating over the map of the way (<route-map>)
 * Reads: one way of `DATA.ways.search.ways[]`, set with .way; holds <way-chain>
 * Reacts to: the handle "Show the legs" / "Hide the legs", which pulls the card up to show the legs one by one, the map
 *   still visible above, or down again
 */
(function () {
  const P = Proto, TM = P.T.timing;

  function min(t) { const p = t.split(":"); return Number(p[0]) * 60 + Number(p[1]); }
  function hhmm(v) { return String(Math.floor(v / 60) % 24).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"); }

  // <way-summary>: the card over the map: departure, the way as a chain of its means, operators and lines, arrival at the door, total time;
  // pulled up, the legs one by one with their times and the waits between them (rule 6).
  class WaySummary extends HTMLElement {
    connectedCallback() {
      const w = this.way;
      if (!w) return;
      this.className = "card way-summary";
      const handle = this.appendChild(P.el("button", "way-summary-handle"));
      handle.type = "button";
      handle.setAttribute("aria-expanded", "false");
      handle.appendChild(P.el("span", "way-summary-grip"));
      const label = handle.appendChild(P.el("span", "", TM.show_legs));
      const h = Math.floor(w.minutes / 60), m = w.minutes % 60;
      this.appendChild(P.el("p", "way-summary-times", P.fill(TM.summary, { dep: w.dep, arr: w.arr_door,
        minutes: h ? P.fill(P.T.run.alt_duration, { h: h, m: m }) : P.fill(P.T.run.alt_duration_min, { m: m }) })));
      const chain = document.createElement("way-chain");
      chain.legs = w.legs;
      this.appendChild(chain);
      // The legs one by one, with the time each starts and its length; the waits between them.
      const list = this.appendChild(P.el("ol", "way-summary-legs"));
      list.hidden = true;
      let t = min(w.dep);
      w.legs.forEach(function (l) {
        if (l.wait_before) {
          list.appendChild(P.el("li", "muted", P.fill(TM.wait, { n: l.wait_before })));
          t += l.wait_before;
        }
        const li = list.appendChild(P.el("li"));
        li.appendChild(P.el("span", "key key-" + l.mode, l.text));
        li.appendChild(document.createTextNode(" " + (l.minutes ? P.fill(TM.leg_at, { at: hhmm(t), n: l.minutes }) : "")));
        t += l.minutes || 0;
      });
      handle.addEventListener("click", function () {
        const open = list.hidden;
        list.hidden = !open;
        handle.setAttribute("aria-expanded", String(open));
        label.textContent = open ? TM.hide_legs : TM.show_legs;
        this.classList.toggle("way-summary-up", open);
      }.bind(this));
    }
  }

  customElements.define("way-summary", WaySummary);
})();
