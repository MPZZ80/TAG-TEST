/*
 * Component: <trip-repeat>
 * Defined in: SPEC-01 (Initial set-up, step 3)
 * Used by: SPEC-01 (in <setup-flow>), SPEC-17 (a trip added), SPEC-11 (reads what it sets)
 * Reads: how often a trip is made, `{kind, days[], n, date}` (profile.trips[].repeat), set with .repeat
 * Reacts to: choosing just once, on set days, some days a week or some days a month, and their day, weekdays or number;
 *   "Every weekday" ticks Monday to Friday. `.value` gives what is chosen (shown, not kept)
 */
(function () {
  const P = Proto, R = P.T.repeat, WD = P.T.weekdays;

  // <trip-repeat>: how often a trip is made: once, on set weekdays, n days a week, n days a month (Marco, 2026-11-29).
  class TripRepeat extends HTMLElement {
    connectedCallback() {
      const r = this.repeat || { kind: "days", days: [] };
      const box = this.appendChild(P.el("fieldset", "repeat"));
      box.appendChild(P.el("legend", "", R.legend));
      const radios = {}, parts = {};
      ["once", "days", "week", "month"].forEach(function (k) {
        const l = box.appendChild(P.el("label", "repeat-kind"));
        const i = l.appendChild(P.el("input"));
        i.type = "radio";
        i.name = "repeat-kind";
        i.value = k;
        i.checked = r.kind === k;
        l.appendChild(document.createTextNode(" " + R[k]));
        radios[k] = i;
        parts[k] = box.appendChild(P.el("div", "repeat-part"));
        i.addEventListener("change", show);
      });
      // Just once: the day.
      const date = parts.once.appendChild(P.el("label", "", R.date + " ")).appendChild(P.el("input"));
      date.type = "date";
      date.value = r.date || DATA.clock.iso;
      // On set days: the weekdays, and Monday to Friday in one tap.
      const chips = parts.days.appendChild(P.el("div", "chips"));
      const days = WD.map(function (d) {
        const l = chips.appendChild(P.el("label", "chip"));
        const i = l.appendChild(P.el("input"));
        i.type = "checkbox";
        i.value = d;
        i.checked = (r.days || []).indexOf(d) !== -1;
        l.appendChild(P.el("span", "", d.slice(0, 3)));
        l.title = d;
        return i;
      });
      const weekdays = parts.days.appendChild(P.el("button", "", R.every_weekday));
      weekdays.type = "button";
      weekdays.addEventListener("click", function () { days.forEach(function (i, n) { i.checked = n < 5; }); });
      // Some days a week or a month: how many.
      function number(part, label, value, max) {
        const i = part.appendChild(P.el("label", "", label + " ")).appendChild(P.el("input"));
        i.type = "number"; i.min = 1; i.max = max; i.value = value;
        return i;
      }
      const perWeek = number(parts.week, R.n_week, r.kind === "week" ? r.n : 2, 7);
      const perMonth = number(parts.month, R.n_month, r.kind === "month" ? r.n : 1, 31);
      function show() { Object.keys(parts).forEach(function (k) { parts[k].hidden = !radios[k].checked; }); }
      show();
      this._read = function () {
        const kind = Object.keys(radios).find(function (k) { return radios[k].checked; });
        if (kind === "once") return { kind: kind, date: date.value };
        if (kind === "days") return { kind: kind, days: days.filter(function (i) { return i.checked; }).map(function (i) { return i.value; }) };
        return { kind: kind, n: Number(kind === "week" ? perWeek.value : perMonth.value) };
      };
    }

    get value() { return this._read ? this._read() : null; }
  }

  customElements.define("trip-repeat", TripRepeat);
})();
