/*
 * Component: <pin-field>
 * Defined in: SPEC-01 (Account and first opening)
 * Used by: SPEC-01, <account-entry>: the PIN chosen and confirmed at registration (step 5), and typed to log in
 * Reads: its `label` attribute; `DATA.ui_text.account.pin_box`
 * Reacts to: typing, which moves on to the next box; Backspace on an empty box, which goes back; pasting, which fills the
 *   boxes in order. `.value` is the PIN typed (set it to prefill); `.focus()` goes to the first empty box
 */
(function () {
  const P = Proto, A = P.T.account, N = 6;

  // <pin-field>: a PIN of 6 characters, letters, numbers or symbols, one box per character, side by side
  // (Marco, 2026-12-01). The boxes are a group named by the label; each box says which character it is (WCAG 1.3.1, 4.1.2).
  class PinField extends HTMLElement {
    connectedCallback() {
      const set = this.appendChild(P.el("fieldset", "pin"));
      set.appendChild(P.el("legend", "", this.getAttribute("label")));
      const row = set.appendChild(P.el("div", "pin-boxes"));
      this.boxes = [];
      for (let n = 0; n < N; n++) {
        const i = row.appendChild(P.el("input", "pin-box"));
        i.type = "password"; i.maxLength = 1; i.autocomplete = "off";
        i.setAttribute("aria-label", P.fill(A.pin_box, { n: n + 1, total: N }));
        this.boxes.push(i);
      }
      const boxes = this.boxes;
      boxes.forEach(function (i, n) {
        i.addEventListener("input", function () {
          if (i.value.length > 1) i.value = i.value.slice(-1);
          if (i.value && boxes[n + 1]) boxes[n + 1].focus();
        });
        i.addEventListener("keydown", function (ev) {
          if (ev.key === "Backspace" && !i.value && boxes[n - 1]) { boxes[n - 1].focus(); boxes[n - 1].value = ""; ev.preventDefault(); }
        });
        i.addEventListener("paste", function (ev) {
          const text = (ev.clipboardData || window.clipboardData).getData("text").slice(0, N - n);
          ev.preventDefault();
          text.split("").forEach(function (c, k) { boxes[n + k].value = c; });
          (boxes[n + text.length] || boxes[N - 1]).focus();
        });
      });
      if (this._value) this.value = this._value;
    }
    get value() { return this.boxes ? this.boxes.map(function (i) { return i.value; }).join("") : this._value || ""; }
    set value(v) {
      this._value = v;
      if (this.boxes) this.boxes.forEach(function (i, n) { i.value = v[n] || ""; });
    }
    focus() { (this.boxes.find(function (i) { return !i.value; }) || this.boxes[N - 1]).focus(); }
  }

  customElements.define("pin-field", PinField);
})();
