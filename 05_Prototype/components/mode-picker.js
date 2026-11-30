/*
 * Component: <mode-picker>
 * Defined in: SPEC-08 (Architecture)
 * Used by: SPEC-08 (in <way-search>), SPEC-01 (Initial set-up, the trip step)
 * Reads: `DATA.modes`, three groups of means; the means left out, from the attribute `exclude` (ids separated by commas)
 * Reacts to: the checkbox of a group, which takes in or leaves out all its means; the filter button beside it, which
 *   opens a modal with the means of that group, each a checkbox, closed with "Done" or Escape. Sends "modes-change"
 *   with the ids left out. `.excluded` gives the ids left out
 */
(function () {
  const P = Proto, W = P.T.ways;

  // <mode-picker>: the three groups of means, public transport, cars, bikes and scooters, as checkboxes, all on; the
  // means of a group are chosen one by one in a modal opened by the filter button beside it (SPEC-08 rule 9;
  // Marco, 2026-11-30).
  class ModePicker extends HTMLElement {
    connectedCallback() {
      const self = this;
      const out = (this.getAttribute("exclude") || "").split(",").filter(Boolean);
      const box = this.appendChild(P.el("fieldset", "modes"));
      box.appendChild(P.el("legend", "", W.modes));
      box.appendChild(P.el("p", "meta", W.modes_hint));
      const inputs = [], syncs = [];
      DATA.modes.forEach(function (g) {
        const row = box.appendChild(P.el("div", "mode-group-row"));
        const label = row.appendChild(P.el("label", "mode-group-label"));
        const all = label.appendChild(P.el("input"));
        all.type = "checkbox";
        label.appendChild(document.createTextNode(" " + g.name));
        const part = label.appendChild(P.el("span", "meta mode-partly"));
        const filter = row.appendChild(P.el("button", "mode-filter"));
        filter.type = "button";
        filter.setAttribute("aria-label", P.fill(W.modes_filter, { group: g.name }));
        filter.title = P.fill(W.modes_filter, { group: g.name });
        filter.setAttribute("aria-haspopup", "dialog");
        filter.insertAdjacentHTML("beforeend", P.icon("tune-variant"));

        // The modal of the group: its means, each a checkbox, and "Done".
        const dialog = row.appendChild(P.el("dialog", "modal"));
        dialog.setAttribute("aria-labelledby", "modes-" + g.id);
        const h = dialog.appendChild(P.el("h2", "", g.name));
        h.id = "modes-" + g.id;
        if (g.note) dialog.appendChild(P.el("p", "meta", g.note));
        const mine = g.modes.map(function (m) {
          const l = dialog.appendChild(P.el("p")).appendChild(P.el("label", "mode-option"));
          const i = l.appendChild(P.el("input"));
          i.type = "checkbox";
          i.value = m.id;
          i.checked = out.indexOf(m.id) === -1;
          l.appendChild(document.createTextNode(" " + m.name));
          if (m.examples) l.appendChild(P.el("span", "meta", " · " + m.examples));
          i.addEventListener("change", changed);
          inputs.push(i);
          return i;
        });
        const done = dialog.appendChild(P.el("button", "button", W.modes_done));
        done.type = "button";
        done.addEventListener("click", function () { dialog.close(); });
        dialog.addEventListener("close", function () { filter.focus(); });
        filter.addEventListener("click", function () { dialog.showModal(); });

        // The group's checkbox: on when any of its means is on, partly when some are left out.
        function sync() {
          const on = mine.filter(function (i) { return i.checked; }).length;
          all.checked = on > 0;
          all.indeterminate = on > 0 && on < mine.length;
          part.textContent = on > 0 && on < mine.length ? " " + P.fill(W.modes_partly, { on: on, all: mine.length }) : "";
        }
        all.addEventListener("change", function () { mine.forEach(function (i) { i.checked = all.checked; }); changed(); });
        syncs.push(sync);
        sync();
      });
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
