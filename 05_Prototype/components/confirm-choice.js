/*
 * Component: <confirm-choice>
 * Defined in: SPEC-01 (Architecture)
 * Used by: SPEC-02 (choosing an alternative for a leg), SPEC-01 (the position at registration), and later SPEC-05, SPEC-10, SPEC-15
 * Reads: the title and text set with .ask(title, text, onYes, more); more, optional: {note, yes, no, onNo, yesRight}, a
 *   line under the text, the words of the two buttons, what "no" does, and "yes" on the right
 * Reacts to: yes (runs onYes), no (runs more.onNo, if any) and closing (nothing changes)
 */
(function () {
  const P = Proto, T = P.T;

  // <confirm-choice>: asks before anything changes; nothing changes without yes.
  class ConfirmChoice extends HTMLElement {
    connectedCallback() {
      this.dialog = P.el("dialog", "modal");
      this.appendChild(this.dialog);
    }
    ask(title, text, onYes, more) {
      more = more || {};
      const d = this.dialog;
      d.textContent = "";
      d.appendChild(P.el("h2", "", title));
      d.setAttribute("aria-label", title); // the dialog is announced by its title (WCAG 4.1.2)
      d.appendChild(P.el("p", "", text));
      if (more.note) d.appendChild(P.el("p", "meta", more.note));
      const yes = P.el("button", "button", more.yes || T.common.yes);
      yes.type = "button";
      yes.addEventListener("click", function () { d.close(); onYes(); });
      const no = P.el("button", "", more.no || T.common.no);
      no.type = "button";
      no.addEventListener("click", function () { d.close(); if (more.onNo) more.onNo(); });
      // more.yesRight: "no" on the left, "yes" on the right (Marco, 2026-12-14: the switch).
      const order = more.yesRight ? [no, yes] : [yes, no];
      // With "yes" on the right (the switch), the two side by side across the whole width (Marco, 2026-12-18).
      const row = more.yesRight ? d.appendChild(P.el("div", "confirm-wide")) : d;
      row.appendChild(order[0]);
      if (!more.yesRight) row.appendChild(document.createTextNode(" "));
      row.appendChild(order[1]);
      d.showModal();
    }
  }

  customElements.define("confirm-choice", ConfirmChoice);
})();
