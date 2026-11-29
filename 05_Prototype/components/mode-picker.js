/*
 * Component: <mode-picker>
 * Defined in: SPEC-08 (Architecture)
 * Used by: SPEC-08 (in <way-search>), SPEC-01 (Initial set-up, the trip step)
 * Reads: `DATA.modes`, three groups of means; the means left out, from the attribute `exclude` (ids separated by commas)
 * Reacts to: tapping a group, which takes in or leaves out all its means; "Details" under a group, which opens its means,
 *   each of which can be left out on its own; "Include all". Sends "modes-change" with the ids left out.
 *   `.excluded` gives the ids left out
 */
(function () {
  const P = Proto, W = P.T.ways;

  // <mode-picker>: only the three groups are shown, public transport, cars, bikes and scooters, each a chip that can be
  // turned on or off; its means are under "Details", to leave out one at a time (SPEC-08 rule 9; Marco, 2026-11-29).
  class ModePicker extends HTMLElement {
    connectedCallback() {
      const self = this;
      const out = (this.getAttribute("exclude") || "").split(",").filter(Boolean);
      const box = this.appendChild(P.el("fieldset", "modes"));
      box.appendChild(P.el("legend", "", W.modes));
      box.appendChild(P.el("p", "meta", W.modes_hint));
      const groups = box.appendChild(P.el("div", "chips"));
      const inputs = [];
      const syncs = [];
      DATA.modes.forEach(function (g) {
        // The group, as a chip: on when any of its means is on; "partly" when some are left out.
        const chip = groups.appendChild(P.el("label", "chip chip-group"));
        const all = chip.appendChild(P.el("input"));
        all.type = "checkbox";
        chip.appendChild(P.el("span", "", g.name));
        const part = chip.appendChild(P.el("span", "chip-note"));
        // Its means, under "Details".
        const details = box.appendChild(P.el("details", "mode-details"));
        details.appendChild(P.el("summary", "", P.fill(W.modes_details, { group: g.name })));
        if (g.note) details.appendChild(P.el("p", "meta", g.note));
        const chips = details.appendChild(P.el("div", "chips"));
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
          all.checked = on > 0;
          part.textContent = on > 0 && on < mine.length ? P.fill(W.modes_partly, { on: on, all: mine.length }) : "";
        }
        all.addEventListener("change", function () { mine.forEach(function (i) { i.checked = all.checked; }); changed(); });
        syncs.push(sync);
        sync();
      });
      const every = box.appendChild(P.el("button", "", W.modes_all));
      every.type = "button";
      every.addEventListener("click", function () { inputs.forEach(function (i) { i.checked = true; }); changed(); });
      function changed() {
        syncs.forEach(function (f) { f(); });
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
