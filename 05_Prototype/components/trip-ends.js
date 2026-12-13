/*
 * Component: <trip-ends>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress)
 * Used by: SPEC-01, Today (PG-01), at the top of the map once a destination is chosen
 * Reads: the destination in the attribute `to`; the favourite addresses and the position through <place-field>
 * Holds: a small box with From, a <place-field> at the commuter's position that can take a favourite or any place typed,
 *   and To, the destination, a button that opens the search again; on their left the dots of the way, a hollow one for
 *   From and a full one for To, joined by a dotted line (Marco, 2026-12-13). The labels are read, not shown. No way back:
 *   Today in the tab bar goes back to the map
 *   Under them, when: "Leave now" to start, or a day and a time, leaving after or arriving by, chosen in a dialog
 * Reacts to: To, which sends "ends-to" with the button (to give it the focus back); From changed, which sends "change"
 *   (from <place-field>); "Update results" of when, which sends "when-change" {when, date, time}. `.from` is the place From says
 */
(function () {
  const P = Proto, TD = P.T.today;

  class TripEnds extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const self = this;
      const dots = this.appendChild(P.el("span", "ends-dots"));
      dots.setAttribute("aria-hidden", "true");
      const box = this.appendChild(P.el("div", "ends-box"));
      const from = document.createElement("place-field");
      from.setAttribute("label", TD.from);
      from.setAttribute("position", ""); // at the commuter's position; a favourite or any place can be chosen instead
      box.appendChild(from);
      const to = this.toButton = box.appendChild(P.el("button", "ends-to-button", this.getAttribute("to") || ""));
      to.type = "button";
      to.setAttribute("aria-label", TD.to + ": " + (this.getAttribute("to") || "") + ". " + TD.change_to);
      to.addEventListener("click", function () { self.dispatchEvent(new CustomEvent("ends-to", { bubbles: true, detail: { button: to } })); });
      this.fromField = from;

      // When: "Leave now" to start; a day and a time, leaving after or arriving by, in a dialog (Marco, 2026-12-13: the
      // runs are not the same at night or on another weekday). Sends "when-change" with {when, date, time}.
      const when = this.appendChild(P.el("button", "ends-when")); // a row of its own, under the box
      when.type = "button";
      when.setAttribute("aria-haspopup", "dialog");
      const dialog = this.appendChild(P.el("dialog", "modal when-dialog"));
      dialog.setAttribute("aria-labelledby", "when-title");
      const top = dialog.appendChild(P.el("div", "door-dialog-head"));
      const x = top.appendChild(P.el("button", "button-tertiary button-small", P.T.setup.door_close));
      x.type = "button";
      x.addEventListener("click", function () { dialog.close(); });
      dialog.appendChild(P.el("h2", "", TD.when_title)).id = "when-title";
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
    get from() { return this.fromField ? this.fromField.value : ""; }
  }

  customElements.define("trip-ends", TripEnds);
})();
