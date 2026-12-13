/*
 * Component: <trip-repeat>
 * Defined in: SPEC-01 (Initial set-up, step 3)
 * Used by: SPEC-01 (in <setup-flow>), SPEC-17 (a trip added), SPEC-11 (reads what it sets)
 * Reads: how often a trip is made, `{kind, days[], n, date}` (profile.trips[].repeat), set with .repeat
 * Reacts to: choosing just once, on set days, some days a week or some days a month, and their day, weekdays or number;
 *   "Every weekday" ticks Monday to Friday. `.value` gives what is chosen (shown, not kept)
 *   Attributes (Marco, 2026-12-13, saving a trip): `repeating`, no "Just once" (the trip repeats); `calendar`, some days
 *   a month chosen on a calendar of the days of the month ({kind: "month", month_days[]}) in place of a number.
 *   `.check()` shows the error of what is missing or wrong under it (no weekday, a number of days a week not 1 to 7, no
 *   day of the month) and says whether all is right
 */
(function () {
  const P = Proto, R = P.T.repeat, WD = P.T.weekdays;

  // <trip-repeat>: how often a trip is made: once, on set weekdays, n days a week, n days a month (Marco, 2026-11-29).
  class TripRepeat extends HTMLElement {
    connectedCallback() {
      const r = this.repeat || { kind: "days", days: [] };
      const box = this.appendChild(P.el("fieldset", "repeat"));
      box.appendChild(P.el("legend", "", R.legend));
      const radios = {}, parts = {}, self = this, cal = this.hasAttribute("calendar");
      (this.hasAttribute("repeating") ? ["days", "week", "month"] : ["once", "days", "week", "month"]).forEach(function (k) {
        const l = box.appendChild(P.el("label", "repeat-kind"));
        const i = l.appendChild(P.el("input"));
        i.type = "radio";
        i.name = "repeat-kind";
        i.value = k;
        i.checked = r.kind === k || (r.kind === "once" && k === "days" && self.hasAttribute("repeating"));
        l.appendChild(document.createTextNode(" " + R[k]));
        radios[k] = i;
        parts[k] = box.appendChild(P.el("div", "repeat-part"));
        i.addEventListener("change", show);
      });
      // Just once: the day.
      const date = (parts.once || P.el("div")).appendChild(P.el("label", "", R.date + " ")).appendChild(P.el("input"));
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
      perWeek.inputMode = "numeric";
      const perMonth = cal ? null : number(parts.month, R.n_month, r.kind === "month" ? r.n : 1, 31);
      // Some days a month on a calendar: the days 1 to 31 in weeks, each a chip; the same days every month.
      const monthDays = [];
      if (cal) {
        parts.month.appendChild(P.el("p", "meta", R.month_hint));
        const grid = parts.month.appendChild(P.el("div", "chips month-days"));
        for (let d = 1; d <= 31; d++) {
          const l = grid.appendChild(P.el("label", "chip"));
          const i = l.appendChild(P.el("input"));
          i.type = "checkbox"; i.value = d; i.checked = (r.month_days || []).indexOf(d) !== -1;
          i.setAttribute("aria-label", P.fill(R.month_day, { n: d }));
          l.appendChild(P.el("span", "", String(d)));
          monthDays.push(i);
        }
      }
      function show() { Object.keys(parts).forEach(function (k) { parts[k].hidden = !radios[k].checked; }); }
      show();
      this._read = function () {
        const kind = Object.keys(radios).find(function (k) { return radios[k].checked; });
        if (kind === "once") return { kind: kind, date: date.value };
        if (kind === "days") return { kind: kind, days: days.filter(function (i) { return i.checked; }).map(function (i) { return i.value; }) };
        if (kind === "month" && cal) return { kind: kind, month_days: monthDays.filter(function (i) { return i.checked; }).map(function (i) { return Number(i.value); }) };
        return { kind: kind, n: Number(kind === "week" ? perWeek.value : perMonth.value) };
      };
      // The error of the part chosen, right under it (Style.md, AGENTS 58), gone at the next change.
      let error = null;
      let described = null; // the control the error is tied to and focused (A11Y-69)
      function clear() { if (error) { error.remove(); error = null; } perWeek.removeAttribute("aria-invalid"); if (described) { described.removeAttribute("aria-describedby"); described = null; } }
      box.addEventListener("input", clear);
      box.addEventListener("change", clear);
      this.check = function () {
        clear();
        const v = self._read(), n = Number(perWeek.value);
        const why = v.kind === "days" && !v.days.length ? R.need_days
          : v.kind === "week" && !(n >= 1 && n <= 7 && n === Math.round(n)) ? R.need_week
          : v.kind === "month" && cal && !v.month_days.length ? R.need_month : null;
        if (!why) return true;
        error = parts[v.kind].appendChild(P.el("p", "field-error", why));
        error.id = "repeat-error";
        if (v.kind === "week") perWeek.setAttribute("aria-invalid", "true");
        // The focus and the error on the first control of the part at fault, so that it is seen and read (3.3.1, 4.1.3, A11Y-69).
        described = v.kind === "week" ? perWeek : parts[v.kind].querySelector("input");
        described.setAttribute("aria-describedby", error.id);
        described.focus();
        return false;
      };
    }

    get value() { return this._read ? this._read() : null; }
  }

  customElements.define("trip-repeat", TripRepeat);
})();
