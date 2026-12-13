/*
 * Component: <repeat-pick>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress), "Save to your trips"
 * Used by: SPEC-01, the page Save a trip (PG-23), in <trip-save>
 * Reads: how often the trip is made, set with .repeat: null (it does not repeat) or a rule {kind: "rule", freq ("day",
 *   "week", "month", "year"), every (1 to 12), days[] (the weekdays, for a week), start (a date), end (a date, or null:
 *   never)}; an older repeat of the set-up ({kind: "once" | "days" | "month"}) is shown in words; the day of the mock clock
 * Holds: "Repeat", a field as in a calendar app (Marco, 2026-12-14, after Microsoft Teams): "Does not repeat ⌄", which
 *   opens a menu: Does not repeat, Every day, Every week (on today's weekday), Every month (on today's date), Every year,
 *   Custom…; Custom opens a dialog: Start, Repeat (day, week, month, year), Every (1 to 12) days / weeks / months /
 *   years, On (the weekdays, M T W T F S S, for a week), End (never, or on a day), a sentence that says what it gives,
 *   Cancel and Save
 * Reacts to: the menu (arrow keys, Escape, a tap outside, which close it); the dialog. Sends "change". `.value` gives
 *   what is chosen
 */
(function () {
  const P = Proto, R = P.T.repeat, WD = P.T.weekdays;
  let n = 0;

  function long(iso) { return new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); }
  function weekday(iso) { return WD[(new Date(iso + "T12:00:00").getDay() + 6) % 7]; }

  class RepeatPick extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      const self = this, id = "repeat-" + (++n), today = DATA.clock.iso;
      let value = this._v = this.repeat && this.repeat.kind === "rule" ? this.repeat : null;
      this._start = this._start || (value && value.start) || today; // the date of the trip, set from outside (.start)
      function presets() {
        const s = self._start;
        return { none: null,
          day: { kind: "rule", freq: "day", every: 1, start: s, end: null },
          week: { kind: "rule", freq: "week", every: 1, days: [weekday(s)], start: s, end: null },
          month: { kind: "rule", freq: "month", every: 1, start: s, end: null },
          year: { kind: "rule", freq: "year", every: 1, start: s, end: null } };
      }
      const label = this.appendChild(P.el("span", "repeat-label", R.field));
      label.id = id + "-label";
      const button = this.appendChild(P.el("button", "repeat-button"));
      button.type = "button";
      button.setAttribute("aria-haspopup", "menu");
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-labelledby", id + "-label " + id + "-value");
      const menu = this.appendChild(P.el("div", "repeat-menu"));
      menu.setAttribute("role", "menu");
      menu.hidden = true;
      function presetOf(v) {
        if (!v) return "none";
        const p = presets();
        return Object.keys(p).find(function (k) { return k !== "none" && JSON.stringify(p[k]) === JSON.stringify(v); }) || "custom";
      }
      function show() {
        button.textContent = "";
        const t = button.appendChild(P.el("span", "", value ? P.repeatText(value).replace(/^./, function (c) { return c.toUpperCase(); }) : R.none));
        t.id = id + "-value";
        button.insertAdjacentHTML("beforeend", P.icon("chevron-down"));
        items.forEach(function (it) { it.setAttribute("aria-checked", String(it.dataset.k === presetOf(value))); });
      }
      const items = ["none", "day", "week", "month", "year", "custom"].map(function (k) {
        const it = menu.appendChild(P.el("button", "repeat-item", R.menu[k]));
        it.type = "button";
        it.dataset.k = k;
        it.setAttribute("role", "menuitemradio");
        it.tabIndex = -1;
        it.addEventListener("click", function () {
          close(true);
          if (k === "custom") { custom(); return; }
          set(presets()[k]);
        });
        return it;
      });
      function set(v) { value = self._v = v; show(); self.dispatchEvent(new Event("change", { bubbles: true })); }
      function open() {
        menu.hidden = false;
        button.setAttribute("aria-expanded", "true");
        const k = presetOf(value);
        (items.find(function (it) { return it.dataset.k === k; }) || items[0]).focus();
      }
      function close(back) { menu.hidden = true; button.setAttribute("aria-expanded", "false"); if (back) button.focus(); }
      button.addEventListener("click", function () { if (menu.hidden) open(); else close(); });
      menu.addEventListener("keydown", function (e) {
        const i = items.indexOf(document.activeElement);
        const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); items[(i + d + items.length) % items.length].focus(); }
        else if (e.key === "Home") { e.preventDefault(); items[0].focus(); }
        else if (e.key === "End") { e.preventDefault(); items[items.length - 1].focus(); }
        else if (e.key === "Escape" || e.key === "Tab") { e.preventDefault(); close(true); }
      });
      document.addEventListener("pointerdown", function (e) { if (!menu.hidden && !self.contains(e.target)) close(); });

      // Custom: the dialog of a calendar app (Marco, 2026-12-14).
      const dialog = this.appendChild(P.el("dialog", "modal repeat-dialog"));
      dialog.setAttribute("aria-labelledby", id + "-title");
      dialog.appendChild(P.el("h2", "", R.custom_title)).id = id + "-title";
      const fields = dialog.appendChild(P.el("div", "fields"));
      function field(text, el) { const l = fields.appendChild(P.el("label", "", text)); l.appendChild(el); return l; }
      const start = P.el("input"); start.type = "date"; start.min = today;
      field(R.start, start);
      const freq = P.el("select");
      ["day", "week", "month", "year"].forEach(function (f) { const o = freq.appendChild(P.el("option", "", R.freq[f])); o.value = f; });
      field(R.repeat, freq);
      const everyRow = fields.appendChild(P.el("div", "repeat-every"));
      const everyLabel = everyRow.appendChild(P.el("label", "", R.every));
      const every = everyLabel.appendChild(P.el("select"));
      for (let k = 1; k <= 12; k++) { const o = every.appendChild(P.el("option", "", String(k))); o.value = String(k); }
      const unit = everyRow.appendChild(P.el("span", "repeat-unit"));
      const onBox = fields.appendChild(P.el("fieldset", "repeat-on"));
      onBox.appendChild(P.el("legend", "", R.on));
      const dayRow = onBox.appendChild(P.el("div", "repeat-days"));
      const days = WD.map(function (d, i) {
        const b = dayRow.appendChild(P.el("button", "repeat-day", R.letters[i]));
        b.type = "button";
        b.setAttribute("aria-label", d);
        b.addEventListener("click", function () { b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true")); say(); });
        return b;
      });
      const dayError = onBox.appendChild(P.el("p", "field-error", R.need_days));
      const endRow = fields.appendChild(P.el("div", "repeat-end"));
      const endKind = P.el("select");
      ["never", "on"].forEach(function (k) { const o = endKind.appendChild(P.el("option", "", R.end_kind[k])); o.value = k; });
      endRow.appendChild(P.el("label", "", R.end)).appendChild(endKind);
      const endDate = P.el("input"); endDate.type = "date";
      const endDateLabel = endRow.appendChild(P.el("label", "", R.end_date));
      endDateLabel.appendChild(endDate);
      const summary = dialog.appendChild(P.el("p", "repeat-summary"));
      summary.setAttribute("aria-live", "polite");
      const bar = dialog.appendChild(P.el("div", "when-actions"));
      const cancel = bar.appendChild(P.el("button", "button button-secondary", R.cancel));
      cancel.type = "button";
      cancel.addEventListener("click", function () { dialog.close(); });
      const ok = bar.appendChild(P.el("button", "button", R.save));
      ok.type = "button";
      function read() {
        const v = { kind: "rule", freq: freq.value, every: Number(every.value), start: start.value || today, end: endKind.value === "on" && endDate.value ? endDate.value : null };
        if (v.freq === "week") v.days = WD.filter(function (d, i) { return days[i].getAttribute("aria-pressed") === "true"; });
        return v;
      }
      function say() {
        const v = read(), more = v.every > 1;
        unit.textContent = R.units[v.freq + (more ? "s" : "")];
        onBox.hidden = v.freq !== "week";
        endDateLabel.hidden = endKind.value !== "on";
        endDate.min = v.start;
        dayError.hidden = true;
        summary.textContent = v.freq === "week" && !v.days.length ? "" : P.fill(v.end ? R.summary_until : R.summary, { repeat: P.repeatText(Object.assign({}, v, { end: null })), start: long(v.start), end: v.end ? long(v.end) : "" });
      }
      [start, freq, every, endKind, endDate].forEach(function (c) { c.addEventListener("change", say); });
      function custom() {
        const v = value && value.kind === "rule" ? value : presets().week;
        start.value = v.start; freq.value = v.freq; every.value = String(v.every || 1);
        days.forEach(function (b, i) { b.setAttribute("aria-pressed", String((v.days || [weekday(v.start)]).indexOf(WD[i]) !== -1)); });
        endKind.value = v.end ? "on" : "never"; endDate.value = v.end || "";
        say();
        dialog.showModal();
      }
      ok.addEventListener("click", function () {
        const v = read();
        if (v.freq === "week" && !v.days.length) { dayError.hidden = false; days[0].focus(); return; }
        dialog.close();
        set(v);
      });
      dialog.addEventListener("close", function () { button.focus(); });
      // The date of the trip changed: a repeat starts from it; a preset moves with it (every week on its weekday).
      this._move = function (d) {
        const k = presetOf(value);
        self._start = d;
        if (k !== "none" && k !== "custom") value = self._v = presets()[k];
        else if (value) { value = self._v = Object.assign({}, value, { start: d }); if (value.end && value.end < d) value.end = null; }
        show();
      };
      show();
    }
    get value() { return this._v || null; }
    set start(d) { if (this._move) this._move(d); else this._start = d; }
  }

  customElements.define("repeat-pick", RepeatPick);
})();
