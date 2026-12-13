/*
 * Component: <when-pick>
 * Defined in: SPEC-01 (Start page: Today with no trip in progress)
 * Used by: SPEC-01, Today (PG-01), in <way-drawer>, by the results (Marco, 2026-12-13: moved from the top of the map,
 *   which stays as clean as possible)
 * Reads: what was chosen for the visit (`Proto.when`); the day and hour of the scenario
 * Holds: "Leave now ▾", or "Leave at 18:00 · Wed 18 Nov", a button that opens a dialog as in a map app (Marco,
 *   2026-12-14): two tabs, Leave and Arrive; two wheels, the hour and the minutes, that snap (spin buttons for the keys);
 *   the day, Today, Tomorrow or the date, with ‹ and ›; "Reset to now"; Cancel and Set side by side (the runs are not
 *   the same at night or on another weekday, Marco, 2026-12-13)
 * Reacts to: Set, which keeps the choice for the visit (`Proto.setWhen`) and sends "when-change" {when, date, time}
 *   (leaving today at the time of now is "now"); Cancel and Escape leave it as it was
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
      dialog.appendChild(P.el("h2", "visually-hidden", TD.when_title)).id = id;
      const ROW = 48, today = new Date(DATA.clock.iso + "T12:00:00");
      const reduce = function () { return matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"; };

      // Leave or Arrive, two tabs, as in a map app (Marco, 2026-12-14).
      const tabs = dialog.appendChild(P.el("div", "way-tabs when-tabs"));
      tabs.setAttribute("role", "tablist");
      tabs.setAttribute("aria-label", TD.when_title);
      let kind = "leave_after";
      const tabBtns = ["leave_after", "arrive_by"].map(function (k, i) {
        const t = tabs.appendChild(P.el("button", "way-tab", TD.when_tab[k]));
        t.type = "button";
        t.setAttribute("role", "tab");
        t.addEventListener("click", function () { tab(k); });
        t.addEventListener("keydown", function (e) {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); const o = i ? "leave_after" : "arrive_by"; tab(o); tabBtns[i ? 0 : 1].focus(); }
        });
        return t;
      });
      function tab(k) { kind = k; tabBtns.forEach(function (t, i) { const on = (i ? "arrive_by" : "leave_after") === k; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; }); }

      // The hour and the minutes, two wheels that snap, each a spin button for the keys and for screen readers.
      const wheels = dialog.appendChild(P.el("div", "when-wheels"));
      function wheel(label, max) {
        const col = wheels.appendChild(P.el("div", "when-col"));
        const list = col.appendChild(P.el("div", "when-wheel"));
        list.tabIndex = 0;
        list.setAttribute("role", "spinbutton");
        list.setAttribute("aria-label", label);
        list.setAttribute("aria-valuemin", "0");
        list.setAttribute("aria-valuemax", String(max));
        const items = [];
        for (let v = 0; v <= max; v++) items.push(list.appendChild(P.el("span", "when-item", String(v).padStart(2, "0"))));
        items.forEach(function (it) { it.setAttribute("aria-hidden", "true"); });
        const w = { value: 0 };
        w.set = function (v, smooth) {
          w.value = (v + max + 1) % (max + 1);
          list.setAttribute("aria-valuenow", String(w.value));
          list.setAttribute("aria-valuetext", String(w.value).padStart(2, "0"));
          items.forEach(function (it, k) { it.classList.toggle("on", k === w.value); });
          list.scrollTo({ top: w.value * ROW, behavior: smooth ? reduce() : "auto" });
        };
        let t = 0;
        list.addEventListener("scroll", function () {
          clearTimeout(t);
          t = setTimeout(function () {
            const v = Math.max(0, Math.min(max, Math.round(list.scrollTop / ROW)));
            if (v !== w.value) { w.value = v; list.setAttribute("aria-valuenow", String(v)); list.setAttribute("aria-valuetext", String(v).padStart(2, "0")); items.forEach(function (it, k) { it.classList.toggle("on", k === v); }); }
          }, 80);
        }, { passive: true });
        items.forEach(function (it, k) { it.addEventListener("click", function () { w.set(k, true); }); });
        list.addEventListener("keydown", function (e) {
          const d = { ArrowUp: -1, ArrowDown: 1, PageUp: -10, PageDown: 10 }[e.key];
          if (d) { e.preventDefault(); w.set(w.value + d, true); }
          else if (e.key === "Home") { e.preventDefault(); w.set(0, true); }
          else if (e.key === "End") { e.preventDefault(); w.set(max, true); }
        });
        return w;
      }
      const hour = wheel(TD.when_hour, 23);
      wheels.appendChild(P.el("span", "when-colon", ":")).setAttribute("aria-hidden", "true");
      const minute = wheel(TD.when_minute, 59);

      // The day: today, then the days after, one step at a time.
      const days = dialog.appendChild(P.el("div", "when-days"));
      const prev = days.appendChild(P.el("button", "when-day-step"));
      prev.type = "button";
      prev.setAttribute("aria-label", TD.when_day_before);
      prev.insertAdjacentHTML("afterbegin", P.icon("chevron-left"));
      const dayText = days.appendChild(P.el("span", "when-day"));
      dayText.setAttribute("aria-live", "polite");
      const next = days.appendChild(P.el("button", "when-day-step"));
      next.type = "button";
      next.setAttribute("aria-label", TD.when_day_after);
      next.insertAdjacentHTML("afterbegin", P.icon("chevron-right"));
      let offset = 0;
      function iso(o) { const d = new Date(today); d.setDate(d.getDate() + o); return d.toISOString().slice(0, 10); }
      function day(o) {
        offset = Math.max(0, o);
        const d = new Date(today); d.setDate(d.getDate() + offset);
        dayText.textContent = offset === 0 ? TD.when_today : offset === 1 ? TD.when_tomorrow : d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
        prev.setAttribute("aria-disabled", String(offset === 0));
      }
      prev.addEventListener("click", function () { day(offset - 1); });
      next.addEventListener("click", function () { day(offset + 1); });

      // Back to now: leave, today, the time of the scenario.
      const reset = dialog.appendChild(P.el("button", "button-tertiary when-reset", TD.when_reset));
      reset.type = "button";
      const nowParts = P.scenario.now.split(":").map(Number);
      function fill(c) {
        const t = (c.when === "now" ? P.scenario.now : c.time).split(":").map(Number);
        tab(c.when === "arrive_by" ? "arrive_by" : "leave_after");
        day(c.when === "now" ? 0 : Math.round((new Date(c.date + "T12:00:00") - today) / 864e5));
        hour.set(t[0]); minute.set(t[1]);
      }
      reset.addEventListener("click", function () { fill({ when: "now" }); });

      // Cancel on the left, Set on the right (Style: buttons side by side, the way back on the left).
      const bar = dialog.appendChild(P.el("div", "when-actions"));
      const cancel = bar.appendChild(P.el("button", "button button-secondary", TD.when_cancel));
      cancel.type = "button";
      cancel.addEventListener("click", function () { dialog.close(); });
      const ok = bar.appendChild(P.el("button", "button", TD.when_set));
      ok.type = "button";

      let chosen = P.when(); // kept for the visit: the ways, their detail and booking follow it
      function label() {
        when.textContent = "";
        when.insertAdjacentHTML("afterbegin", P.icon("clock-time-four"));
        when.appendChild(P.el("span", "", chosen.when === "now" ? TD.when.now
          : TD.when[chosen.when] + " " + chosen.time + " · " + P.dayName(new Date(chosen.date + "T12:00:00"))));
        when.insertAdjacentHTML("beforeend", P.icon("chevron-down"));
      }
      label();
      when.addEventListener("click", function () { dialog.showModal(); fill(chosen); });
      ok.addEventListener("click", function () {
        const time = String(hour.value).padStart(2, "0") + ":" + String(minute.value).padStart(2, "0");
        // Leaving today at the time of now is leaving now.
        chosen = kind === "leave_after" && offset === 0 && hour.value === nowParts[0] && minute.value === nowParts[1] ? { when: "now" } : { when: kind, date: iso(offset), time: time };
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
