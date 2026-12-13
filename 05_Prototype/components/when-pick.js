/*
 * Component: <when-pick>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress)
 * Used by: SPEC-01, Today (PG-01), in <way-drawer>, by the results (Marco, 2026-12-13: moved from the top of the map,
 *   which stays as clean as possible)
 * Reads: what was chosen for the visit (`Proto.when`); the day and hour of the scenario
 * Holds: "Leave now ▾", or "Leave at 18:00 · Wed 18 Nov", a button that opens a dialog: leave now, leave at or arrive by,
 *   a day and a time, "Update results" (the runs are not the same at night or on another weekday, Marco, 2026-12-13)
 * Reacts to: "Update results", which keeps the choice for the visit (`Proto.setWhen`) and sends "when-change"
 *   {when, date, time}; Close and Escape leave it as it was
 */
(function () {
  const P = Proto, TD = P.T.today;
  let n = 0;

  class WhenPick extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const self = this, id = "when-title-" + (++n);
      const when = this.appendChild(P.el("button", "when-button"));
      when.type = "button";
      when.setAttribute("aria-haspopup", "dialog");
      const dialog = this.appendChild(P.el("dialog", "modal when-dialog"));
      dialog.setAttribute("aria-labelledby", id);
      const top = dialog.appendChild(P.el("div", "door-dialog-head"));
      const x = top.appendChild(P.el("button", "button-tertiary button-small", P.T.setup.door_close));
      x.type = "button";
      x.addEventListener("click", function () { dialog.close(); });
      dialog.appendChild(P.el("h2", "", TD.when_title)).id = id;
      const kinds = dialog.appendChild(P.el("fieldset", "when-kinds"));
      kinds.appendChild(P.el("legend", "visually-hidden", TD.when_title));
      const radios = ["now", "leave_after", "arrive_by"].map(function (k) {
        const l = kinds.appendChild(P.el("label", "check"));
        const i = l.appendChild(P.el("input"));
        i.type = "radio"; i.name = "when-kind"; i.value = k; i.checked = k === "now";
        l.appendChild(P.el("span", "", TD.when[k]));
        return i;
      });
      const fields = dialog.appendChild(P.el("div", "fields when-fields"));
      const dl = fields.appendChild(P.el("label", "", TD.when_date));
      const date = dl.appendChild(P.el("input"));
      date.type = "date"; date.value = DATA.clock.iso;
      const tl = fields.appendChild(P.el("label", "", TD.when_time));
      const time = tl.appendChild(P.el("input"));
      time.type = "time"; time.value = P.scenario.now;
      function show() { fields.hidden = radios[0].checked; }
      radios.forEach(function (r) { r.addEventListener("change", show); });
      show();
      const ok = dialog.appendChild(P.el("button", "button", TD.update));
      ok.type = "button";
      let chosen = P.when(); // kept for the visit: the ways, their detail and booking follow it
      if (chosen.when !== "now") { radios.forEach(function (r) { r.checked = r.value === chosen.when; }); date.value = chosen.date; time.value = chosen.time; show(); }
      function label() {
        when.textContent = "";
        when.insertAdjacentHTML("afterbegin", P.icon("clock-time-four"));
        when.appendChild(P.el("span", "", chosen.when === "now" ? TD.when.now
          : TD.when[chosen.when] + " " + chosen.time + " · " + P.dayName(new Date(chosen.date + "T12:00:00"))));
        when.insertAdjacentHTML("beforeend", P.icon("chevron-down"));
      }
      label();
      when.addEventListener("click", function () { dialog.showModal(); });
      ok.addEventListener("click", function () {
        const k = radios.find(function (r) { return r.checked; }).value;
        chosen = k === "now" ? { when: "now" } : { when: k, date: date.value || DATA.clock.iso, time: time.value || P.scenario.now };
        P.setWhen(chosen);
        label();
        dialog.close();
        self.dispatchEvent(new CustomEvent("when-change", { bubbles: true, detail: chosen }));
      });
      dialog.addEventListener("close", function () { when.focus(); });
    }
  }

  customElements.define("when-pick", WhenPick);
})();
