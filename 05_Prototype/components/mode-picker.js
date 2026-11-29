/*
 * Component: <mode-picker>
 * Defined in: SPEC-08 (Architecture)
 * Used by: SPEC-08 (in <way-search>), SPEC-01 (Initial set-up, the trip step)
 * Reads: `DATA.modes`; the means left out, from the attribute `exclude` (ids separated by commas)
 * Reacts to: tapping a means, which leaves it out or takes it back; "Include all". Sends "modes-change" with the ids left out.
 *   `.excluded` gives the ids left out
 */
(function () {
  const P = Proto, W = P.T.ways;

  // <mode-picker>: every means of transport as a chip, all included; one tapped is left out (SPEC-08 rule 11).
  class ModePicker extends HTMLElement {
    connectedCallback() {
      const self = this;
      const out = (this.getAttribute("exclude") || "").split(",").filter(Boolean);
      const box = this.appendChild(P.el("fieldset", "modes"));
      box.appendChild(P.el("legend", "", W.modes));
      box.appendChild(P.el("p", "meta", W.modes_hint));
      const chips = box.appendChild(P.el("div", "chips"));
      const inputs = DATA.modes.map(function (m) {
        const l = chips.appendChild(P.el("label", "chip"));
        const i = l.appendChild(P.el("input"));
        i.type = "checkbox";
        i.value = m.id;
        i.checked = out.indexOf(m.id) === -1;
        l.appendChild(P.el("span", "", m.name));
        if (m.examples) l.title = m.examples;
        if (m.examples) l.appendChild(P.el("span", "chip-note", m.examples));
        i.addEventListener("change", changed);
        return i;
      });
      const all = box.appendChild(P.el("button", "", W.modes_all));
      all.type = "button";
      all.addEventListener("click", function () { inputs.forEach(function (i) { i.checked = true; }); changed(); });
      function changed() { self.dispatchEvent(new CustomEvent("modes-change", { bubbles: true, detail: { excluded: self.excluded } })); }
      this._inputs = inputs;
    }

    get excluded() {
      return (this._inputs || []).filter(function (i) { return !i.checked; }).map(function (i) { return i.value; });
    }
  }

  customElements.define("mode-picker", ModePicker);
})();
