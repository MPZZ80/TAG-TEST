/*
 * Component: <mode-picker>
 * Defined in: SPEC-08 (Architecture)
 * Used by: SPEC-08 (in <way-search>), SPEC-01 (Initial set-up, the trip step)
 * Reads: `DATA.modes`, three groups of means; the means left out, from the attribute `exclude` (ids separated by commas)
 * Reacts to: tapping a means, which leaves it out or takes it back; a group's own checkbox, which takes in or leaves out
 *   all its means; "Include all". Sends "modes-change" with the ids left out. `.excluded` gives the ids left out
 */
(function () {
  const P = Proto, W = P.T.ways;

  // <mode-picker>: the means of transport in three groups, public transport, cars and scooters, bikes and e-scooters,
  // each means a chip, all included; one tapped is left out (SPEC-08 rule 9; Marco, 2026-11-29).
  class ModePicker extends HTMLElement {
    connectedCallback() {
      const self = this;
      const out = (this.getAttribute("exclude") || "").split(",").filter(Boolean);
      const box = this.appendChild(P.el("fieldset", "modes"));
      box.appendChild(P.el("legend", "", W.modes));
      box.appendChild(P.el("p", "meta", W.modes_hint));
      const inputs = [];
      DATA.modes.forEach(function (g) {
        const group = box.appendChild(P.el("fieldset", "mode-group"));
        // The group's own checkbox, in its legend: on when every means of the group is on.
        const legend = group.appendChild(P.el("legend")).appendChild(P.el("label"));
        const all = legend.appendChild(P.el("input"));
        all.type = "checkbox";
        legend.appendChild(document.createTextNode(" " + g.name));
        if (g.note) group.appendChild(P.el("p", "meta", g.note));
        const chips = group.appendChild(P.el("div", "chips"));
        const mine = g.modes.map(function (m) {
          const l = chips.appendChild(P.el("label", "chip"));
          const i = l.appendChild(P.el("input"));
          i.type = "checkbox";
          i.value = m.id;
          i.checked = out.indexOf(m.id) === -1;
          l.appendChild(P.el("span", "", m.name));
          if (m.examples) l.appendChild(P.el("span", "chip-note", m.examples));
          i.addEventListener("change", changed);
          inputs.push(i);
          return i;
        });
        function sync() {
          const on = mine.filter(function (i) { return i.checked; }).length;
          all.checked = on === mine.length;
          all.indeterminate = on > 0 && on < mine.length;
        }
        all.addEventListener("change", function () { mine.forEach(function (i) { i.checked = all.checked; }); changed(); });
        group.addEventListener("change", sync);
        self.addEventListener("modes-sync", sync);
        sync();
      });
      const every = box.appendChild(P.el("button", "", W.modes_all));
      every.type = "button";
      every.addEventListener("click", function () { inputs.forEach(function (i) { i.checked = true; }); changed(); });
      function changed() {
        self.dispatchEvent(new CustomEvent("modes-sync"));
        self.dispatchEvent(new CustomEvent("modes-change", { bubbles: true, detail: { excluded: self.excluded } }));
      }
      this._inputs = inputs;
    }

    get excluded() {
      return (this._inputs || []).filter(function (i) { return !i.checked; }).map(function (i) { return i.value; });
    }
  }

  customElements.define("mode-picker", ModePicker);
})();
