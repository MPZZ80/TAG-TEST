/*
 * Component: <leg-report>
 * Defined in: SPEC-01 (Start page: the trip under way)
 * Used by: SPEC-01, <trip-live>: "Report a problem", last in More details of a leg of the trip under way (Marco, 2026-12-19)
 * Reads: `.ask({leg, own, alts, done})`: the name of the leg; `own`, a leg made by oneself (car, scooter, bike), with no
 *   service that can be cancelled or not come; `alts`, the link to the other ways; `done(report)`, run once it is sent
 * Holds: a dialog in up to three steps: what is wrong ("It's late", "It's cancelled", "I'm waiting and it hasn't come";
 *   by own means "It takes longer", "The road is closed"); for a delay or a wait, how long, in hours and minutes, and
 *   "Send report"; then the thanks, with "Search for alternatives" and, unless it cannot be made any more, "I'll wait"
 * Reacts to: each choice, which goes on; Back, to the first step; Close and Escape, which close it, nothing sent.
 *   Nothing leaves the browser: the report is kept with the trip under way by <trip-live>
 */
(function () {
  const P = Proto, R = P.T.report;

  class LegReport extends HTMLElement {
    connectedCallback() {
      if (this.dialog) return;
      const d = this.dialog = this.appendChild(P.el("dialog", "modal leg-report"));
      d.setAttribute("aria-labelledby", "leg-report-title");
      const head = d.appendChild(P.el("div", "door-dialog-head"));
      const x = head.appendChild(P.el("button", "button-tertiary button-small", P.T.setup.door_close));
      x.type = "button";
      x.addEventListener("click", function () { d.close(); });
      this.body = d.appendChild(P.el("div"));
    }
    // A step of the dialog: emptied, its title, which takes the focus so that a screen reader says where it is.
    step(title, text) {
      this.body.textContent = "";
      const h = this.body.appendChild(P.el("h2", "", title));
      h.id = "leg-report-title";
      h.tabIndex = -1;
      if (text) this.body.appendChild(P.el("p", "meta", text));
      if (this.dialog.open) h.focus();
    }
    button(box, text, cls, act) {
      const b = box.appendChild(P.el("button", cls, text));
      b.type = "button";
      b.addEventListener("click", act);
      return b;
    }
    ask(o) {
      this.o = o;
      this.what();
      if (!this.dialog.open) this.dialog.showModal();
    }
    what() {
      const self = this;
      this.step(R.what, this.o.leg);
      const box = this.body.appendChild(P.el("div", "report-stack"));
      (this.o.own ? ["longer", "closed"] : ["late", "cancelled", "waiting"]).forEach(function (kind) {
        self.button(box, R.kinds[kind], "button button-secondary", function () {
          if (kind === "cancelled" || kind === "closed") self.send({ kind: kind }); else self.howLong(kind);
        });
      });
    }
    howLong(kind) {
      const self = this;
      this.step(kind === "waiting" ? R.how_long_wait : R.how_long, this.o.leg);
      const back = this.button(this.body, P.T.setup.back, "button-tertiary back", function () { self.what(); });
      back.insertBefore(P.el("span", "back-arrow", "←"), back.firstChild).setAttribute("aria-hidden", "true");
      this.body.insertBefore(back, this.body.firstChild);
      const row = this.body.appendChild(P.el("div", "report-time"));
      function pick(label, max, by) {
        const s = row.appendChild(P.el("label", "", label)).appendChild(P.el("select"));
        for (let k = 0; k <= max; k += by) s.appendChild(P.el("option", "", String(k))).value = k;
        s.addEventListener("change", function () { error.textContent = ""; });
        return s;
      }
      const hours = pick(R.hours, 12, 1), minutes = pick(R.minutes, 55, 5);
      const error = this.body.appendChild(P.el("p", "field-error"));
      error.setAttribute("role", "alert");
      const box = this.body.appendChild(P.el("div", "report-stack"));
      this.button(box, R.send, "button", function () {
        const n = hours.value * 60 + Number(minutes.value);
        if (!n) { error.textContent = R.need_time; minutes.focus(); return; }
        self.send({ kind: kind, minutes: n });
      });
    }
    send(report) {
      const self = this, over = report.kind === "cancelled" || report.kind === "closed";
      this.o.done(report);
      this.step(R.thanks, over ? R.thanks_over : R.thanks_wait);
      const box = this.body.appendChild(P.el("div", "report-stack"));
      if (!over) this.button(box, R.wait, "button button-secondary", function () { self.dialog.close(); });
      box.appendChild(P.link("today.html", P.T.today.search_alts, this.o.alts)).className = "button";
    }
  }

  customElements.define("leg-report", LegReport);
})();
